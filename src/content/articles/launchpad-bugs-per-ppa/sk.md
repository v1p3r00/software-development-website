---
title: "Na Launchpade sa dajú hlásiť chyby k jednotlivým PPA"
description: "Osobné archívy balíkov dostali vlastné sledovanie chýb."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, vývoj]
date: 2026-10-26 01:45
---

Launchpad, vývojová platforma Canonicalu pre Ubuntu, teraz umožňuje používateľom hlásiť chyby k osobným archívom balíkov (PPA). Doteraz sa chyba v softvéri nainštalovanom z PPA dala nahlásiť len k balíku v oficiálnych repozitároch Ubuntu. Zmenu ohlasuje príspevok İlkera Emre Koča z Canonicalu na [fóre Ubuntu Discourse](https://discourse.ubuntu.com/t/bug-tracking-for-ppas-is-now-available-in-launchpad/90034) a OMG! Ubuntu o nej informoval 25. októbra 2026.

## Čo je PPA

PPA je repozitár softvéru, ktorý vývojár alebo tím prevádzkuje na Launchpade. Používatelia Ubuntu pridávajú PPA, aby získali novšie verzie programov, testovacie zostavy alebo softvér, ktorý v oficiálnom archíve vôbec nie je. PPA sa používajú veľmi často, od grafických ovládačov po desktopové aplikácie, no nie vždy ich spravuje pôvodný projekt. Rôzne PPA môžu ponúkať aj rôzne verzie toho istého programu.

## Ako teraz funguje hlásenie chýb

Vývojári aj používatelia otvoria stránku PPA na Launchpade a zvolia View bugs. Hlásenie sa môže týkať:

- celého PPA
- jedného zdrojového balíka v ňom
- zostavy pre konkrétnu verziu Ubuntu

Oznámenie uvádza príklad. Používateľ si z testovacieho PPA nainštaluje novšiu verziu textového editora a ten spadne. Pred touto zmenou sa dala chyba nahlásiť len k editoru v repozitári Ubuntu, čo nesprávne naznačovalo, že chybná je verzia v repozitári. Teraz chyba smeruje k PPA, z ktorého pochádza chybná zostava.

## Prečo je to dôležité

Zmena posiela chyby tým, ktorí balík naozaj zostavili. Podľa OMG! Ubuntu by to malo znížiť záťaž pri triedení a opravovaní chýb pre vývojárov a balíčkovačov Ubuntu, ktorí predtým museli riešiť hlásenia o verziách, ktoré nikdy nevydali. Správcovia PPA zároveň získavajú riadne miesto na zbieranie hlásení namiesto e-mailu alebo externých systémov.

## Ďalšie zmeny v Launchpade

Článok spomína aj dva ďalšie plány. Funkcia blueprints na plánovanie práce skončí na konci cyklu Ubuntu 27.10, pretože ju používa málo ľudí. Canonical zároveň zvažuje modernú platformu určenú na preklady postavenú nad Launchpadom, ktorá by nahradila súčasné prekladateľské nástroje.

Launchpad je od začiatku projektu v roku 2004 centrálnou vývojovou platformou Ubuntu a zostavujú sa na ňom oficiálne balíky aj tisíce PPA. Dokumentácia k PPA je na [stránke dokumentácie Ubuntu](https://ubuntu.com/docs/launchpad/user/reference/packaging/ppas/ppa/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/launchpad-ppa-dedicated-bug-tracker), 26. októbra 2026
