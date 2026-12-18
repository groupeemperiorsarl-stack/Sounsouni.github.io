import json, re, urllib.request, concurrent.futures, os
R2 = "https://pub-7983aef3fdfa458d83aabd2b25c10033.r2.dev"
UA = {"User-Agent": "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36"}
HOST = re.compile(r"^https?://[^/]*(alibaba\.com|alicdn\.com|aliexpress-media\.com)/", re.I)
def get(u):
    return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read())
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k): return None
op = urllib.request.build_opener(NoRedirect)
def resolve(u):
    cur = re.sub(r"^http://", "https://", u, flags=re.I)
    for _ in range(4):
        try:
            r = op.open(urllib.request.Request(cur, headers={**UA, "Range": "bytes=0-0"}), timeout=20); r.close(); break
        except urllib.error.HTTPError as e:
            loc = e.headers.get("Location") if 300 <= e.code < 400 else None
            if not loc: break
            cur = re.sub(r"^http://", "https://", urllib.parse.urljoin(cur, loc), flags=re.I)
        except Exception: break
    return u, cur
idx = get(R2 + "/index.json?t=1")
vids = set()
for i in range(int(idx["pages"])):
    for p in get(f"{R2}/c/{idx['v']}/p{i}.json"):
        v = p.get("video") or ""
        if isinstance(v, str) and HOST.match(v): vids.add(v)
old = {}
try: old = json.load(open("v/alibaba.json"))
except Exception: pass
todo = [u for u in vids if u not in old]
with concurrent.futures.ThreadPoolExecutor(16) as ex:
    for u, t in ex.map(resolve, todo): old[u] = t
out = {u: old[u] for u in vids if u in old}
os.makedirs("v", exist_ok=True)
json.dump(out, open("v/alibaba.json", "w"), separators=(",", ":"))
print(len(vids), "videos,", len(todo), "new")
