"""Run from the matching release checkout after publishing fixtures/rain."""
import argparse
import json
import subprocess

parser = argparse.ArgumentParser()
parser.add_argument("task", choices=["water"])
parser.parse_args()

def invoke(*args):
    return subprocess.run(["eonloci-cli", *args], text=True,
                          capture_output=True, check=True).stdout

result = json.loads(invoke("query", "fixtures/rain/query.json"))
receipt = result["receipt_id"]
invoke("verify", receipt)
print(json.dumps({"version": result["version_id"], "receipt": receipt,
                  "digest": result["digest"], "rows": result["rows"]}))
