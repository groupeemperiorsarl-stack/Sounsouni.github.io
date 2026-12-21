# Essai : tri des images de description (IA vision) + fiche détaillée en français (IA texte), sur un article.
import base64, json, os, sys, time, urllib.request
OL = 'http://127.0.0.1:11434/api/chat'
def ask(model, prompt, imgs=None, n=1200):
    m = {'role': 'user', 'content': prompt}
    if imgs: m['images'] = imgs
    b = {'model': model, 'messages': [m], 'stream': False, 'format': 'json', 'options': {'temperature': 0.2, 'num_predict': n, 'num_ctx': 8192}}
    r = urllib.request.Request(OL, data=json.dumps(b).encode(), headers={'Content-Type': 'application/json'})
    return json.loads(json.load(urllib.request.urlopen(r, timeout=2400))['message']['content'])
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).read()
pid = sys.argv[1]; urls = sys.argv[2].split(',')
p = json.loads(get('https://sns-api.sounsouni.workers.dev/p?id=' + pid)); p = p.get('product', p)
VIS = ('Tu regardes une image tirée de la description d\'un article vendu sur Alibaba. Réponds UNIQUEMENT en JSON : '
       '{"type": "produit" | "caracteristiques" | "pub_fournisseur" | "entreprise" | "usine" | "livraison" | "certificat" | "autre", '
       '"contact": true si on voit un numéro de téléphone, WhatsApp, WeChat, e-mail, site web ou QR code, sinon false, '
       '"texte": "toutes les informations techniques lisibles dans l\'image (dimensions, poids, puissance, batterie, contenu du colis, boutons, modèles…), traduites en français ; vide s\'il n\'y en a pas"}')
kept, notes, t0 = [], [], time.time()
for u in urls:
    t = time.time()
    try:
        img = base64.b64encode(get(u.replace('.jpg', '.jpg_640x640.jpg') if '_640x640' not in u else u)).decode()
        o = ask('gemma3:4b', VIS, [img], 1200)
    except Exception as e:
        print('image ratée', u, e); continue
    ok = o.get('type') in ('produit', 'caracteristiques') and not o.get('contact')
    print(f"IMAGE {'GARDÉE ' if ok else 'RETIRÉE'} {o.get('type')} contact={o.get('contact')} {time.time()-t:.0f}s {u[-40:]}")
    if o.get('texte'): print('   texte :', str(o.get('texte'))[:300])
    if ok: kept.append(u)
    if o.get('texte') and not o.get('contact'): notes.append(str(o['texte']))
print('tri des images :', round(time.time() - t0), 's')
opts = {'Couleur': p.get('colors') or [], 'Taille': p.get('sizes') or []}
src = {'titre': p.get('name'), 'choix_proposés': opts, 'unité_de_vente': p.get('unit'), 'minimum': p.get('moq'),
       'texte_du_fournisseur': (p.get('description') or '')[:3000], 'infos_lues_dans_les_images': notes}
W = ('Tu es rédacteur pour Sounsouni, boutique en ligne au Mali (clients simples, français simple). À partir des informations ci-dessous, '
     'écris la fiche de l\'article. Règles : n\'invente RIEN (si une information manque, ne la mets pas) ; ne cite jamais le nom ni le contact du fournisseur ; '
     'pas de prix ni de livraison (déjà affichés ailleurs). Réponds UNIQUEMENT en JSON : '
     '{"resume": "2 à 3 phrases : ce que c\'est et à quoi ça sert", '
     '"caracteristiques": ["Nom : valeur", …] (les plus utiles, 6 à 15), '
     '"dans_le_colis": ["…"] (seulement si connu), '
     '"choix": {"nom": "le vrai nom des choix proposés : Couleur, Modèle, Taille, Longueur, Puissance, Capacité… (\'Couleur\' seulement si ce sont vraiment des couleurs)", '
     '"explications": [{"valeur": "valeur exacte telle que proposée", "explication": "ce que ce choix veut dire pour le client, ou \'Information non précisée par l\'usine\'"}]}, '
     '"conseils": ["1 à 3 conseils d\'utilisation utiles"]}\n\nINFORMATIONS :\n')
t = time.time(); f = ask(os.environ.get('WM', 'gemma3:4b'), W + json.dumps(src, ensure_ascii=False), None, 1500)
print('rédaction :', round(time.time() - t), 's')
print('FICHE ' + json.dumps({'id': pid, 'images_gardees': kept, 'fiche': f}, ensure_ascii=False))
