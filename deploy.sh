#!/usr/bin/env bash
set -euo pipefail

activate_release() {
    local link=$1 release=$2
    ln -sfn -- "$release" "$release_dir/.$link.next"
    mv -Tf -- "$release_dir/.$link.next" "$release_dir/$link"
}

app_is_healthy() {
    systemctl is-active --quiet prokhover.service || return 1
    local path status
    for path in / /login /privacy /sitemap.xml /learning-mode/lever /css/prokhover.css /css/profile.css /article/graph-theory; do
        status=$(curl --fail --silent --max-time 2 --output /dev/null --write-out '%{http_code}' \
            "http://127.0.0.1:8080$path") || return 1
        [[ $status == 200 ]] || return 1
    done
}

restart_and_check() {
    systemctl restart prokhover.service || return 1
    local attempt
    for ((attempt = 0; attempt < 75; attempt++)); do
        if app_is_healthy; then
            return 0
        fi
        sleep 1
    done
    return 1
}

main() {
    cd -- "$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")"
    local release_dir=/opt/prokhover/releases
    local before revision release last_good staged_jar

    exec 9>.git/prokhover-deploy.lock
    flock -n 9 || { echo "A deployment is already running." >&2; return 1; }
    if [[ $(git branch --show-current) != main || -n $(git status --porcelain) ]]; then
        echo "Deploy from a clean checkout of main." >&2
        return 1
    fi

    before=$(git rev-parse HEAD)
    git pull --ff-only --no-tags origin main
    revision=$(git rev-parse HEAD)
    git log -n 12 --oneline "$before..$revision"

    release="prokhover-$revision.jar"
    last_good=$(readlink "$release_dir/healthy.jar" || true)
    if [[ $release == "$last_good" && $(readlink "$release_dir/app.jar" || true) == "$release" ]] &&
        app_is_healthy; then
        echo "Already running ${revision:0:12}."
        return 0
    fi

    if [[ ! -f "$release_dir/$release" ]]; then
        systemd-run --quiet --scope --slice=system.slice --property=CPUWeight=25 \
            ./gradlew --no-daemon --max-workers=1 \
            '-Dorg.gradle.jvmargs=-Xmx384m -XX:MaxMetaspaceSize=384m' \
            -Pkotlin.compiler.execution.strategy=in-process bootJar
        staged_jar=$(mktemp "$release_dir/.build.XXXXXX")
        if ! install -m 0644 build/libs/prokhover.jar "$staged_jar"; then
            rm -- "$staged_jar"
            return 1
        fi
        mv -Tf -- "$staged_jar" "$release_dir/$release"
    fi

    activate_release app.jar "$release"
    if restart_and_check; then
        activate_release healthy.jar "$release"
        if [[ $last_good =~ ^prokhover-[0-9a-f]{40}\.jar$ && $last_good != "$release" ]]; then
            rm -f -- "$release_dir/$last_good"
        fi
        echo "Deployed ${revision:0:12}."
        return 0
    fi

    journalctl -u prokhover.service -n 30 --no-pager >&2 || true
    if [[ $last_good =~ ^prokhover-[0-9a-f]{40}\.jar$ && -f "$release_dir/$last_good" ]]; then
        activate_release app.jar "$last_good"
        if restart_and_check; then
            echo "Restored the previous release." >&2
        else
            echo "The previous release also failed its health check." >&2
        fi
    else
        systemctl stop prokhover.service
    fi
    if [[ $release != "$last_good" ]]; then
        rm -f -- "$release_dir/$release"
    fi
    return 1
}

main "$@"

# A stale CDN response must not trigger a rollback of a healthy application.
python3 scripts/check-public-articles.py
