---
title: "AWS Greenlight mení pravidlá v bežnej angličtine na pevné limity pre AI agentov"
description: "Písané pravidlá prevádza na formálne overené politiky, ktoré obmedzujú agenta v prostredí Strands Box."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-20 04:00
---

Amazon Web Services predstavil Greenlight, nástroj, ktorý mení pravidlá napísané bežnou angličtinou na formálne overené politiky obmedzujúce, čo môže agent umelej inteligencie robiť počas behu, napísal 1. decembra IEEE Spectrum. Preklad bežného jazyka do presnej logiky sa dlho považoval za veľmi ťažkú úlohu pre počítače. Greenlight na tento krok používa veľké jazykové modely a výsledok potom kontroluje matematickými metódami.

## Ako to funguje

Greenlight funguje s dvoma staršími nástrojmi AWS. Sandbox Strands Box, vydaný v októbri, zachytí každú akciu agenta, ktorá ovplyvňuje vonkajší svet, napríklad volanie API alebo zápis súboru, a schváli ju alebo zablokuje. Predvolene blokuje všetko, takže používatelia musia písaním politík „prerážať diery do škatule“. Greenlight tento krok automatizuje. Politiky sa píšu v jazyku Dogwood, ktorý AWS spustil v auguste a ktorý je založený na temporálnej logike prvého rádu, takže dokáže opísať, ako sa veci menia v čase.

Inžinier AWS Marc Brooker uviedol príklad: osobný agent môže mať údaje o kreditnej karte používateľa, ale nesmie minúť viac než 1 000 dolárov mesačne. Takéto pravidlá sa v starších jazykoch politík vyjadrovali ťažko. Greenlight je doplnok pre programátorských asistentov ako Claude Code, Codex a Kiro. Číta dokumentáciu a záznamy agenta, odvodí jeho úlohu a navrhne politiky. Pravidlá sa prevedú do jazyka Lean na strojovo overiteľné dôkazy a nástroje AWS na automatické uvažovanie kontrolujú, ako sa navzájom ovplyvňujú, aby našli medzery. Schválené politiky sa skompilujú do SQL a každá akcia agenta sa s nimi porovná, čo zvyčajne pridá desiatky milisekúnd na jedno volanie nástroja. Každé rozhodnutie môže mať dôkaz, ktorý ho vysvetľuje, a funkcia prehrávania spúšťa staré relácie agenta s novými pravidlami.

## Obmedzenia

André Platzer z Technologického inštitútu v Karlsruhe upozornil, že chyby v preklade sú možné a že dôkaz len ukazuje, že akcia neporušuje pravidlá tak, ako sú napísané, nie že sú pravidlá správne. Cami Novelli-Killeen z AWS povedala, že Greenlight nie je riešenie „raz a hotovo“. AWS neuviedol, kedy bude všeobecne dostupný ani koľko bude stáť.

Zdroj: [IEEE Spectrum](https://spectrum.ieee.org/aws-greenlight-formal-logic-agents), 1. decembra 2026
