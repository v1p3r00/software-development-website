---
title: "Mandiant vydal AuraInspector na audit prístupov v Salesforce"
description: "Open source nástroj hľadá zlé nastavenia v aplikáciách Experience Cloud."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Súprava nástrojov na otváranie zámkov"
coverCredit: "Foto: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-správy, bezpečnosť, open source, nástroje]
date: 2026-01-13 15:45
---

Google a jeho jednotka Mandiant pre analýzu hrozieb vydali AuraInspector, bezplatný open source nástroj na hľadanie únikov údajov v aplikáciách Salesforce Experience Cloud. Help Net Security o vydaní informoval 13. januára 2026.

## Prečo framework Aura

Salesforce Experience Cloud umožňuje firmám stavať portály a weby pre zákazníkov, partnerov a verejnosť nad ich dátami v Salesforce. Mnohé takéto stránky používajú framework Aura, ktorého komponenty načítavajú záznamy zo Salesforce a zobrazujú ich používateľom. V niektorých nasadeniach k nim patria aj externí alebo neprihlásení návštevníci.

Systém oprávnení v Salesforce sťažuje overiť vo veľkom, ku ktorým záznamom má každý typ používateľa skutočne prístup. Malá chyba v konfigurácii môže umožniť cudziemu človeku získať oveľa viac údajov, než sa predpokladalo. Konzultanti Mandiant uvádzajú, že koncový bod Aura patrí k najčastejšie napádaným koncovým bodom v aplikáciách Salesforce Experience Cloud.

## Čo nástroj robí

AuraInspector je nástroj pre príkazový riadok, ktorý preveruje cesty prístupu k údajom v aplikáciách Experience Cloud. Nástroj:

- posiela dopyty na koncové body Aura a v odpovediach hľadá známky nadmerného sprístupnenia údajov
- kontroluje komponenty so zoznamami záznamov, oprávnenia objektov a nastavenia samoregistrácie, ktoré ovplyvňujú, aké údaje používatelia dostanú
- testuje vzory dopytov ako triedenie a stránkovanie, ktorými sa dá pri vhodných oprávneniach získať väčší objem údajov
- tieto kontroly automatizuje a výsledky pripraví na posúdenie

Cieľom je dať správcom Salesforce a bezpečnostným tímom možnosť nájsť odkryté údaje skôr ako útočníci, bez ručnej kontroly každého komponentu.

## Kde ho získať

AuraInspector je zadarmo na GitHube na adrese github.com/google/aura-inspector. Je určený na testovanie vlastných prostredí Salesforce.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/01/13/aurainspector-open-source-tool-salesforce-aura/), 13. januára 2026
