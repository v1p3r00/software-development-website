---
title: "Európsky OpenEuroLLM vydal Prelude 9B, svoj prvý otvorený model"
description: "Textový základný model trénovali na približne 10 biliónoch tokenov v 35 jazykoch."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Rady superpočítača v zariadení NASA"
coverCredit: "Foto: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [ai-news, ai-models]
date: 2026-12-17 18:00
---

Projekt OpenEuroLLM financovaný z EÚ, ktorý vyvíja otvorené európske jazykové modely, vydal svoj prvý oficiálny model Prelude 9B. Je to len textový základný model s asi 9 miliardami parametrov, trénovaný na približne 10 biliónoch tokenov v 35 jazykoch a vydaný pod licenciou Apache 2.0.

## Ako vznikol

Prelude 9B trénovali na superpočítači Leonardo v talianskom CINECA s 1 024 GPU. Jeho stavba úzko nasleduje model Qwen 3 od Alibaby: hustý model len s dekodérom a 36 vrstvami. Tím natrénoval vlastný tokenizér pre európske jazyky so slovníkom 256 000 tokenov a ponúka aj variant so 128 000 tokenmi. Trénovanie prebiehalo s kontextom 4 000 tokenov, ktorý neskôr rozšírili na 256 000.

Trénovacie dáta pochádzajú z verejných zbierok vrátane DCLM, Nemotron-CC, FinePDFs, HPLT 3.0, Starcoder, MegaMath a FineMath. Asi 80 percent tvorí angličtina, matematika a kód, 20 percent ostatné jazyky. Znalosti modelu siahajú do konca roka 2025.

## Úplne otvorený

Licencia sa netýka len váh. OpenEuroLLM vydal základný model, kontrolné body pred záverečnou fázou trénovania a po nej, priebežné kontrolné body, konfiguráciu a kód trénovania, záznamy z trénovania a výsledky hodnotenia. Dáta z prvej fázy sú už dostupné, dáta zo záverečnej fázy sa ešte balia a majú prísť čoskoro. Model funguje s bežnými nástrojmi, ako sú Hugging Face transformers, vLLM a SGLang.

## Aký je dobrý

Oznámenie neuvádza hlavné skóre. Píše, že viacjazyčné výsledky v testoch ako Belebele, Global MMLU a xHellaSwag patria sústavne medzi najsilnejšie z hodnotených otvorených modelov a v angličtine je model zhruba konkurencieschopný s inými úplne otvorenými modelmi podobnej veľkosti. Podrobné hodnotenia vznikli pre nemčinu, nórčinu a fínčinu.

## Obmedzenia

Prelude 9B je základný model, nie chatovací asistent. Nemá bezpečnostné doladenie, neodmieta škodlivé požiadavky, nevie viesť rozhovor ani používať nástroje. Najlepšie funguje v jazykoch s veľkým množstvom trénovacích dát. Tím ho označuje za výskumný základ na doladenie a v najbližších týždňoch sľubuje verziu, ktorá bude plniť pokyny.

OpenEuroLLM spolufinancuje program EÚ Digitálna Európa. Projekt sa zameriava na úradné jazyky EÚ vrátane maďarčiny a slovenčiny.

Zdroj: [OpenEuroLLM](https://openeurollm.eu/blog/prelude-announcement), 3. decembra 2026
