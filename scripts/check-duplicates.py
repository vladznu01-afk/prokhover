#!/usr/bin/env python3
"""Compare English sources by the Jaccard similarity of five-word sequences."""

import argparse
import csv
from itertools import combinations
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
SOURCES = (
    ("src/main/resources/content/articles", "*/en.md"),
    ("it/src/main/resources/it/articles", "*/*-en.md"),
    ("explore-mode/src/main/resources/explore", "**/*en.md"),
)


def sequences(path):
    words = re.findall(r"[a-z0-9]+", path.read_text(encoding="utf-8").lower())
    return set(zip(*(words[i:] for i in range(5))))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--csv", type=Path, help="Write pairs with shared sequences")
    args = parser.parse_args()
    pages = {path.relative_to(ROOT): sequences(path) for directory, pattern in SOURCES
             for path in sorted((ROOT / directory).glob(pattern))}
    pairs = []
    for (a, left), (b, right) in combinations(pages.items(), 2):
        matches = len(left & right)
        if matches:
            pairs.append((matches / (len(left) + len(right) - matches), a, b))
    pairs.sort(reverse=True)
    if args.csv:
        with args.csv.open("w", newline="", encoding="utf-8") as output:
            writer = csv.writer(output)
            writer.writerow(["Jaccard (%)", "First source", "Second source"])
            writer.writerows((round(score * 100, 2), a, b) for score, a, b in pairs)
    print(f"Compared {len(pages)} files. Most similar pairs:")
    for score, a, b in pairs[:5]:
        print(f"{score:.1%}  {a}  {b}")
    if any(score == 1 for score, _, _ in pairs):
        raise SystemExit("Identical sequence sets found. Review the matching sources.")


if __name__ == "__main__":
    main()
