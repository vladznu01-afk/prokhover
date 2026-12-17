#!/usr/bin/env python3
"""Check published pages and their local links in the packaged application."""

from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
import argparse
import os
import re
import subprocess
import tempfile
import time
from urllib.error import URLError
from urllib.parse import quote, unquote, urljoin, urlsplit
from urllib.request import urlopen
from xml.etree import ElementTree


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.targets = set()
        self.ids = set()
        self.anchors = set()
        self.in_template = 0
        self.alternates = []
        self.images = set()
        self.canonicals = []
        self.robots = []
        self.descriptions = []
        self.missing_alt = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "template":
            self.in_template += 1
        if not self.in_template and attributes.get("id"):
            self.ids.add(attributes["id"])
        if not self.in_template and tag == "a" and attributes.get("href"):
            self.anchors.add(attributes["href"])
        if tag == "link" and attributes.get("hreflang"):
            self.alternates.append((attributes["hreflang"], attributes.get("href")))
        if tag == "img" and attributes.get("src"):
            self.images.add(attributes["src"])
        if tag == "meta" and attributes.get("name") == "description":
            self.descriptions.append((attributes.get("content") or "").strip())
        if tag == "img" and "alt" not in attributes:
            self.missing_alt.append(attributes.get("src"))
        if tag == "link" and "canonical" in (attributes.get("rel") or "").lower().split():
            self.canonicals.append(attributes.get("href"))
        if tag == "meta" and (attributes.get("name") or "").lower() in {"robots", "googlebot"}:
            self.robots.append(attributes.get("content") or "")
        for name, value in attrs:
            if not value:
                continue
            if name in {"href", "src", "poster", "xlink:href"}:
                self.targets.add(value)
            elif name == "srcset":
                for candidate in value.split(","):
                    parts = candidate.split()
                    if parts:
                        self.targets.add(parts[0])

    def handle_endtag(self, tag):
        if tag == "template" and self.in_template:
            self.in_template -= 1


def local_path(address):
    path = address.path or "/"
    if address.query:
        path += "?" + address.query
    return quote(path, safe="/?&=%:+,;@!$'()*[]")


def read_page(base, path, *, direct=False):
    url = base + path
    with urlopen(url, timeout=10) as response:
        if response.status != 200:
            raise ValueError(f"expected HTTP 200, got {response.status}")
        if direct and response.geturl() != url:
            raise ValueError(f"redirects to {response.geturl()}")
        return response.headers, response.read()


def check_site(base):
    _, sitemap = read_page(base, "/sitemap.xml")
    entries = ElementTree.fromstring(sitemap).findall("{*}url")
    locations = [entry.find("{*}loc") for entry in entries]
    images = {loc.text: {img.text for img in entry.findall("{*}image/{*}loc")}
              for loc, entry in zip(locations, entries)}
    canonical_by_path = {local_path(urlsplit(entry.text)): entry.text for entry in locations}
    pages = set(canonical_by_path)
    if not pages:
        raise ValueError("The sitemap contains no pages")
    site_hosts = {urlsplit(entry.text).hostname for entry in locations}
    site_origin = urlsplit(locations[0].text)
    site_origin = f"{site_origin.scheme}://{site_origin.netloc}"
    referrers = {}
    errors = []
    descriptions = {}
    translations = {}
    fragments = set()
    for entry, loc in zip(entries, locations):
        path = local_path(urlsplit(loc.text))
        ru = path.removeprefix("/en") if path.startswith("/en/") else path
        expected = {"ru": site_origin + ru, "en": site_origin + "/en" + ru, "x-default": site_origin + ru}
        if any(local_path(urlsplit(url)) not in pages for url in expected.values()):
            errors.append(f"{path}: missing translated page in sitemap")
        alternate_links = [(link.get("hreflang"), link.get("href")) for link in entry.findall("{*}link")]
        if len(alternate_links) != 3 or dict(alternate_links) != expected:
            errors.append(f"{path}: incorrect sitemap language links")
        translations[path] = expected

    def check(path, collect_links=False):
        try:
            headers, body = read_page(base, path, direct=True)
            media_type = headers.get_content_type()
            if Path(urlsplit(path).path).suffix == ".avif" and (media_type != "image/avif" or not body):
                raise ValueError(f"expected an AVIF image, got {media_type}")
            if collect_links:
                if media_type != "text/html":
                    raise ValueError(f"expected HTML, got {media_type}")
                links = Links()
                links.feed(body.decode("utf-8"))
                if links.missing_alt:
                    raise ValueError(f"images without alt: {links.missing_alt}")
                if len(links.descriptions) != 1 or not links.descriptions[0]:
                    raise ValueError("expected one nonempty meta description")
                expected = canonical_by_path[path]
                if links.canonicals != [expected]:
                    raise ValueError(f"expected canonical {expected}, got {links.canonicals}")
                if len(links.alternates) != 3 or dict(links.alternates) != translations[path]:
                    raise ValueError(f"incorrect hreflang links: {links.alternates}")
                missing = images[expected] - {urljoin(expected, src) for src in links.images}
                if missing:
                    raise ValueError(f"sitemap images missing from page: {missing}")
                directives = links.robots + headers.get_all("X-Robots-Tag", [])
                if any({"noindex", "none"}.intersection(re.split(r"[\s,:]+", rule.lower())) for rule in directives):
                    raise ValueError("sitemap page has a noindex directive")
                return path, links, None
        except (URLError, OSError, ValueError) as error:
            return path, set(), str(error)
        return path, set(), None

    ids = {}
    navigation = {}
    with ThreadPoolExecutor(max_workers=8) as pool:
        for path, links, error in pool.map(lambda path: check(path, True), sorted(pages)):
            if error:
                errors.append(f"{path}: {error}")
                continue
            key = " ".join(links.descriptions[0].split()).casefold()
            previous = descriptions.setdefault(key, path)
            if previous != path:
                errors.append(f"{path}: same meta description as {previous}")
            ids[path] = links.ids
            navigation[path] = set()
            for target in links.targets:
                address = urlsplit(urljoin(site_origin + path, target))
                if address.scheme in {"http", "https"} and address.hostname in site_hosts:
                    destination = local_path(address)
                    referrers.setdefault(destination, path)
                    if target in links.anchors and destination in pages:
                        navigation[path].add(destination)
                        if address.fragment:
                            fragments.add((path, destination, unquote(address.fragment)))

        for source, destination, fragment in sorted(fragments):
            if destination in ids and fragment not in ids[destination]:
                errors.append(f"{source}: missing target {destination}#{fragment}")

        for path, _, error in pool.map(check, sorted(referrers.keys() - pages)):
            if error:
                errors.append(f"{path} (linked from {referrers[path]}): {error}")

    # A language switch or an inert template should never be the only way to reach a page.
    if not errors:
        for home in ("/", "/en/"):
            language_pages = {p for p in pages if p.startswith("/en/") == (home == "/en/")}
            reached = set()
            pending = {home}
            while pending:
                current = pending.pop()
                reached.add(current)
                pending.update((navigation.get(current, set()) & language_pages) - reached)
            for path in sorted(language_pages - reached):
                errors.append(f"{path}: no crawlable link path from {home}")

    print(f"Checked {len(pages)} published pages and {len(pages | referrers.keys())} unique local URLs.")
    return errors


def wait_for_port(process, log):
    deadline = time.monotonic() + 45
    while time.monotonic() < deadline and process.poll() is None:
        match = re.search(r"Tomcat started on port (\d+)", log.read_text(errors="replace"))
        if match:
            return int(match[1])
        time.sleep(0.2)
    raise RuntimeError(f"The application did not start.\n{log.read_text(errors='replace')}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("jar", type=Path)
    parser.add_argument("--browser", action="store_true", help="Exercise laboratory tasks in Chrome")
    args = parser.parse_args()
    java_home = os.environ.get("JAVA_HOME")
    java = str(Path(java_home) / "bin/java") if java_home else "java"
    with tempfile.TemporaryDirectory() as temp:
        log = Path(temp) / "application.log"
        with log.open("w") as output:
            process = subprocess.Popen(
                [java, "-jar", str(args.jar), "--server.address=127.0.0.1", "--server.port=0"],
                stdout=output,
                stderr=subprocess.STDOUT,
            )
        try:
            port = wait_for_port(process, log)
            errors = check_site(f"http://127.0.0.1:{port}")
            if errors:
                raise SystemExit("\n".join(errors))
            if args.browser:
                script = Path(__file__).resolve().parents[1] / "laboratory-ui/verification/browser.mjs"
                subprocess.run(["node", str(script), f"http://127.0.0.1:{port}"], check=True)
        finally:
            process.terminate()
            try:
                process.wait(timeout=15)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()


if __name__ == "__main__":
    main()
