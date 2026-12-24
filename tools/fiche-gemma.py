# Fiches détaillées des articles (21/12/2026) :
#  1) tri des images de description par l'IA locale gemma3:4b (garde produit/caractéristiques, retire pubs, contacts, usine, livraison) ;
#  2) rédaction de la fiche en français par Gemini (clé gratuite), à partir du texte du fournisseur, des images gardées et des notes du tri.
import base64, json, os, random, re, sys, time, urllib.request, urllib.error
API = 'https://sns-api.sounsouni.workers.dev/imp'
OL = 'http://127.0.0.1:11434/api/chat'
END = time.time() + float(os.environ.get('BUDGET_MIN', '320')) * 60
W = int(sys.argv[1]) if len(sys.argv) > 1 else 0

def oidc():
    u = os.environ['ACTIONS_ID_TOKEN_REQUEST_URL'] + '&audience=sns-api'
    r = urllib.request.Request(u, headers={'Authorization': 'Bearer ' + os.environ['ACTIONS_ID_TOKEN_REQUEST_TOKEN']})
    return json.load(urllib.request.urlopen(r, timeout=30))['value']

def imp(op, **kw):
    for i in range(3):
        try:
            b = dict(kw, op=op)
            r = urllib.request.Request(API, data=json.dumps(b).encode(), method='POST', headers={'Content-Type': 'application/json', 'User-Agent': 'sns-fiche/1.0', 'Authorization': 'Bearer ' + oidc()})
            return json.load(urllib.request.urlopen(r, timeout=120))
        except Exception as e:
            print('serveur :', op, e); time.sleep(15)
    return {}

def get(u, n=60):
    return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=n).read()

def small(u):
    # Vignette 640 px servie par Alibaba (plus légère) ; sinon l'image d'origine.
    for v in ([u + '_640x640.jpg'] if 'alicdn.com' in u and '_640x640' not in u else []) + [u]:
        try:
            b = get(v)
            if len(b) > 3000: return b
        except Exception:
            pass
    return None

def ollama(prompt, img, n=1200):
    b = {'model': 'gemma3:4b', 'messages': [{'role': 'user', 'content': prompt, 'images': [img]}], 'stream': False, 'format': 'json', 'options': {'temperature': 0.1, 'num_predict': n, 'num_ctx': 4096}}
    r = urllib.request.Request(OL, data=json.dumps(b).encode(), headers={'Content-Type': 'application/json'})
    return json.loads(json.load(urllib.request.urlopen(r, timeout=600))['message']['content'])

VIS = ('Tu regardes une image tirée de la description d\'un article vendu sur Alibaba. Réponds UNIQUEMENT en JSON : '
       '{"type": "produit" | "caracteristiques" | "pub_fournisseur" | "entreprise" | "usine" | "livraison" | "certificat" | "autre", '
       '"contact": true si on voit un numéro de téléphone, WhatsApp, WeChat, e-mail, site web ou QR code, sinon false, '
       '"texte": "les informations techniques lisibles dans l\'image (dimensions, poids, puissance, batterie, contenu du colis, boutons, modèles…), en français, 600 caractères au plus ; vide s\'il n\'y en a pas"}')

def trier(it):
    kept, notes = [], []
    for u in (it.get('imgs') or [])[:10]:
        b = small(u)
        if not b: continue
        try:
            o = ollama(VIS, base64.b64encode(b).decode())
        except Exception as e:
            print('  image non lue', str(e)[:80]); continue
        ok = o.get('type') in ('produit', 'caracteristiques') and not o.get('contact')
        if ok: kept.append(u)
        t = str(o.get('texte') or '').strip()
        if t and not o.get('contact') and o.get('type') in ('produit', 'caracteristiques'): notes.append(t[:900])
    return kept, notes

GEM = {'key': '', 'models': ['gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-3.5-flash', 'gemini-flash-latest', 'gemini-3.8-flash'], 'dead': set(), 'at': 0}
PROMPT = ('Tu es rédacteur pour Sounsouni, boutique en ligne au Mali. Les clients lisent un français simple. '
          'Écris la fiche de cet article à partir des informations ci-dessous et des images jointes (photos du produit, tableaux de caractéristiques). '
          'RÈGLES : n\'invente RIEN — chaque information doit venir du texte ou des images ; si une information manque, ne la mets pas. '
          'Ne cite jamais le nom, la ville, le site ni les contacts du fournisseur ou de l\'usine. Pas de prix, pas de livraison, pas de délai, pas de minimum de commande (déjà affichés ailleurs). '
          'TOUT en français (aucun mot anglais : traduis « water resistant », « assembled », « for a US quarter »…). Unités métriques (convertis les pouces en cm, les livres en kg). Pas de doublon (une caractéristique une seule fois). « Nom du produit » n\'est pas une caractéristique : écris plutôt « Modèle : … ». '
          'Pour les CHOIX proposés : donne leur vrai nom (« Couleur » seulement si ce sont vraiment des couleurs ; sinon Modèle, Taille, Longueur, Puissance, Capacité, Tension, Quantité, Lot…) '
          'et explique chaque valeur, telle qu\'elle est écrite, en une phrase claire et utile pour le client (ce qui change concrètement) ; si le texte et les images ne permettent pas de le savoir avec certitude, écris exactement « Information non précisée par l\'usine » — ne réponds jamais par une phrase vide comme « Option 3 M ». '
          'Les images sont numérotées (Image 1, Image 2…). Indique dans "images_a_garder" les numéros des images utiles au client : photos du produit, schémas, tableaux de caractéristiques, contenu du colis. NE GARDE JAMAIS une image qui montre un numéro de téléphone, WhatsApp, WeChat, e-mail, site web ou QR code, ni la présentation de l\'entreprise, l\'usine, les certificats, la livraison ou l\'emballage d\'expédition. '
          'Réponds UNIQUEMENT en JSON : {"images_a_garder": [numéros], "resume": "2 à 4 phrases : ce que c\'est, à quoi ça sert, pour qui", '
          '"caracteristiques": ["Nom : valeur"] (8 à 14, les plus utiles d\'abord), "dans_le_colis": ["…"] (seulement si connu), '
          '"choix": {"nom": "…", "explications": [{"valeur": "…", "explication": "…"}]} (seulement s\'il y a des choix 1), '
          '"choix_taille": {"nom": "…", "explications": [{"valeur": "…", "explication": "…"}]} (seulement s\'il y a des choix 2), '
          '"conseils": ["1 à 3 conseils d\'utilisation ou d\'entretien vraiment utiles"], '
          '"copie": true si l\'article imite une grande marque (boîte, logo ou nom de modèle d\'une autre marque que celle du titre ; marque connue vendue par une usine inconnue ; caractéristiques impossibles comme 16 Go + 1 To pour un petit prix), sinon false}\n\nINFORMATIONS :\n')

ZAI = {'key': '', 'pause': 0}

def zai_ok():
    return ZAI['key'] and time.time() > ZAI['pause']

HORS = os.environ.get('HORS', '')   # 'gemini' ou 'zai' : fiches rangées dans un fichier, rien n'est écrit dans la base

def dispo():
    return gemini_key() or zai_ok()

def zai(text, sent):
    # Secours gratuit (Z.AI, GLM-4.6V-Flash) quand le quota Gemini du jour est fini. Souvent surchargé : on réessaie peu, puis pause 10 min.
    content = [{'type': 'text', 'text': text}]
    for i, u in enumerate(sent): content += [{'type': 'text', 'text': 'Image %d :' % (i + 1)}, {'type': 'image_url', 'image_url': {'url': u}}]
    body = {'model': 'glm-4.6v-flash', 'messages': [{'role': 'user', 'content': content}], 'temperature': 0.2}
    for essai in range(3):
        try:
            r = urllib.request.Request('https://api.z.ai/api/paas/v4/chat/completions', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'Authorization': 'Bearer ' + ZAI['key'], 'User-Agent': 'sns-fiche/1.0'})
            t = json.load(urllib.request.urlopen(r, timeout=300))['choices'][0]['message']['content']
            t = re.sub(r'^```(json)?|```$', '', t.strip()).strip(); i, j = t.find('{'), t.rfind('}')
            return json.loads(t[i:j + 1])
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:200]
            if e.code in (429, 500, 502, 503): time.sleep(30 * (essai + 1)); continue
            print('  zai', e.code, msg[:160]); ZAI['pause'] = time.time() + 3600; return None
        except Exception as e:
            print('  zai', str(e)[:120]); return None
    print('  zai surchargé, pause 10 min'); ZAI['pause'] = time.time() + 600
    return None

def gemini_key():
    if time.time() - GEM['at'] > 1800 or not GEM['key']:
        g = imp('fiche_gem'); GEM['key'] = g.get('key') or ''; GEM['stop'] = 0 if HORS else g.get('stop') or 0; GEM['at'] = time.time(); ZAI['key'] = g.get('zai') or ''
    return GEM['key'] if not GEM.get('stop') else ''

def rediger(it):
    key = gemini_key()
    if HORS == 'zai': key = ''
    if HORS == 'gemini': ZAI['key'] = ''
    if not key and not zai_ok(): return None
    src = {'titre': it.get('name'), 'rayon': it.get('cat'), 'choix 1': it.get('colors') or [], 'choix 2': it.get('sizes') or [],
           'texte_du_fournisseur': (it.get('plain') or '')[:4500], 'notes_lues_dans_les_images': (it.get('tri') or {}).get('notes') or []}
    parts = [{'text': PROMPT + json.dumps(src, ensure_ascii=False)}]
    sent = []
    pool = ((it.get('tri') or {}).get('kept') or []) if it.get('tri') else (it.get('imgs') or [])
    for u in pool[:10]:
        b = small(u)
        if b:
            sent.append(u); parts.append({'text': 'Image %d :' % len(sent)}); parts.append({'inline_data': {'mime_type': 'image/jpeg', 'data': base64.b64encode(b).decode()}})
    it['_sent'] = sent
    if not key:
        return zai(parts[0]['text'], sent)
    body = {'contents': [{'parts': parts}], 'generationConfig': {'temperature': 0.2, 'responseMimeType': 'application/json', 'maxOutputTokens': 12000}}
    for m in GEM['models']:
        if m in GEM['dead']: continue
        for essai in range(4):
            try:
                r = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': key})
                j = json.load(urllib.request.urlopen(r, timeout=300))
                t = ''.join(p.get('text', '') for p in j['candidates'][0]['content']['parts'] if not p.get('thought'))
                return json.loads(t)
            except urllib.error.HTTPError as e:
                msg = e.read().decode()[:300]
                if e.code == 429 and re.search('PerDay|per day|daily', msg, re.I): GEM['dead'].add(m); print('  quota du jour fini pour', m); break
                if e.code in (429, 500, 503): time.sleep(20 * (essai + 1)); continue   # limite par minute ou surcharge : on attend et on réessaie le même modèle
                if e.code == 404: GEM['dead'].add(m); break
                print('  gemini', m, e.code, msg[:160]); return None
            except Exception as e:
                print('  gemini', m, str(e)[:120]); return None
    if len(GEM['dead']) >= len(GEM['models']):
        # Tous les quotas gratuits du jour sont épuisés : reprise demain (vers 8 h, heure de Bamako).
        t = time.gmtime(); nxt = time.mktime((t.tm_year, t.tm_mon, t.tm_mday, 8, 5, 0, 0, 0, 0)) - time.timezone
        if nxt < time.time(): nxt += 86400
        if not HORS: imp('fiche_gemstop', until=int(nxt * 1000))
        GEM['stop'] = nxt
    if zai_ok(): return zai(parts[0]['text'], sent)
    return None

def gardees(it, f):
    sent = it.get('_sent') or []
    try: idx = [int(x) for x in (f.get('images_a_garder') or [])]
    except Exception: idx = []
    return [sent[i - 1] for i in idx if 1 <= i <= len(sent)][:8]

def hors():
    # Gemini prend le début de la file, Z.AI à partir du 1500e (la discussion Claude prend à partir du 3000e).
    dep = int(os.environ.get('DEPART') or 0)   # reprise : nombre d'articles déjà préparés à sauter
    stages = [('ecrire', 0), ('tri', dep)] if HORS == 'gemini' else [('tri', 1500 + dep)]
    n_ok = rates = 0
    with open('fiches-%s.jsonl' % HORS, 'a') as out:
        for stage, off in stages:
            while time.time() < END:
                r = imp('fiche_lire', stage=stage, n=10, offset=off)
                if not r.get('n'): break
                off += r['n']
                for it in r.get('items') or []:
                    if time.time() >= END: break
                    gemini_key()
                    if HORS == 'gemini' and len(GEM['dead']) >= len(GEM['models']): print('quota Gemini du jour fini'); return n_ok
                    if HORS == 'zai' and not zai_ok(): time.sleep(max(0, min(600, ZAI['pause'] - time.time())))
                    f = rediger(it)
                    if f:
                        out.write(json.dumps({'id': it['id'], 'f': f, 'kept': gardees(it, f)}, ensure_ascii=False) + '\n'); out.flush()
                        n_ok += 1; rates = 0; print('fiche', it['id'], 'prête', n_ok)
                    else:
                        rates += 1
                        if rates >= 40: print('trop d\'échecs de suite, arrêt'); return n_ok
                    time.sleep(4)
    return n_ok

if HORS:
    print('fin : fiches préparées', hors()); sys.exit(0)

done = 0
while time.time() < END:
    if not dispo():
        time.sleep(300); GEM['at'] = 0; continue
    items = (imp('fiche_jobs', stage='ecrire', n=3).get('items') or []) + (imp('fiche_jobs', stage='tri', n=3).get('items') or [])
    if not items:
        time.sleep(300); continue
    for it in items:
        if not dispo(): imp('fiche_fail', id=it['id']); continue
        f = rediger(it)
        if f:
            r = imp('fiche_put', id=it['id'], f=f, kept=gardees(it, f))
            done += 1 if r.get('ok') else 0; print('fiche', it['id'], 'ok' if r.get('ok') else r, len(gardees(it, f)), '/', len(it.get('_sent') or []), 'images')
        else:
            imp('fiche_fail', id=it['id'])
        time.sleep(4)
print('fin : fiches', done)
