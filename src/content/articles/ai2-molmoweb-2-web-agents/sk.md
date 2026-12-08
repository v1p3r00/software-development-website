---
title: "Ai2 vydal otvorených webových agentov MolmoWeb 2"
description: "Agenti majú od 4 do 27 miliárd parametrov a sú zverejnené aj s váhami a trénovacími dátami."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [ai-news, developer-tools]
date: 2026-12-18 16:00
---

Allen Institute for AI (Ai2) vydal MolmoWeb 2, rodinu otvorených vizuálnych webových agentov, ktorí zvládnu dlhé prehliadacie úlohy s mnohými krokmi. Modely vydané 2. decembra sa pozerajú na snímky webových stránok a rozhodujú, kam kliknúť a čo napísať, podobne ako človek.

## Tri veľkosti, trénované na živých weboch

MolmoWeb 2 je v troch veľkostiach, od kompaktného modelu so 4 miliardami parametrov po model s 27 miliardami parametrov, ktorý je najschopnejší. Všetky sú postavené na Qwen3.5, modeli, ktorý rozumie obrázkom aj textu. Trénovanie má dve fázy riadeného doladenia, po ktorých nasleduje posilňované učenie na skutočných živých weboch. Počas posilňovaného učenia hodnotiaci model rozhoduje, či agent úlohu splnil. Celý pokus o prehliadanie posúdi jedným volaním namiesto kontroly každej snímky, čo udržiava náklady nízko. Podľa Ai2 je vďaka asynchrónnemu nastaveniu každý krok trénovania približne trikrát rýchlejší.

Trénovacie dáta MolmoWebMix 2 obsahujú asi 34 000 záznamov prehliadania. Oproti prvej verzii pridávajú viac webov, ťažšie úlohy, úlohy naprieč viacerými webmi a príklady, keď má agent odmietnuť.

## Výsledky

V teste Online-Mind2Web vzrástla úspešnosť modelu s 27 miliardami parametrov zo 64,8 percenta po doladení na 75,3 percenta po posilňovanom učení. V teste Odysseys stúpol podiel úplne dokončených úloh z 37,8 na 46,0 percenta, viac než 44,5 percenta uvádzaných pre Claude Opus 4.6. Vo WebVoyageri dosiahol 94,2 percenta, blízko k 95,4 percenta pri GLM-5.3-Flash. Malý model so 4 miliardami parametrov dosahuje v Online-Mind2Web 60,3 percenta.

Pridanie približne 4 000 krátkych príkladov odmietnutia zvýšilo mieru odmietnutia škodlivých požiadaviek pri veľkom modeli v teste WebTailBench-Refusals zo 61,9 na 95,5 percenta a táto miera sa udržala aj po posilňovanom učení.

Ai2 zverejnil váhy modelov, trénovacie dáta, technickú správu a na GitHube aj spracovanie dát, kód na trénovanie a nástroje na hodnotenie. Verejná ukážka beží na molmoweb.allen.ai.

Zdroj: [Hugging Face](https://huggingface.co/blog/allenai/molmoweb2), 2. decembra 2026
