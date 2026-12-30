#!/usr/bin/env python3
"""data/ qovluğundakı məlumatı telefonlara buraxır: yoxlayır, imzalayır (sha256), data/index.json yazır. Sonra git commit + push.

  publish.py --checked                      yalnız "qanunla tutuşdurulub" tarixi (məlumat dəyişmir)
  publish.py --change DƏYİŞİKLİK.json       fayllar + "Yeni" kartı: {"t":[az,ru,en],"x":[az,ru,en],"u":"https://e-qanun.az/...","n":["327.1"]}
  publish.py --files                        fayllar dəyişib, amma sürücüyə deməyə dəyməz (səhv düzəlişi)
Ekrandakı hazır cümləni dəyişmək üçün: data/texts.json {"köhnə azərbaycanca cümlə": ["yeni az","ru","en"]}
Yeni və ya düzəldilmiş imtahan sualı: data/questions.json [{"id":1001,"theme":"...","prompt":"...","options":["DÜZGÜN","","",""],"why":"","law":"77, III","sign":"3.1"}]; köhnəni gizlətmək: {"id":12,"off":true}
Sualların və başlıqların ru/en tərcüməsi: data/words.json {"az cümlə":["ru","en"]}. Yeni nişan şəkli: data/signs/<ad>.png
"""
import datetime, hashlib, json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, '..', 'data'); I = os.path.join(D, 'index.json')
def load(n): return json.load(open(os.path.join(D, n), encoding='utf8'))
def bad(m): sys.exit('DAYANDIRILDI: ' + m)
HOST = re.compile(r'^https://([a-z0-9-]+\.)*(gov\.az|e-qanun\.az)/')
def three(x, w):
    if not (isinstance(x, list) and len(x) == 3 and all(isinstance(s, str) and s.strip() for s in x)): bad(f'{w}: üç dildə olmalıdır (az, ru, en)')

def check(prev):
    f = load('fines.json'); known = prev and len(json.loads(prev))
    if known and abs(len(f) - known) > 25: bad(f'cərimələrin sayı {known} idi, {len(f)} oldu')
    for x in f:
        if set(x) != set('nsdpabck') or not isinstance(x['b'], int) or not 0 <= x['b'] <= 10: bad(f'cərimə pozulub: {x}')
        if not re.match(r'^\d+(-\d+)?(\.\d+(-\d+)?)*$', x['n']) or not all(x[k].strip() for k in 'nsdpac'): bad(f'boş sahə: {x["n"]}')
        if x['c'] not in 'hereket suret park masin sened alkoqol piyada taksi yol'.split(): bad(f'bölmə: {x}')
    s = load('signs.json')
    if not 100 <= len(s) <= 400 or any(set(x) != set('nagi') for x in s): bad('signs.json')
    if len(load('radars.json')['elements']) < 100: bad('radars.json')
    if len(load('services.json')) < 100: bad('services.json')
    for k, v in load('texts.json').items(): three(v, 'texts.json: ' + k[:40])
    for k, v in load('words.json').items():
        if len(v) != 2: bad('words.json: ' + k[:40])
    for q in load('questions.json'):
        if q.get('off'): continue
        if len(q['options']) != 4 or len(set(q['options'])) != 4 or not q['prompt'] or not q['why'] or not q['law']: bad(f'sual: {q}')

def prices():
    """Yanacaq qiymətləri: hamısı yerində və ağlabatan olmalıdır (manatla)."""
    j = json.load(open(os.path.join(D, 'prices.json'), encoding='utf8')); p = j['prices']
    if not re.match(r'^20\d\d-\d\d-\d\d$', j['checked']): bad('qiymətin tarixi')
    for k in ('92', '95', '98', 'd', 'lpg', 'cng', 'ev', 'home'):
        v = p.get(k) or bad('qiymət yoxdur: ' + k)
        if not isinstance(v['p'], (int, float)) or not 0.03 <= v['p'] <= 6 or v['by'] not in 'sca': bad('qiymət səhvdir: %s %s' % (k, v))
    if len(j['nets']) < 2 or any(not n['n'] or not n['p'] or any(not 0.03 <= v <= 6 for v in n['p'].values()) for n in j['nets']): bad('şəbəkə qiymətləri')
    if any(n['p'].get(k, p[k]['p']) != p[k]['p'] for n in j['nets'] for k in ('92', 'd')): bad('dövlət qiyməti şəbəkədə fərqlidir')
    c = j['car']
    for k in ('recycle', 'insurance', 'transfer'):
        r = c[k]
        if len(r) < 3 or any(a[0] >= b[0] for a, b in zip(r, r[1:])): bad('maşın ödənişi: ' + k)
    if not 5 <= c['duty'] <= 300 or any(not 0 < x[1] <= 2000 for x in c['recycle'] + c['insurance']): bad('maşın ödənişinin məbləği')

def main():
    a = sys.argv[1:]
    if len(a) < 1 or a[0] not in ('--checked', '--change', '--files'): sys.exit(__doc__)
    old = json.load(open(I, encoding='utf8')) if os.path.exists(I) else {'v': 0, 'files': {}, 'changes': []}
    today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=4))).date()
    git = subprocess.run(['git', '-C', D, 'show', 'HEAD:data/fines.json'], capture_output=True)
    check(git.stdout.decode() if git.returncode == 0 else None)
    prices()
    files = {}
    for root, _, names in os.walk(D):
        for n in names:
            p = os.path.join(root, n); r = os.path.relpath(p, D)
            if r == 'index.json': continue
            if not re.match(r'^[a-z]+\.json$|^signs/[\w.-]+\.png$', r): bad('artıq fayl: ' + r)
            b = open(p, 'rb').read()
            if len(b) > 2_000_000: bad('böyük fayl: ' + r)
            files[r] = {'h': hashlib.sha256(b).hexdigest(), 's': len(b)}
    # --files qanunla tutuşdurma deyil: tarix olduğu kimi qalır.
    new = dict(old, checked=old.get('checked', '') if a[0] == '--files' else today.strftime('%d.%m.%Y'), files=files)
    if a[0] == '--checked':
        if files != old['files']: bad('fayllar dəyişib, --change və ya --files yazın')
    else:
        if a[0] == '--change':
            c = json.load(open(a[1], encoding='utf8')); three(c['t'], 't'); three(c['x'], 'x')
            if not HOST.match(c['u']): bad('mənbə rəsmi sayt deyil: ' + c['u'])
            c = {'d': today.isoformat(), 't': c['t'], 'x': c['x'], 'u': c['u'], 'n': c.get('n', [])}
            new['changes'] = ([c] + old['changes'])[:30]
        elif files == old['files']: bad('dəyişiklik yoxdur')
    new['v'] = old['v'] + 1
    json.dump(new, open(I, 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('v', new['v'], new['checked'], 'fayl:', len(files), 'dəyişiklik kartı:', len(new['changes']))
main()
