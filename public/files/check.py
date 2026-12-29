"""Reproduce the seven-row reference query with the Python standard library."""
import csv
from pathlib import Path

with Path(__file__).with_name("rain.csv").open(encoding="utf-8", newline="") as source:
    matches = [
        row["station"] for row in csv.DictReader(source)
        if row["mm"] and int(row["mm"]) > 30 and int(row["hour"]) == 16
        and 0 <= int(row["x"]) <= 10 and 0 <= int(row["y"]) <= 10
    ]
assert matches == ["B", "C"]
print(*matches)
