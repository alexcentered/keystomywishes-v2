#!/usr/bin/env python3
"""Copy either the takedown notice or the full site into a publish directory.

Reads site-flags.json. takedown true publishes notice/ only. takedown false
publishes _full-site/ exactly. --takedown overrides the file for a local check.
"""
import argparse
import json
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NOTICE = ROOT / "notice"
FULL = ROOT / "_full-site"
FLAG = ROOT / "site-flags.json"


def takedown_enabled(override):
    if override is not None:
        return override == "true"
    try:
        data = json.loads(FLAG.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        sys.exit("Could not read site-flags.json: %s" % exc)
    value = data.get("takedown")
    if not isinstance(value, bool):
        sys.exit('site-flags.json "takedown" must be true or false')
    return value


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", default=str(ROOT / "_publish"))
    parser.add_argument("--takedown", choices=("true", "false"))
    args = parser.parse_args()
    enabled = takedown_enabled(args.takedown)
    out = Path(args.out)
    if out.exists():
        shutil.rmtree(out)
    if enabled:
        if (NOTICE / "index.html").read_bytes() != (NOTICE / "404.html").read_bytes():
            sys.exit("notice/index.html and notice/404.html differ")
        out.mkdir(parents=True)
        shutil.copy2(NOTICE / "index.html", out / "index.html")
        shutil.copy2(NOTICE / "404.html", out / "404.html")
        print("assembled notice -> %s" % out)
    else:
        shutil.copytree(FULL, out)
        print("assembled full site -> %s" % out)


if __name__ == "__main__":
    main()
