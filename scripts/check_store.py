"""Check the length limits of store/listing.md. Run: python3 scripts/check_store.py"""
from pathlib import Path
import re
import sys

text = (Path(__file__).resolve().parents[1] / 'store/listing.md').read_text()
bad = 0
for title, limit, body in re.findall(r'^### (.+?) \((\d+)\)\n(.*?)(?=\n#|\Z)', text, re.S | re.M):
    size = len(body.strip())
    bad += size > int(limit)
    print('TOO LONG' if size > int(limit) else 'ok', f'{size}/{limit}', title)
sys.exit(bool(bad))
