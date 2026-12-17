import json, os, subprocess, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
FN = 'https://oyavnyflqnvqiysgvefl.supabase.co/functions/v1/catalogue-sync'
END = time.time() + float(os.environ.get('BUDGET_MIN', '320')) * 60

def oidc():
    u = os.environ['ACTIONS_ID_TOKEN_REQUEST_URL'] + '&audience=sounsouni-videos'
    r = urllib.request.Request(u, headers={'Authorization': 'Bearer ' + os.environ['ACTIONS_ID_TOKEN_REQUEST_TOKEN']})
    return json.load(urllib.request.urlopen(r, timeout=30))['value']

def call(body):
    for i in range(3):
        try:
            r = urllib.request.Request(FN, data=json.dumps(body).encode(), method='POST', headers={'Content-Type': 'application/json', 'X-GH-OIDC': oidc()})
            return json.load(urllib.request.urlopen(r, timeout=150))
        except Exception as e:
            print('appel serveur raté :', e)
            time.sleep(10)
    return {}

def work(it):
    d = '/tmp/v/' + it['id']
    os.makedirs(d, exist_ok=True)
    src, out = (d + '/in.mp4', d + '/out.mp4')
    try:
        h = {'User-Agent': 'Mozilla/5.0'}
        if it.get('ref'):
            h['Referer'] = it['ref']
        with urllib.request.urlopen(urllib.request.Request(it['src'], headers=h), timeout=120) as r, open(src, 'wb') as f:
            while True:
                b = r.read(1 << 20)
                if not b:
                    break
                f.write(b)
        a = os.path.getsize(src)
        if a < 20000:
            return {'id': it['id'], 'ok': False}
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', "scale='min(720,iw)':-2", '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-profile:v', 'main', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-ac', '2', '-movflags', '+faststart', out], check=True, timeout=600)
        b = os.path.getsize(out) if os.path.exists(out) else 0
        up = out if 20000 < b < a else src
        with open(up, 'rb') as f:
            data = f.read()
        req = urllib.request.Request(it['put'], data=data, method='PUT', headers={'Content-Type': 'video/mp4', 'Cache-Control': 'public, max-age=31536000, immutable'})
        urllib.request.urlopen(req, timeout=300).read()
        print(f"{it['id']} : {a // 1024} Ko -> {len(data) // 1024} Ko")
        return {'id': it['id'], 'key': it['key'], 'ok': True}
    except Exception as e:
        print(it['id'], 'raté :', e)
        return {'id': it['id'], 'ok': False}
    finally:
        subprocess.run(['rm', '-rf', d])
total = 0
while time.time() < END:
    j = call({'op': 'cjv_jobs', 'max': 20})
    items = j.get('items') or []
    print(f"à faire : {len(items)} vidéo(s), vérifiés : {j.get('checked')}, restent à vérifier : {j.get('left')}")
    if items:
        with ThreadPoolExecutor(4) as ex:
            res = list(ex.map(work, items))
        print('enregistrement :', call({'op': 'cjv_done', 'items': res}))
        total += sum((1 for r in res if r['ok']))
    elif not j or (not j.get('checked') and (not j.get('left'))) or j.get('stop'):
        break
print('vidéos faites :', total)
