#!/usr/bin/env python3
"""Qanunun rəsmi mətnini (e-qanun.az) saxlanmış surətlə və proqramdakı cərimələrlə tutuşdurur.

  python3 law.py            hesabat verir, heç nəyi dəyişmir. Çıxış kodu: 0 dəyişiklik yoxdur, 1 var, 2 yoxlamaq olmadı
  python3 law.py --accept   baxılıb təsdiqlənəndən sonra: indiki mətni yeni surət kimi saxlayır
Şəbəkəsiz yoxlama üçün: --dir QOVLUQ (46960.html, 3423.html, 2860.html və 46960.json ... orada olmalıdır)
"""
import html, json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); SNAP = os.path.join(HERE, 'law.json'); FINES = os.path.join(HERE, '..', 'data', 'fines.json')
LAWS = {46960: 'İnzibati Xətalar Məcəlləsi', 3423: 'Yol hərəkəti haqqında Qanun', 2860: 'Dövlət rüsumu haqqında Qanun'}
FULL = {3423}                       # bütün maddələri izlənir
EXTRA = {46960: {'150'}}            # cərimələrdən əlavə: ödəmə qaydası
ONLY = {2860: re.compile('sürücülük|nəqliyyat vasitə|avtomobil|avtonəqliyyat|qeydiyyat nişan', re.I)}   # yalnız sürücüyə aid rüsumlar
ARG = sys.argv[1:]; DIR = ARG[ARG.index('--dir') + 1] if '--dir' in ARG else None

class Fail(Exception): pass
def get(url, name):
    if DIR: return open(os.path.join(DIR, name), 'rb').read()
    r = subprocess.run(['curl', '-sS', '-f', '-L', '-m', '80', '--retry', '3', '--retry-delay', '4', url], capture_output=True)
    if r.returncode: raise Fail(f'{url}: {r.stderr.decode()[:200].strip()}')
    return r.stdout

LOOK = str.maketrans('аеосрхуіјкмтвАЕОСРХУІКМТВ', 'aeocpxyijkmtbAEOCPXYIKMTB')   # rəsmi mətndə bəzən kiril hərfləri qalır
def plain(raw):
    s = raw.decode('cp1254', 'replace')
    s = re.sub(r'(?is)<(style|script|head)\b.*?</\1>', '', s); s = re.sub(r'\s+', ' ', s)
    s = re.sub(r'(?i)</(p|div|tr|h\d|li)>|<br[^>]*>', '\n', s); s = html.unescape(re.sub(r'<[^>]+>', '', s))
    s = re.sub(r'\[\s*\d+\s*\]', '', s.replace('\xa0', ' ').replace('\xad', '')).translate(LOOK)
    return [l for l in (re.sub(r'\s+', ' ', l).strip() for l in s.split('\n')) if l]

NUM = re.compile(r'^(\d+(?:-\d+)?(?:\.\d+(?:-\d+)?)+)\.\s*(.*)$'); ART = re.compile(r'^(?:Maddə|Madde)\s+(\d+(?:-\d+)?)\s*\.\s*(.*)$', re.I)
END = re.compile(r'^(İSTİFADƏ (OLUNMUŞ|EDİLMİŞ) MƏNBƏ|QANUNA EDİLMİŞ|MƏCƏLLƏYƏ EDİLMİŞ|[İI]STİFADƏ OLUNMUŞ)', re.I)
def articles(lines):
    """{'327.1': mətn, ...}. Sondakı dəyişikliklər tarixçəsi götürülmür."""
    out, key, art = {}, None, None
    for l in lines:
        if END.match(l): break
        a, n = ART.match(l), NUM.match(l)
        if a: art = key = a.group(1); out.setdefault(key, []).append(a.group(2)); continue
        if n and (art is None or n.group(1).split('.')[0] == art): key = n.group(1); out.setdefault(key, []).append(n.group(2)); continue
        if re.match(r'^(\S+ )?(FƏSİL|BÖLMƏ|F Ə S İ L)\b', l): key = None; continue
        if key: out[key].append(l)
    return {k: '\n'.join(x for x in v if x) for k, v in out.items()}

def fold(s): return re.sub(r'[^\w%]+', '', s.translate(LOOK).replace('İ', 'i').replace('I', 'i').replace('ı', 'i').lower())
def own_text(code, n):
    """Bəndin özü, üst başlığı və alt bəndləri. 342.1.1–342.1.3 kimi siyahıda cəza axırıncı bəndin altında yazılır."""
    up = n.rsplit('.', 1)[0] if n.count('.') > 1 else n
    return fold('\n'.join(v for k, v in code.items() if k == up or k.startswith(up + '.') or up.startswith(k + '.')))
def head(k): return k.split('.')[0]
def fetch():
    fines = json.load(open(FINES, encoding='utf8')); need = {head(f['n']) for f in fines} | EXTRA[46960]; now, info = {}, {}
    for i, name in LAWS.items():
        m = json.loads(get(f'https://api.e-qanun.az/framework/{i}', f'{i}.json'))['data']; r = m['requisite']
        info[i] = r['statusName']
        a = articles(plain(get(f'https://frameworks.e-qanun.az/{str(i)[:-3]}/f_{i}.html', f'{i}.html')))
        now[str(i)] = {k: v for k, v in a.items() if (i in FULL) or (i in ONLY and ONLY[i].search(v)) or (i == 46960 and head(k) in need)}
        if len(now[str(i)]) < {46960: 250, 3423: 60, 2860: 5}[i]: raise Fail(f'{name}: cəmi {len(now[str(i)])} bənd oxundu, sayt görünüşünü dəyişib')
    return fines, now, info

def main():
    try: fines, now, info = fetch()
    except (Fail, KeyError, ValueError, OSError) as e: print('YOXLAMAQ OLMADI:', e); return 2
    if '--accept' in ARG:
        json.dump(now, open(SNAP, 'w', encoding='utf8'), ensure_ascii=False, indent=0, sort_keys=True); print('Saxlandı:', {LAWS[int(k)]: len(v) for k, v in now.items()}); return 0
    old = json.load(open(SNAP, encoding='utf8')); diff = 0
    for i, name in LAWS.items():
        if info[i] != 'Qüvvədədir': diff += 1; print(f'!! {name}: statusu "{info[i]}"')
        a, b = old[str(i)], now[str(i)]
        for k in sorted(set(a) | set(b), key=lambda k: [int(x) for x in re.findall(r'\d+', k)]):
            if fold(a.get(k, '')) == fold(b.get(k, '')) and (k in a) == (k in b): continue
            diff += 1; print(f'\n== {name}, {k} ' + ('(YENİ)' if k not in a else '(ÇIXARILIB)' if k not in b else '(DƏYİŞİB)'))
            print('   əvvəl:', a.get(k, '–')); print('   indi: ', b.get(k, '–')); print(f'   https://e-qanun.az/framework/{i}')
    code = now['46960']; whole = fold('\n'.join(code.values()))
    for f in fines:
        own = own_text(code, f['n']) or whole
        for w, t in (('pozuntu', f['d']), ('cəza', f['p'])):
            if fold(t) not in own: diff += 1; print(f'\n!! Proqramdakı {f["n"]} rəsmi mətnlə uyğun gəlmir ({w}): {t[:200]}')
    print(f'\nYoxlanıldı: {sum(map(len, now.values()))} bənd, {len(fines)} cərimə. Fərq: {diff}'); return 1 if diff else 0
sys.exit(main())
