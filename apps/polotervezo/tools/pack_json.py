"""Writes each data pack of a built app as text beside it: data/x.bin -> data/x.json = {"gz": base64}.

For hosts that do not serve binary files. The app asks for the .bin first and falls back to the .json.

    python3 apps/polotervezo/tools/pack_json.py dist/polotervezo
"""
import base64
import json
import pathlib
import sys

root = pathlib.Path(sys.argv[1]) / "data"
for src in sorted(root.glob("*.bin")):
    out = src.with_suffix(".json")
    out.write_text(json.dumps({"gz": base64.b64encode(src.read_bytes()).decode("ascii")}))
    print(out.name, out.stat().st_size)
