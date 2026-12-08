---
title: "Multiverse Computing vydal bezplatný komprimovaný model HyperNova 60B"
description: "Španielsky startup ho zverejnil na Hugging Face."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Rady superpočítača v zariadení NASA"
coverCredit: "Foto: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-správy, AI, open source]
date: 2026-02-25 02:15
---

Španielsky AI startup Multiverse Computing zverejnil zadarmo na Hugging Face novú verziu svojho komprimovaného jazykového modelu HyperNova 60B 2602. TechCrunch o tom informoval 24. februára 2026. Model je komprimovanou verziou otvoreného modelu gpt-oss-120b od OpenAI a má asi polovičnú veľkosť.

## Ako vznikol

Multiverse vytvoril HyperNova pomocou svojej kompresnej technológie CompactifAI, ktorú TechCrunch opisuje ako inšpirovanú kvantovým počítaním. Metóda preusporiada váhy modelu tak, aby potreboval menej pamäte a zachoval si čo najviac schopností. Podľa karty modelu na Hugging Face má HyperNova 60B asi 60 miliárd parametrov, z ktorých je v architektúre mixture-of-experts naraz aktívnych 4,8 miliardy. Pôvodný gpt-oss-120b má 117 miliárd parametrov a 5,1 miliardy aktívnych. Váhy HyperNova zaberajú asi 32 GB oproti 65 GB pri origináli.

Model vyšiel pod licenciou Apache 2.0, ktorá umožňuje aj komerčné použitie. Podobne ako pri gpt-oss sa dá v systémovom prompte nastaviť nízka, stredná alebo vysoká úroveň uvažovania.

## Ako blízko je k originálu

Podľa Multiverse sú jeho modely menšie, no takmer rovnako silné a presné. Tabuľka testov na Hugging Face ukazuje, koľko sa stratí. HyperNova dosahuje v teste volania nástrojov BFCL v4 62 bodov oproti 64 pri gpt-oss-120b, v LiveCodeBench 64 oproti 66, v MMLU-Pro 74 oproti 78 a v AIME25 76 oproti 80. V GPQA Diamond majú oba modely 69. Najväčšie rozdiely sú v testoch Tau2-bench Telecom (61 oproti 68) a Terminal Bench (16 oproti 22).

Na oplátku je model rýchlejší. V teste Multiverse na jednom GPU Nvidia H200 so 128 súbežnými požiadavkami vytvoril HyperNova asi 5 359 tokenov za sekundu oproti 3 821 pri gpt-oss-120b. TechCrunch spomenul nižšiu spotrebu pamäte a latenciu a lepšie volanie nástrojov a agentové programovanie. Multiverse tvrdí aj to, že HyperNova prekonáva Mistral Large 3, čo TechCrunch neoveroval.

## Firma

Multiverse so sídlom v San Sebastiáne sa prezentuje ako firma schopná dodávať suverénne riešenia v celom AI stacku. V roku 2025 ohlásil kolo série B vo výške 215 miliónov dolárov. Podľa Bloombergu firma získava asi 500 miliónov eur pri ocenení vyše 1,5 miliardy eur. Multiverse potvrdil prebiehajúce rozhovory, no k výške, oceneniu ani k správam o ročných opakovaných tržbách 100 miliónov eur sa nevyjadril.

## Prečo je to dôležité

Menšie modely sú lacnejšie na prevádzku a zmestia sa na menej GPU, čo je dôležité pre firmy, ktoré chcú modely prevádzkovať samy. Bezplatný komprimovaný model s voľnou licenciou umožňuje vývojárom tieto úspory priamo vyskúšať.
Písali o tom aj: [Hugging Face](https://huggingface.co/MultiverseComputingCAI/Hypernova-60B-2602)

Zdroj: [TechCrunch](https://techcrunch.com/2026/02/24/spanish-soonicorn-multiverse-computing-releases-free-compressed-ai-model/), 25. februára 2026
