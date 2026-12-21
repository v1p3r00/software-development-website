---
title: "Modely OpenAI napísali inferenčný kód pre čipy Etched, ktoré nepoznali, jeden kernel dosiahol 97 % stropu"
description: "Na základe dokumentácie mimo tréningových dát modely OpenAI za približne 28 až 30 hodín vytvorili a vyladili kernely pre hardvér Etched."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-správy, ai, čipy]
date: 2026-12-21 07:34
image: /articles/openai-models-write-chip-inference-code/share-sk.jpg
---

OpenAI uvádza, že jej AI modely napísali a optimalizovali inferenčný softvér pre čipy startupu Etched, a to na základe technickej dokumentácie, ktorá nebola súčasťou ich tréningových dát. Vo svojom príspevku z 18. decembra firma píše, že jeden kernel pre jazykový model Kimi K3 dosiahol po 28 hodinách práce modelov 97 percent odhadovaného výkonnostného stropu. O výsledkoch 20. decembra informoval aj portál The Decoder.

## Čo modely urobili

Etched vyvíja účelový čip Sohu, ktorý na rozdiel od univerzálnych GPU Nvidia spúšťa iba modely s architektúrou transformer, napríklad GPT alebo Kimi K3, vysvetľuje The Decoder. Keďže hardvér je nový, kódu preň existuje málo a modely sa nemohli spoliehať na to, čo sa naučili počas tréningu.

Podľa OpenAI modely dostali dokumentáciu k programovaciemu modelu a architektúre Etched. Na jej základe napísali numericky presný kernel Gated MLA pre Kimi K3 a za 28 hodín ho optimalizovali na 97 percent hranice roofline. Roofline je limit daný výpočtovým výkonom a priepustnosťou pamäte čipu, číslo teda ukazuje, ako blízko sa kód dostal k maximu hardvéru. Kosínusová podobnosť výstupu s referenciou bola nad 0,999.

OpenAI zverejnila aj ďalšie tri výsledky:

- Kimi K3 2.8T prefill: modely začali od kódu, ktorý už spoločne vyladili expertní inžinieri a AI agenti, a za 30 hodín zvýšili priepustnosť prefillu na čip o 14,21 percenta, opäť s kosínusovou podobnosťou nad 0,999.
- DeepSeek-V3.1 671B dekódovanie: zrýchlenie o 27 percent pri jednej súbežnej požiadavke, o 49 percent pri 16 a o 116 percent pri 256, s KL divergenciou najviac 0,015.
- Kimi KDA dekódovanie: zlepšenie o 21,25 percenta pri súbežnosti 8 oproti základnej verzii optimalizovanej inžiniermi.

OpenAI v príspevku neuvádza, ktoré konkrétne modely použila, ani presný typ čipu Etched. „Naše modely dokážu vyvíjať softvér pre novo podporované modely oveľa rýchlejšie, než to zvládnu samotní inžinieri,“ píše firma.

## Debata o sebazdokonaľovaní

The Decoder opisuje prácu ako príklad spätnej väzby, pred ktorou varuje Anthropic: AI systémy zrýchľujú vývoj samotnej AI. Rýchlejšia a lacnejšia inferencia znamená viac výstupu z rovnakého hardvéru a softvér, ktorý sa rýchlo prispôsobí novým čipom, znižuje náklady na odklon od Nvidie.

Portál pripomína, že Anthropic obmedzuje, na čo môžu externí používatelia jeho modely pri takýchto úlohách použiť. Debata zosilnela tento týždeň, keď Anthropic oznámil, že jeho ďalší model Opus odmietne pomáhať s výskumom predtrénovania LLM. Príspevok OpenAI má opačný tón a rýchle písanie kernelov prezentuje ako silnú stránku produktu. Nadväzuje na staršiu prácu OpenAI na optimalizácii pre hardvér AMD, o ktorej The Decoder písal v novembri.

## Čo bude ďalej

Výsledky pochádzajú od OpenAI a Etched a nezávisle overené zatiaľ neboli. Príspevok neuvádza, kedy by zákazníci mohli dostať nástroje na podobnú prácu. Skutočný prínos bude závisieť od výkonu hardvéru Etched v reálnej prevádzke so zákazníckymi úlohami.

## Čo to znamená pre vašu firmu

Softvérová podpora je jedným z hlavných dôvodov, prečo firmy zostávajú pri Nvidii. Ak AI modely dokážu za pár dní preniesť a vyladiť inferenčný kód pre nové čipy, prechod na alternatívy ako Etched, AMD či vlastné akcelerátory bude jednoduchší. Firmám, ktoré si AI kapacitu prenajímajú, to môže časom priniesť väčší výber a nižšie ceny inferencie. S plánovaním podľa týchto čísel je však rozumné počkať na nezávislé merania.

Zdroj: [OpenAI](https://openai.com/index/faster-inference-with-etched/), [The Decoder](https://the-decoder.com/openai-shows-the-ai-self-optimization-potential-anthropic-warned-about/)
