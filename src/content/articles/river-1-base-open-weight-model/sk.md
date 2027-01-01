---
title: "River AI uvoľnil River-1-Base, otvorený model s 2,66 bilióna parametrov"
description: "Podľa firmy ho za približne 60 dní postavil štvorčlenný tím. Model možno používať aj komerčne, ide však o surový základ a nie o hotový chatbot."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-správy, ai, open-source]
date: 2027-01-01 07:32
image: /articles/river-1-base-open-weight-model/share-sk.jpg
---

Spoločnosť River AI vydala 31. decembra 2026 jazykový model River-1-Base. Má 2,66 bilióna parametrov, teda nastaviteľných hodnôt, v ktorých je uložené to, čo sa model naučil. Jeho váhy si môže ktokoľvek stiahnuť z Hugging Face. Podľa firmy ho postavil štvorčlenný tím približne za 60 dní.

Všetky údaje o výkone pochádzajú zo správy samotnej River AI. Nezávislé testy sme zatiaľ nenašli.

## Veľký model, z ktorého naraz pracuje len malá časť

River-1-Base je takzvaná zmes expertov (mixture of experts). Model sa skladá z mnohých špecializovaných častí a na každý kúsok textu použije iba niekoľko z nich. Z 2,66 bilióna parametrov je na jeden token aktívnych 52,8 miliardy, teda asi každý päťdesiaty. Výpočet odpovede je tak oveľa lacnejší, než by naznačovala celková veľkosť.

Naraz spracuje až milión tokenov, do čoho sa zmestí niekoľko hrubých kníh alebo veľký softvérový projekt.

## Čo si trénovanie vyžiadalo

River AI uvádza tieto čísla:

- 2 304 grafických procesorov NVIDIA GB300
- 15,42 bilióna tokenov trénovacieho textu
- približne 1,38 milióna hodín výpočtov na GPU
- odhadované náklady 6 až 7,5 milióna dolárov podľa hodinovej sadzby

Odhad sa týka výpočtového času. Celkové náklady na vývoj neukazuje, lebo mzdy, predchádzajúce pokusy a dáta sú samostatné položky.

Správa opisuje aj praktické problémy. Kontroly tímu zachytili počas 544 577 trénovacích krokov dve hardvérové chyby, pri ktorých sa preklopil jediný bit.

## Výsledky a slabé miesta

River AI porovnáva svoj model s DeepSeek-V4-Pro-Base, ktorý sa trénoval na 33 biliónoch tokenov, teda na viac ako dvojnásobku. Podľa firmy:

- v programátorskom teste zo sady SWE-bench Verified dosiahol River 59,91 % a DeepSeek 44,40 %
- v teste MATH to bolo 82,18 % oproti 71,24 %
- v náročných vedeckých otázkach GPQA Diamond 57,07 % oproti 51,52 %

Autori si pripravili aj vlastný neverejný test z kódu a vedeckých článkov zverejnených v decembri 2026, aby materiál nemohol žiadny model vidieť vopred. River mal vo väčšine častí najnižšiu chybu. V niektorých bol lepší Kimi K3.1 Pro, napríklad pri malých programovacích jazykoch.

Správa pomenúva aj nedostatky. River-1-Base zaostáva za DeepSeek vo vedomostných testoch SimpleQA a TriviaQA a horšie si vybavuje viacjazyčný obsah z webu. Asi štvrtina jednotiek v prvých dvadsiatich vrstvách zostáva neaktívna.

## Čo dovoľuje licencia

River Open Model License povoľuje komerčné použitie, výskum, ďalšie trénovanie aj šírenie. Má jednu viditeľnú podmienku: odvodené modely musia mať v názve slovo „River“. Otvorené váhy znamenajú, že je dostupný hotový model. Neznamená to automaticky, že sú verejné aj trénovacie dáta.

## Čo bude nasledovať

Ide o základný model. Vie pokračovať v texte, ale nebol trénovaný na plnenie pokynov ani na rozhovor. Tento ďalší krok ponúka River AI cez svoje API, kde si zákazníci môžu model prispôsobiť v cloude firmy alebo na vlastnom klastri.

## Čo to znamená pre vašu firmu

- **Nie je to hotový asistent.** Ak potrebujete chatbot alebo pomoc s e-mailmi, vyberte si model trénovaný na pokyny.
- **Rátajte s hardvérom.** Taký veľký model nespustíte na kancelárskom počítači ani na serveri s jednou grafickou kartou. Pre väčšinu malých firiem je reálnou cestou prenajatá služba.
- **Overte si pravidlo o názve.** Ak na modeli postavíte produkt, povinné slovo „River“ ovplyvní vašu značku. Licenciu si prečítajte ešte pred začiatkom.
- **Vyskúšajte slovenčinu.** Samotní autori priznávajú slabšiu viacjazyčnú pamäť, preto model pred rozhodnutím otestujte na vlastných textoch.

Zdroj: [River AI](https://river.ai/river-1-base)
