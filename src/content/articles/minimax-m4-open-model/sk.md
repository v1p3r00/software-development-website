---
title: "MiniMax vydal M4, otvorený model s 2,74 bilióna parametrov"
description: "Multimodálny model má 66 miliárd aktívnych parametrov a kontext s miliónom tokenov."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rady serverov v univerzitnom dátovom centre"
coverCredit: "Foto: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [ai-news, ai-models]
date: 2026-12-17 02:00
---

Šanghajská firma MiniMax 3. decembra predstavila M4, veľmi veľký multimodálny model s 2,74 bilióna parametrov, z ktorých je pre každý token aktívnych 66 miliárd. Zvláda kontext jedného milióna tokenov. MiniMax označuje M4 za model s otvorenými váhami, no pri spustení bol dostupný len cez platené API a programátorské predplatné. Firma uvádza, že váhy čoskoro vydá, ale neuviedla dátum ani licenciu.

## Stavaný pre čínske čipy

M4 je model so zmesou expertov, oveľa väčší než predchodcovia M3 a M3.1-Flash, ktoré mali spolu 428 miliárd parametrov. Podľa VentureBeatu používa nový návrh riedkej pozornosti MiniMax Sparse Attention 2, ktorý štvornásobne zmenšuje pamäťovú vyrovnávaciu pamäť a staršie časti dlhého rozhovoru vie presunúť na SSD. MiniMax uvádza, že to prináša osemkrát rýchlejšie dekódovanie než jeho prvý návrh riedkej pozornosti.

Model je vyladený pre akcelerátor Huawei Ascend 950DT, na ktorom MiniMax hlási 1 589 tokenov za sekundu na čip, a pre systémy Alibaba T-Head Zhenwu M890. Keďže americké exportné obmedzenia sťažujú prístup k najlepším čipom Nvidie, čínske laboratóriá čoraz viac navrhujú modely pre domáci hardvér.

## Výsledky testov

Podľa MiniMax dosahuje M4 v 78-stranovej technickej správe najlepšie skóre spomedzi modelov s otvorenými váhami v 27 z 30 hodnotení. Oproti špičkovým uzavretým modelom je v niektorých oblastiach blízko a v iných zaostáva. V teste ovládania počítača OSWorld dosiahol 80,0 oproti 81,8 pri Claude Opus 5.5. V programátorskom teste SWE-Marathon dosiahol 44,0 oproti 72,5 pri Opus 5.5 a 58,3 pri Gemini 4 Neon. V teste Frontier Finance získal 64,1 a predbehol Opus 5.5 s 57,2. Ide o údaje MiniMax, nezávisle overené nie sú.

## Cena

API stojí 0,80 dolára za milión vstupných tokenov a 3,10 dolára za milión výstupných tokenov. Podľa výpočtu VentureBeatu je výstup Claude Opus 5.5 6,5-krát drahší a GPT-6.2 Sol 3,2-krát drahší. Predplatné začína na 220 dolároch ročne a funguje s Claude Code, Codex CLI, Cursorom a OpenCode.

## Obmedzenia

MiniMax uvádza, že jeho desktopoví agenti môžu byť pri rutinných úlohách pomalší než ľudia. Kým nebudú zverejnené váhy a licencia, vývojári nemôžu M4 spúšťať na vlastnom hardvéri. Predchádzajúca licencia M3 vyžadovala samostatnú komerčnú licenciu pre firmy s ročnými príjmami nad 20 miliónov dolárov.

Zdroj: [GitHub](https://github.com/MiniMax-AI/MiniMax-M4), 3. decembra 2026
