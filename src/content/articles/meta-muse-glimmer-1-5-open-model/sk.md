---
title: "Meta vydala Muse Glimmer 1.5, otvorený 30B model, ktorý sa zmestí na jednu hernú grafiku"
description: "Nový model Mety pod licenciou Apache 2.0 má 31 bodov v indexe Artificial Analysis, predbieha Qwen 4 35B-A3B a beží na 24 GB kartách."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, ai, otvorené modely, meta]
date: 2026-12-20 07:44
image: /articles/meta-muse-glimmer-1-5-open-model/share-sk.jpg
---

Meta Superintelligence Labs 18. decembra 2026 vydali Muse Glimmer 1.5, aktualizovanú verziu svojho modelu s otvorenými váhami, ktorý je určený na beh na jednej spotrebiteľskej grafickej karte. Hustý multimodálny model s 30 miliardami parametrov je dostupný pod licenciou Apache 2.0. Podľa Wccftech dosahuje 31 bodov v indexe Artificial Analysis Intelligence Index v5.1. Tým predbieha model Qwen 4 35B-A3B od Alibaby s 24 bodmi a je najlepšie hodnoteným otvoreným modelom vo svojej veľkostnej triede.

https://x.com/AIatMeta/status/2134035004175028414

## Čo Meta zmenila

Muse Glimmer 1.5 zachováva rovnakú architektúru ako Muse Glimmer 1.0. Ide o hustý model, nie o architektúru mixture-of-experts, a natívne prijíma obrázky aj video. Výskumný blog Mety uvádza, že aktualizácia posilňuje prácu agentov a programovanie, znižuje počet volaní nástrojov a tokenov na uvažovanie a zrýchľuje lokálnu inferenciu. Úroveň uvažovania sa dá nastaviť od low po xhigh a nástroje postavené pre verziu 1.0 zostávajú kompatibilné.

Oproti prvej verzii je skok v agentových a programátorských testoch veľký. Podľa čísel Mety stúpol výsledok v DeepSWE v1.1 zo 4,4 na 74,1, v Terminal-Bench 4.1 z 0,5 na 34,9 a v OSWorld v2.1 z 1,9 na 32,1. Predchodca mal v indexe Artificial Analysis podľa Wccftech 6 bodov. Vlastný blog Mety uvádza pre nový model pri najvyššej úrovni uvažovania hodnotu indexu 34.

## Porovnanie s Qwen 4

Meta zverejnila priame porovnanie s Qwen 4 35B-A3B a tvrdí, že jej model vyhráva v 16 zo 17 uvedených testov. Príklady: Agent's Last Exam 39,7 % proti 28,9 %, DeepSWE v1.1 74,1 % proti 63,0 %, FrontierCode-AA 2.0 26,2 % proti 16,1 %, Terminal-Bench 4.1 34,9 % proti 21,2 %, OSWorld v2.1 32,1 % proti 17,2 % a HLE Diamond 24,7 % proti 11,1 %.

Model je aj úspornejší s tokenmi. Wccftech uvádza približne 66 200 výstupných tokenov na úlohu oproti 205 100 pri Qwen 4, čo je pokles takmer o 68 %, meraný ešte na predchádzajúcej verzii indexu. Artificial Analysis podľa článku hlási, že Muse Glimmer 1.5 v celkovej inteligencii predbieha aj oveľa väčšie modely, napríklad Xiaomi MiMo-V2.6-Pro a Mistral Large 4. Faktické znalosti zostávajú relatívne slabou stránkou a DeepSeek V4.1 Flash a Kimi K3.1 Pro majú stále vyššie celkové skóre.

## Lokálny beh

Meta ponúka váhy v plnej presnosti na Hugging Face a dev.meta.ai spolu s kvantizovanými verziami INT4 a NVFP4 a pomocnými modelmi DFlash-2 na špekulatívne dekódovanie. Kvantizované verzie sa zmestia na 24 GB karty ako RTX 3090, 4090 a 5090 s kontextom 512 000 tokenov, alebo s miliónom tokenov, ak sa obrazový enkodér presunie na procesor. Stratu presnosti pri kvantizácii Meta odhaduje v priemere 16 testov na približne 2,0 % pri INT4 a 1,3 % pri NVFP4.

Pri rýchlosti Meta nameral pri veľkosti dávky 1 asi 258,6 tokenu za sekundu na RTX 5090 s NVFP4 a približne 55,6 tokenu za sekundu na Apple M5 Max. Wccftech uvádza pri verzii INT4 so špekulatívnym dekódovaním okolo 272 tokenov za sekundu. Meta vydala aj otvorený balík muse-inference na lokálnu inferenciu a podporuje llama.cpp, ExecuTorch, vLLM, SGLang a na doladenie TorchTitan.

Podľa Mety bol model hodnotený podľa jej rámca Superintelligence Scaling Framework a splnil podmienky na vydanie.

## Čo to znamená pre vašu firmu

Model s voľnou licenciou, ktorý beží na jednej grafike v pracovnej stanici, umožňuje firmám prevádzkovať programovacích asistentov a agentov na vlastnom hardvéri bez posielania zdrojového kódu či dokumentov do cloudového API. Apache 2.0 povoľuje komerčné použitie aj úpravy. Nižšia spotreba tokenov na úlohu znižuje odozvu aj prevádzkové náklady. Testy sú však len východiskom a model sa oplatí vyskúšať na vlastných úlohách, najmä tam, kde záleží na faktickej presnosti.

Zdroj: [Wccftech](https://wccftech.com/metas-new-muse-glimmer-1-5-dethrones-alibabas-qwen-4-as-the-most-intelligent-open-weight-ai-model-in-its-class-runs-on-a-single-gaming-gpu/), [Meta AI Research](https://research.meta.ai/blog/muse-glimmer-1-5)
