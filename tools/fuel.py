#!/usr/bin/env python3
"""Həftəlik yanacaq qiyməti yoxlaması (benzin, dizel, qaz). Şarj və maşın ödənişlərinə toxunmur.

  fuel.py                               saytı oxuyur, proqramla tutuşdurur, heç nəyi dəyişmir. 0: eynidir, 1: fərq var, 2: oxunmadı
  fuel.py --same                        qiymətlər eynidir: yalnız yoxlama tarixini yeniləyir (sayt yenidən oxunur)
  fuel.py --set 95=1.70 SOCAR.98=2.40 --src URL1 URL2
                                        yeni qiymət: iki ayrı saytdan mənbə lazımdır. "95=" bütün şəbəkələrə, "SOCAR.98=" bir şəbəkəyə
Sonra: publish.py --files, commit, push.
"""
import datetime, html, json, os, re, sys, urllib.parse, urllib.request
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'prices.json')
URL = 'https://operativmm.az/az/benzin-qiymeti'
KEYS = {'92': 'Aİ-92', '95': 'Aİ-95', '98': 'Aİ-98', 'd': 'Dizel', 'cng': 'Metan (CNG)', 'lpg': 'Maye qaz (LPG)'}
MONTHS = 'yanvar fevral mart aprel may iyun iyul avqust sentyabr oktyabr noyabr dekabr'.split()
JUMP = 0.35  # bundan böyük sıçrayış səhv ola bilər: sahibindən soruşulur
today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=4))).date()
def stop(m, code=2): print(m); sys.exit(code)

def parse(t):
    """Səhifədən qiymətlər və oxunma tarixi. Bir şey tapılmasa, təxmin etmir."""
    t = re.sub(r'(?is)<(script|style).*?</\1>', ' ', t); t = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', t)))
    i = t.find('1 litrin qiyməti'); body = t[i:] if i >= 0 else ''
    num = r'(?:(?!Aİ-|Dizel|CNG|LPG)[^₼])*?(\d{1,2}[.,]\d{2}) ₼'  # başqa yanacağın qiymətinə keçmir
    row = {'92': r'Aİ-92 Dövlət' + num, '95': r'Aİ-95 \(Premium\)' + num, '98': r'Aİ-98 \(Super\)' + num, 'd': r'Dizel Dövlət' + num,
           'cng': r'CNG \(metan\) ₼ / m³' + num, 'lpg': r'LPG \(propan-butan\)' + num}
    got = {}
    for k, r in row.items():
        m = re.search(r, body)
        if not m: raise ValueError('qiymət tapılmadı: ' + k)
        got[k] = float(m[1].replace(',', '.'))
    m = re.search(r'Saytlardan oxunub: (\d{1,2}) (\w+) (20\d\d)', body)
    if not m or m[2] not in MONTHS: raise ValueError('oxunma tarixi tapılmadı')
    return got, datetime.date(int(m[3]), MONTHS.index(m[2]) + 1, int(m[1]))

def read():
    try:
        r = urllib.request.Request(URL, headers={'User-Agent': 'Mozilla/5.0'})
        got, day = parse(urllib.request.urlopen(r, timeout=40).read().decode('utf8', 'replace'))
    except Exception as e: stop(f'OXUNMADI: {type(e).__name__}: {e}')
    if not -2 <= (today - day).days <= 10: stop(f'OXUNMADI: saytdakı qiymət köhnədir ({day})')
    return got

def compare(j, got): return {k: (j['prices'][k]['p'], v) for k, v in got.items() if abs(j['prices'][k]['p'] - v) > 0.0001}

def change(j, sets, srcs):
    hosts = {'.'.join(urllib.parse.urlparse(u).netloc.split('.')[-2:]) for u in srcs if u.startswith('https://')}
    if len(hosts) < 2: stop('DAYANDIRILDI: iki ayrı saytdan mənbə lazımdır')
    if not sets: stop('DAYANDIRILDI: qiymət yazılmayıb')
    nets = {n['n']: n['p'] for n in j['nets']}
    for s in sets:
        m = re.match(r'^(?:([A-Za-z]+)\.)?(92|95|98|d|cng|lpg)=(\d{1,2}(?:\.\d{1,3})?)$', s) or stop('DAYANDIRILDI: ' + s)
        net, k, v = m[1], m[2], float(m[3]); old = nets.get(net, {}).get(k) if net else j['prices'][k]['p']
        if net and (k in ('92', 'd') or old is None): stop('DAYANDIRILDI: bu şəbəkədə belə qiymət yoxdur: ' + s)
        if v <= 0 or abs(v / old - 1) > JUMP: stop(f'SORUŞ: {s} çox fərqlidir (idi {old}). Sahibi təsdiq etməlidir')
        if net: nets[net][k] = v
        else:
            j['prices'][k]['p'] = v
            for p in nets.values():
                if k in p: p[k] = v
        print(f'{s}: {old} → {v}')
    j['sources'] = (srcs + [u for u in j['sources'] if u not in srcs])[:14]

def save(j): j['checked'] = today.isoformat(); open(P, 'w', encoding='utf8').write(json.dumps(j, ensure_ascii=False, indent=1))

def main():
    a = sys.argv[1:]; j = json.load(open(P, encoding='utf8'))
    if a[:1] == ['--set']:
        i = a.index('--src') if '--src' in a else len(a); change(j, a[1:i], a[i + 1:]); save(j); return
    if a not in ([], ['--same']): sys.exit(__doc__)
    diff = compare(j, read())
    for k, (o, n) in diff.items(): print(f'FƏRQ {k} ({KEYS[k]}): proqramda {o}, saytda {n}')
    if diff: sys.exit(1)
    print('Qiymətlər eynidir, son yoxlama:', j['checked'])
    if a: save(j)
if __name__ == '__main__': main()
