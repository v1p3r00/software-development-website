---
title: "Zdrojový kód kompilátora Borland C++ 2.0 zrekonštruovali"
description: "Projekt borland-reborn tvrdí, že zo zdrojov vzniknú bajtovo zhodné nástroje. Pomohol nástroj Exhume postavený na Claude Code."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, reverzné inžinierstvo, vývoj]
date: 2026-11-13 17:15
---

Projekt autora s prezývkou Abedegno obnovil z pôvodných binárnych súborov zdrojový kód Borland C++ 2.0, sady prekladačov z roku 1991, a podľa projektu je výsledok presný na bajt. O projekte informoval Hackaday 13. novembra 2026 v článku s podpisom Maya Posch.

## Stratený komerčný prekladač

Borland C++ nasledoval po Turbo C++ a začiatkom 90. rokov patril k najobľúbenejším vývojovým prostrediam pre C a C++ v DOS-e. Verzia 2.0 vyšla v roku 1991. Keďže išlo o komerčný produkt, Borland zdrojový kód nikdy nezverejnil. Kto chcel skúmať, ako funguje, opravovať chyby alebo ho portovať, mal k dispozícii len skompilované programy.

## Ako ho obnovili

Projekt s názvom borland-reborn je na GitHube. Podľa Hackaday zdrojový kód vznikol z pôvodných binárnych súborov pomocou nástroja Exhume od toho istého autora, ktorý článok opisuje ako založený na Claude Code. To znamená, že AI agent na programovanie od Anthropicu pomáha premeniť strojový kód späť na čitateľný zdrojový kód. Repozitár obsahuje dokument HOW-IT-WORKS.md, ktorý postup vysvetľuje. Hackaday nejde do technických detailov, napríklad koľko sa dekompilovalo automaticky a koľko sa kontrolovalo ručne.

## Presný na bajt, ako sa uvádza

Hlavným tvrdením je, že rekonštrukcia je presná na bajt. V praxi to znamená, že programy preložené obnovenou sadou nástrojov sú bajt po bajte totožné s tými z pôvodnej. To je oveľa silnejší výsledok ako zdrojový kód, ktorý sa len rovnako správa, pretože ukazuje, že rekonštrukcia reprodukuje presný výstup pôvodného prekladača. Článok neuvádza, či to niekto overil nezávisle.

## Otvorené otázky

Hackaday sa právnej stránke nevenuje. Produkty Borlandu za tie roky prešli cez viacerých vlastníkov a zdrojový kód zrekonštruovaný z binárnych súborov chránených autorským právom otvára otázky, ako ho možno zdieľať a používať.

## Prečo na tom záleží

Staré vývojové nástroje sú súčasťou histórie softvéru a mnoho klasických programov pre DOS vzniklo práve s nimi. Obnovený čitateľný zdrojový kód umožňuje skúmať, ako prekladač z roku 1991 pracoval s C++, a udržať sadu nástrojov funkčnú aj na moderných systémoch. Ukazuje aj to, ako sa spätná analýza s pomocou AI začína používať pri uchovávaní softvéru, s výstupom presným na bajt ako kontrolou správnosti.

Písali o tom aj [borland-reborn na GitHube](https://github.com/abedegno/borland-reborn).

Zdroj: [Hackaday](https://hackaday.com/2026/11/13/borland-c-2-0-compiler-source-reconstructed/), 13. novembra 2026
