---
title: "Moonshot uvádza Kimi K3.2 Flash, lacnejší a rýchlejší model s kontextom 1 milión tokenov"
description: "Čínska firma si účtuje 0,30 dolára za milión vstupných tokenov. Model je už v aplikácii Kimi, API a otvorené váhy majú prísť neskôr."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-správy, ai, open-models]
date: 2026-12-24 07:23
image: /articles/kimi-k3-2-flash/share-sk.jpg
---

Čínska spoločnosť Moonshot predstavila Kimi K3.2 Flash, menší jazykový model zameraný na rýchlosť a nízku cenu. V aplikácii Kimi a na webe sa sprístupňuje práve teraz. API a váhy modelu, s ktorými by si ho vývojári mohli spúšťať sami, sľubuje v najbližších týždňoch.

Moonshot ho označuje za svoj prvý pokus o menší model zameraný na rýchlosť a nákladovú efektivitu. Uvedeniu predchádzali správy o obmedzenom teste. TechNode 21. decembra s odvolaním sa na únik zo siete X písal, že model už skúša malá skupina používateľov.

## Čo dokáže

K3.2 Flash pracuje s kontextom do 1 milióna tokenov, čo stačí na veľmi dlhé dokumenty alebo na veľa súborov naraz. Okrem textu spracúva aj obrázky a video.

Firma ho odporúča na prácu, ktorej je veľa alebo pri ktorej treba rýchlu odpoveď:

- spracovanie a triedenie dokumentov
- aplikácie, pri ktorých záleží na čase odozvy
- automatizáciu úloh v prehliadači
- čiastkové úlohy, ktoré mu zadá väčší model K3.1 Pro

Počet parametrov ani licenciu Moonshot v oznámení neuvádza.

## Ceny

API bude stáť 0,30 dolára za milión vstupných a 1,20 dolára za milión výstupných tokenov. Vstup, ktorý je už uložený vo vyrovnávacej pamäti, stojí 0,006 dolára za milión, teda 50-krát menej než nový. Najviac to pomôže aplikáciám, ktoré opakovane posielajú tie isté dlhé pokyny.

## Výsledky testov pochádzajú od firmy

Oznámenie obsahuje graf, ktorý model porovnáva s DeepSeek-V4.1-Flash-1214, MiniMax M4, GPT 6.2 Sol a Claude Opus 5.5. Ide o vlastné merania spoločnosti Moonshot a nezávislý test sme zatiaľ nenašli.

Opatrná je aj samotná firma. Píše, že na náročnejšie úlohy je stále silnejší K3.1 Pro a že model zaostáva aj za ďalšími špičkovými modelmi.

Vymenúva tiež slabiny. Model má sklon vysvetľovať priveľa. Pri najvyššom stupni uvažovania sa môže v úlohe zbytočne zamotať, preto Moonshot na bežné použitie odporúča nastavenie Low alebo High. Pri práci so súbormi môže prezerať aj také, ktoré s úlohou nesúvisia.

## Prispôsobený čínskym čipom

Model je optimalizovaný pre dva čínske akcelerátory, Ascend 950DT od Huawei a Zhenwu M890 od T-Head. TechNode pripomína, že Moonshot už predtým s Huawei prispôsoboval hardvéru Ascend aj model K3.1 Pro.

## Čo bude nasledovať

Chýbajú ešte dve veci, API a váhy. Presný dátum oznámenie neuvádza ani pri jednej z nich. O API na jednom mieste píše, že príde v najbližších týždňoch, na inom iba to, že čoskoro. V aplikácii Kimi môže trvať až 12 hodín, kým sa model dostane ku všetkým. Dostupný je aj v službe Kimi Work a v programátorskom nástroji Kimi Code, kde ho vyberiete príkazom `/model`.

## Čo to znamená pre vašu firmu

Lacný model sa hodí tam, kde spracúvate veľa jednoduchých položiek. Môže ísť o triedenie prichádzajúcich e-mailov, získavanie údajov z faktúr alebo označovanie produktov. Pri uvedenej cene by 10 miliónov vstupných a 1 milión výstupných tokenov stálo 4,20 dolára.

Skôr než s ním začnete rátať, zvážte tri veci:

- Vyskúšajte ho na vlastných dokumentoch vrátane slovenských. Z grafu v oznámení sa nedozviete, ako si s nimi poradí.
- Overte si, kde sa vaše údaje spracúvajú. Pri osobných alebo dôverných údajoch si najprv vyjasnite zmluvu a otázky GDPR. Keď vyjdú otvorené váhy a bude známa licencia, možnosťou môže byť aj prevádzka na vlastnom hardvéri.
- Keďže model môže otvárať aj súbory mimo svojej úlohy, dajte mu prístup iba k priečinku, ktorý potrebuje.

Zdroje: [Moonshot AI](https://www.kimi.ai/blog/kimi-k3-2-flash), [TechNode](https://technode.com/2026/12/21/moonshot-ai-reportedly-begins-testing-kimi-k3-2-flash-with-1-million-token-context-window/)
