"""Build static Open Food Facts search data from the filtered STING JSON."""

import argparse
from collections import defaultdict
import html
import json
import math
from pathlib import Path
import re
import unicodedata


FIELDS = ("kcal_100g", "proteines_100g", "glucides_100g", "lipides_100g")


def normalize(text):
    text = unicodedata.normalize("NFD", text.lower()).replace("œ", "oe")
    text = re.sub(r"[\u0300-\u036f]", "", text)
    return re.sub(r"[^a-z0-9]+", " ", text).strip()


def search_words(name):
    name = re.sub(r"^(?:un|une|le|la|les|des|l) ", "", normalize(name))
    return re.sub(r"^oeufs\b", "oeuf", name)


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False),
                    encoding="utf-8")


def build(source, destination):
    with source.open(encoding="utf-8") as file:
        products = json.load(file)
    names = defaultdict(list)
    codes = defaultdict(dict)
    excluded = set()
    seen = set()
    for product in products:
        code = product["code_barres"]
        if not re.fullmatch(r"[0-9]+", code):
            raise ValueError(f"Code invalide : {code!r}")
        if code in seen:
            raise ValueError(f"Code en double : {code}")
        seen.add(code)
        values = [product[field] for field in FIELDS]
        if any(type(value) not in (int, float) or not math.isfinite(value) or not 0 <= value <= limit
               for value, limit in zip(values, (1000, 100, 100, 100))):
            excluded.add(code)
            continue
        name = html.unescape(product["nom"]).strip()
        brand = html.unescape(product.get("marque", "")).strip()
        key = search_words(name).split(" ", 1)[0][:3] or "_"
        label = html.unescape(product.get("portion", "")).strip()
        row = [code, name, brand, *values]
        if label:
            row.append(label)
        names[key].append(row)

    destination.mkdir(parents=True, exist_ok=True)
    for key, rows in names.items():
        rows.sort(key=lambda row: (search_words(row[1]), normalize(row[2]), row[0]))
        for index, row in enumerate(rows):
            codes[row[0][-3:]][row[0]] = [key, index]
        write_json(destination / f"name-{key}.json", rows)
    for code in excluded:
        codes[code[-3:]][code] = None
    for key, rows in codes.items():
        write_json(destination / f"code-{key}.json", rows)
    write_json(destination / "index.json", {
        "names": sorted(names), "codes": sorted(codes),
        "included": len(seen) - len(excluded), "excluded": len(excluded),
    })
    print(f"{len(seen) - len(excluded):,} références intégrées, {len(excluded):,} écartées")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    build(args.source, args.destination)
