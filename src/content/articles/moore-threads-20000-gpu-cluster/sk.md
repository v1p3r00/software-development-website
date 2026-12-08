---
title: "Moore Threads dodal 20-tisíc GPU do jediného čínskeho AI klastra, ide o jeho najväčšiu zákazku"
description: "Čínsky výrobca grafických čipov tvrdí, že všetkých 20-tisíc akcelerátorov MTT S5000 je osadených a zapnutých. Zákazník, cena ani miesto nie sú známe."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-správy, hardware, ai, čína]
date: 2026-12-08 07:27
---

Čínsky výrobca grafických čipov Moore Threads dodal 20-tisíc grafických procesorov MTT S5000 pre jediný výpočtový klaster umelej inteligencie. Firma to uviedla cez víkend v oznámení pre šanghajskú burzu, o ktorom ako prvý informoval Bloomberg 6. decembra. Podľa Moore Threads ide o jej doteraz najväčšiu dodávku pre jeden klaster a všetky karty sú nainštalované a zapnuté.

Klaster má podľa oznámenia, ako ho opísali weby VLSI Korea a Startup Fortune, slúžiť najmä na trénovanie veľkých jazykových modelov, zvládne však aj inferenciu.

## Čo oznámenie hovorí a čo nie

Oznámenie s číslom 2026-047 bolo zverejnené na trhu STAR, kde sa Moore Threads obchoduje pod kódom 688795. Potvrdzuje dodávku a uvedenie do prevádzky, neuvádza však meno zákazníka, miesto ani hodnotu zákazky.

Koncový zákazník podľa Startup Fortune nakupoval cez výrobcov zariadení a distribútorov, nie priamo od Moore Threads, a 20-tisíc kariet zahŕňa súhrn objednávok zadaných cez tieto kanály. Moore Threads dodal GPU, výstavbu klastra viedol zákazník.

Firma označila inštaláciu a zapnutie za priebežný míľnik projektu a upozornila, že nie je isté, či prídu ďalšie objednávky. Z oznámenia nevyplýva ani to, či už na klastri bežalo nejaké trénovanie.

## Hardvér

MTT S5000 stavia na štvrtej generácii architektúry MUSA od Moore Threads. Podľa Digital Citizen ponúka jeden akcelerátor výkon 1 000 TFLOPS vo formáte FP8 a 80 GB pamäte s priepustnosťou 1,6 TB/s, karty prepája firemná technológia MTLink. Celý klaster tak má približne 1,6 PB pamäte GPU.

Podľa VLSI Korea sa S5000 vyrába ako modul OAM vo verzii so vzduchovým aj kvapalinovým chladením a predáva sa v osemkartovej platforme. Pri ôsmich kartách na server by 20-tisíc GPU zaplnilo zhruba 2 500 serverov. Moore Threads tvrdí, že jeho softvér natívne podporuje PyTorch, Megatron-LM, vLLM a SGLang, čo môže uľahčiť presun úloh z hardvéru Nvidia.

Na produktovej stránke firma uvádza, že pri trénovaní modelu Llama 3 70B dosahuje využitie výkonu nad 60 percent a pri škálovaní z 1 000 na 10 000 kariet efektivitu 95 percent. Tieto čísla nikto nezávisle neoveril a Moore Threads nezverejnil ani výsledky tréningových testov, upozornili VLSI Korea aj Startup Fortune.

## Kontext: Čína stavia veľké domáce klastre

Americké exportné obmedzenia bránia čínskym odberateľom kupovať najvýkonnejšie GPU od Nvidie, a tak sa súťaž čínskych návrhárov čipov presunula k tomu, kto dokáže prevádzkovať väčší klaster. Moore Threads už predtým postavil klastre s približne desiatimi tisíckami kariet v Pekingu, Chang-čou a Wu-si, nový projekt tak zhruba zdvojnásobuje jeho najväčšie samostatné nasadenie. V júli 2024 firma ešte propagovala klastre KUAE s najviac 10-tisíc GPU a podľa dostupných správ s JD Cloud pripravuje klaster so 100-tisíc GPU.

Spoločnosť rýchlo rastie. Podľa Startup Fortune mala v prvom polroku 2026 tržby 1,736 miliardy jüanov, teda viac než za celý rok 2025. VLSI Korea s odvolaním na South China Morning Post napísal, že akcie Moore Threads 7. decembra dopoludnia stúpli až o 9,3 percenta.

## Reakcie a výhrady

Odborné médiá vnímajú jedinú objednávku opatrne. Startup Fortune pripomenul, že silnou stránkou Nvidie sú NVLink, sieťové technológie a softvérový ekosystém CUDA, pričom veľké domáce klastre často strácajú efektivitu pre úzke miesta v prepojení a nevyzreté ovládače. Podľa webu je jeden nemenovaný zákazník bez ceny a bez meraní slabým základom pre závery o americkej exportnej politike.

## Čo to znamená pre vašu firmu

Pre firmy mimo Číny klaster nemení, aký hardvér si môžu kúpiť. Ukazuje však, že čínsky dodávateľ dokáže dodať akcelerátory v rozsahu, ktorý donedávna zvládala iba Nvidia, a že rámce ako PyTorch či vLLM sa čoraz viac prenášajú aj na iné čipy. Väčšia konkurencia môže časom tlačiť na ceny AI akcelerátorov, chýba však nezávislý dôkaz o reálnom tréningovom výkone.

## Čo bude ďalej

VLSI Korea odporúča sledovať tri veci: štvrťročné výsledky, v ktorých by sa mali objaviť tržby z tejto dodávky, zverejnenie mena zákazníka alebo ďalšej objednávky a výsledky trénovania či nezávislé testy, ktoré by potvrdili výkonnostné tvrdenia firmy.

Zdroj: [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-06/china-s-moore-threads-delivers-20-000-gpus-for-ai-cluster), [Startup Fortune](https://startupfortune.com/moore-threads-says-it-delivered-20000-gpus-for-one-chinese-ai-cluster/), [VLSI Korea](https://www.vlsi.kr/en/moore-threads-s5000-20000-flash-en/), [Digital Citizen](https://www.digitalcitizen.life/chinas-moore-threads-deploys-20000-mtt-s5000-gpus-in-its-largest-ai-computing-cluster-to-date/)
