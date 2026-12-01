import json, sys
d = json.load(sys.stdin)["devices"]
c = [(k, x) for k, v in d.items() if "iOS" in k for x in v if x["name"].startswith("iPhone")]
c.sort(key=lambda t: t[0])
print(c[-1][1]["udid"])
print(c[-1][0], c[-1][1]["name"], file=sys.stderr)
