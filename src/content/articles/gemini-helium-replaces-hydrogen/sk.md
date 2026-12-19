---
title: "Google predstavuje Gemini Helium, ktorý za rovnakú cenu nahrádza päť týždňov starý model Hydrogen"
description: "Gemini Helium je určený na veľké objemy práce a subagentov, stojí 1,50/7,50 dolára za milión tokenov a používa o 40 percent menej výstupných tokenov."
cover: "/images/library/lib-co-google-hq/cover.webp"
coverAlt: "Sídlo Googlu v Mountain View v Kalifornii"
coverCredit: "Foto: Asoundd / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Googleplex_HQ_(cropped).jpg"
tags: [it-správy, ai, gemini]
date: 2026-12-19 07:42
image: /articles/gemini-helium-replaces-hydrogen/share-sk.jpg
---

Google 18. decembra 2026 oznámil Gemini Helium, rýchlejší a efektívnejší model určený podľa firmy na „veľkoobjemové úlohy, paralelných subagentov a zložité každodenné úlohy". Nahrádza Gemini 4 Hydrogen, ktorý Google vydal len 12. novembra. S novým modelom Google z názvu vypúšťa aj číslo verzie v rámci jednoduchšieho pomenovania, uvádza 9to5Google.

## Rovnaká cena, viac práce na token

Helium stojí 1,50 dolára za milión vstupných tokenov a 7,50 dolára za milión výstupných tokenov, rovnako ako Hydrogen. Kontextové okno má 1 milión tokenov. Hlavným argumentom Google je efektivita: Helium na predvolenej úrovni uvažovania dosahuje najvyššie skóre inteligencie Hydrogenu a pritom používa o viac ako 40 percent menej výstupných tokenov. Keďže výstupné tokeny sú drahšou časťou účtu, môže to znížiť skutočnú cenu úlohy aj pri nezmenenom cenníku.

Google pridáva aj novú úroveň uvažovania „minimal" pre najrýchlejšie odpovede. Dopĺňa existujúce nastavenia low, medium, high a xhigh, predvolená zostáva úroveň high.

## Výsledky testov

Podľa čísel zverejnených pri uvedení, ktoré pochádzajú prevažne z testov Google alebo jeho partnerov, Helium prekonáva Hydrogen vo všetkých kategóriách:

- Artificial Analysis Intelligence Index v5.1: 55 bodov oproti 50 pri Hydrogene na úrovni xhigh
- Arena Code WebDev: 1 755 oproti 1 699
- HLE-Diamond: 64,7 percenta oproti 58,8 percenta
- Agents' Last Exam: 74,3 percenta oproti 67,3 percenta
- GraphWalks, test dlhého kontextu od 256 tisíc do 1 milióna tokenov: 86,8 percenta oproti 58,5 percenta
- Zapier AutomationBench v1.5: 52 percent oproti 44 percentám

Najväčší skok je v uvažovaní nad dlhým kontextom, čo je dôležité pre agentov, ktorí pracujú s veľkými kódovými bázami alebo súbormi dokumentov.

## Kde je dostupný

V aplikácii Gemini sa Helium celosvetovo sprístupňuje predplatiteľom Google AI Pro a AI Ultra, bezplatní používatelia ho dostanú cez automatický výber modelu. Predplatitelia ho môžu používať aj v režime AI Mode vo vyhľadávaní a v aplikáciách Google Workspace. Vývojári majú prístup cez Gemini API, Google AI Studio v bezplatnej aj platenej úrovni a vývojové prostredie Google Antigravity. Dátum ukončenia Hydrogenu dostupné materiály neuvádzajú.

## Rýchle tempo vydávania

Hydrogen Google predstavil ako nástupcu Gemini 3.8 Flash. Pri jeho novembrovom uvedení VentureBeat písal, že Google ho určil vývojárom, ktorí stavajú softvér na písanie kódu, spracovanie dokumentov alebo riadenie AI agentov pri viackrokových úlohách. Jeho cena bola dvojnásobkom úvodnej ceny Flash. To, že má po zhruba piatich týždňoch nástupcu, ukazuje, ako rýchlo Google vydáva modely v strednej cenovej kategórii, kde s OpenAI a Anthropic súperí o prácu agentov.

## Čo to znamená pre vašu firmu

Pre tímy, ktoré už Hydrogen používajú, vyzerá prechod z hľadiska nákladov ako málo rizikový, keďže cena za token sa nemení a model by mal na odpoveď spotrebovať menej tokenov. Zlepšenia v testoch, hlavne pri dlhom kontexte a automatizácii, sa oplatí overiť na vlastných reálnych úlohách ešte pred nasadením do produkcie, pretože väčšina čísel pochádza od Google a jeho partnerov. Krátky odstup medzi vydaniami pripomína aj to, že názvy modelov by mali byť v kóde konfigurovateľné a pri každej zmene modelu treba spustiť regresné testy, lebo prompty vyladené pre jeden model sa na jeho nástupcovi nemusia správať rovnako.

Zdroj: [9to5Google](https://9to5google.com/2026/12/18/gemini-helium/), [VentureBeat](https://venturebeat.com/technology/google-launches-gemini-4-hydrogen-a-faster-smarter-pricier-flash-successor)
