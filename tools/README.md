# Həftəlik qanun yoxlaması

1. `python3 tools/law.py` – rəsmi mətni (e-qanun.az) saxlanmış surətlə və proqramdakı cərimələrlə tutuşdurur. Heç nəyi dəyişmir.
2. Kod 0: fərq yoxdur. Kod 1: fərq var, sahibinə köhnə/yeni mətn və keçidlə sual verilir. Kod 2: sayt açılmadı və ya görünüşü dəyişib, heç nə təxmin edilmir.
3. Yalnız sahibi "hə" deyəndən sonra: `data/fines.json` (və lazımdırsa `texts.json`, `questions.json`, `signs.json`) düzəldilir, `python3 tools/publish.py --change dəyişiklik.json`, sonra `python3 tools/law.py --accept`, `python3 tools/law.py` (0 olmalıdır), commit və push.

Telefonlar `data/index.json` faylına gündə bir dəfə baxır və yalnız dəyişən faylları yükləyir.

# Həftəlik yanacaq qiyməti

Sahibi icazə verib: benzin, dizel və qazın qiyməti hər həftə yoxlanır və soruşmadan yenilənir. Qiymət yalnız iki ayrı saytdan təsdiqlənəndə dəyişir, 35 %-dən böyük sıçrayış sahibindən soruşulur. Necə işlədiyi `tools/fuel.py` faylının başındadır.
