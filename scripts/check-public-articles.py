"""Compare anonymous magazine and IT article HTML on the VPS and the public CDN after deployment."""
from concurrent.futures import ThreadPoolExecutor
from http.client import HTTPException
from urllib.request import Request, urlopen
from xml.etree import ElementTree

ORIGIN = "http://127.0.0.1:8080"
PUBLIC = "https://prokhover.com"


def fetch(url):
    request = Request(url, headers={"User-Agent": "Prokhover-Release-Check/1.0 (+https://prokhover.com/contact)"})
    with urlopen(request, timeout=10) as response:
        if response.status != 200 or response.url != url:
            raise ValueError(f"{url} returned {response.status} at {response.url}")
        # Cloudflare consumes these template directives around IT lesson code.
        html = response.read().replace(b"<!--email_off-->", b"").replace(b"<!--/email_off-->", b"")
        return html, response.headers


def compare(path):
    try:
        expected, _ = fetch(ORIGIN + path)
        actual, headers = fetch(PUBLIC + path)
        cache = headers.get("CF-Cache-Status", "unknown")
        if expected != actual:
            return f"{path} differs from origin (cache {cache})"
        if cache not in {"DYNAMIC", "BYPASS", "unknown"} or "no-store" not in headers.get("Cache-Control", "").lower():
            return f"{path} unexpectedly cacheable (cache {cache})"
    except (OSError, HTTPException, ValueError) as error:
        return f"{path} verification failed ({error})"


def main():
    xml, _ = fetch(ORIGIN + "/sitemap.xml")
    paths = [loc.text.removeprefix(PUBLIC)
             for loc in ElementTree.fromstring(xml).findall("{*}url/{*}loc")
             if loc.text.startswith((PUBLIC + "/article/", PUBLIC + "/category/it-tech/articles/"))]
    if not paths:
        raise SystemExit("No articles found in the origin sitemap")
    with ThreadPoolExecutor(3) as pool:
        failures = list(filter(None, pool.map(compare, paths)))
    if failures:
        print(*failures, sep="\n")
        raise SystemExit(f"Public verification failed for {len(failures)} of {len(paths)} articles")
    print(f"Verified {len(paths)} public articles against the running application.")


if __name__ == "__main__":
    main()
