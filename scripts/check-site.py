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
from urllib.parse import quote, urljoin, urlsplit
from urllib.request import urlopen
from xml.etree import ElementTree


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.targets = set()

    def handle_starttag(self, tag, attrs):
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


def local_path(address):
    path = address.path or "/"
    if address.query:
        path += "?" + address.query
    return quote(path, safe="/?&=%:+,;@!$'()*[]")


def read_page(base, path):
    with urlopen(base + path, timeout=10) as response:
        if response.status != 200:
            raise ValueError(f"expected HTTP 200, got {response.status}")
        return response.headers.get_content_type(), response.read()


def check_site(base):
    _, sitemap = read_page(base, "/sitemap.xml")
    locations = ElementTree.fromstring(sitemap).findall("{*}url/{*}loc")
    pages = {local_path(urlsplit(entry.text)) for entry in locations}
    if not pages:
        raise ValueError("The sitemap contains no pages")
    site_hosts = {urlsplit(entry.text).hostname for entry in locations}
    site_origin = urlsplit(locations[0].text)
    site_origin = f"{site_origin.scheme}://{site_origin.netloc}"
    pages.update({"/category/it-tech", "/en/category/it-tech"})
    referrers = {}
    errors = []

    def check(path, collect_links=False):
        try:
            media_type, body = read_page(base, path)
            if Path(urlsplit(path).path).suffix == ".avif" and (media_type != "image/avif" or not body):
                raise ValueError(f"expected an AVIF image, got {media_type}")
            if collect_links:
                if media_type != "text/html":
                    raise ValueError(f"expected HTML, got {media_type}")
                links = Links()
                links.feed(body.decode("utf-8"))
                return path, links.targets, None
        except (URLError, OSError, ValueError) as error:
            return path, set(), str(error)
        return path, set(), None

    with ThreadPoolExecutor(max_workers=8) as pool:
        for path, targets, error in pool.map(lambda path: check(path, True), sorted(pages)):
            if error:
                errors.append(f"{path}: {error}")
            for target in targets:
                address = urlsplit(urljoin(site_origin + path, target))
                if address.scheme in {"http", "https"} and address.hostname in site_hosts:
                    referrers.setdefault(local_path(address), path)

        for path, _, error in pool.map(check, sorted(referrers.keys() - pages)):
            if error:
                errors.append(f"{path} (linked from {referrers[path]}): {error}")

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
        finally:
            process.terminate()
            try:
                process.wait(timeout=15)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()


if __name__ == "__main__":
    main()
