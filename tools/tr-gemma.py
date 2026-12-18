import html, json, os, re, sys, time, urllib.request
FN = os.environ.get('SNS_FN') or 'https://oyavnyflqnvqiysgvefl.supabase.co/functions/v1/catalogue-sync'
SHARD, OF = (int(sys.argv[1]), int(sys.argv[2]))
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
if sys.argv[3:] == ['count']:
    j = call({'op': 'tr_jobs', 'shard': 0, 'of': 1, 'max': 0})
    n = int(j.get('total') or 0)
    k = max(0, min(20, (n + 14) // 15))
    print('articles à traduire :', n, 'ordinateurs :', k)
    with open(os.environ['GITHUB_OUTPUT'], 'a') as f:
        f.write('matrix=' + json.dumps(list(range(k))) + '\n' + 'of=' + str(max(k, 1)) + '\n')
    sys.exit(0)
from llama_cpp import Llama
from huggingface_hub import hf_hub_download
llm = Llama(model_path=hf_hub_download('bartowski/google_gemma-3-12b-it-GGUF', 'google_gemma-3-12b-it-Q4_K_M.gguf'), n_ctx=4096, n_threads=4, verbose=False)
P = 'Traduis en français simple pour une boutique en ligne au Mali. Réponds UNIQUEMENT en JSON {"name":string,"keys":string[],"desc":string}. keys : même nombre et même ordre que l\'entrée (liste vide si l\'entrée est vide, ne jamais inventer ; couleurs/tailles, garder les tailles comme XL, 42…). name : court et vendeur (max 80 caractères), sans marque. desc : garder les lignes et les mesures, ne rien inventer.\n'
done = 0
while time.time() < END:
    j = call({'op': 'tr_jobs', 'shard': SHARD, 'of': OF, 'max': 5})
    items = j.get('items') or []
    if not items and int(j.get('total') or 0) > 0:
        import random
        j = call({'op': 'tr_jobs', 'shard': random.randrange(OF), 'of': OF, 'max': 5})
        items = j.get('items') or []
    if not items:
        if time.time() > END - 600:
            break
        time.sleep(120)
        continue
    res = []
    for it in items:
        src = {'name': html.unescape(it.get('name') or ''), 'keys': [html.unescape(k) for k in it.get('keys') or []], 'desc': html.unescape(it.get('desc') or '')[:1500]}
        for _ in range(2):
            try:
                r = llm.create_chat_completion(messages=[{'role': 'user', 'content': P + json.dumps(src, ensure_ascii=False)}], response_format={'type': 'json_object'}, temperature=0.2, max_tokens=1500)
                o = json.loads(r['choices'][0]['message']['content'])
                ks = o.get('keys') if isinstance(o.get('keys'), list) else []
                orig = it.get('keys') or []
                if len(ks) != len(orig):
                    ks = [str(k) for k in ks + orig[len(ks):]][:len(orig)]
                SZ = re.compile('^(XXXS|XXS|XS|S|M|L|XL|XXL|XXXL|[2-9]XL|\\d{1,3}([.,]\\d+)?\\s?(cm|mm|m|inch|"|ml|l|g|kg)?)$', re.I)
                ks = [o if len(o) <= 3 or SZ.match(o) or (str(k) != o and str(k) in orig) else str(k) for o, k in zip(orig, ks)]
                res.append({'id': it['id'], 'name': o.get('name', ''), 'keys': ks, 'desc': o.get('desc', '') if src['desc'] else ''})
                break
            except Exception as e:
                print('erreur', it['id'], e)
        print(it['id'], '->', res[-1]['name'] if res and res[-1]['id'] == it['id'] else 'raté', flush=True)
    if res:
        d = call({'op': 'tr_done', 'items': res})
        print('enregistrement :', d)
        done += int(d.get('ok') or 0)
        if not d.get('ok') and (not d.get('bad')):
            break
print('articles traduits :', done)
