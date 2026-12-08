---
title: "Ubuntu App Center už spravuje aj balíky Deb"
description: "Používatelia vidia a spravujú balíky z repozitárov Ubuntu, nielen snapy."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-03-26 17:45
---

Ubuntu App Center teraz okrem snapov zobrazuje a spravuje aj nainštalované balíky Deb. OMG! Ubuntu o zmene informoval 26. marca 2026. Funkcia je určená pre Ubuntu 26.04 LTS, ktoré vyjde v apríli, a môže sa dostať aj do starších verzií Ubuntu, pretože App Center sa aktualizuje ako snap.

## Čo sa mení

Doteraz sekcia Správa v App Center ukazovala len nainštalované snapy. Aplikácie nainštalované ako balíky Deb z repozitárov Ubuntu v zozname chýbali. Po aktualizácii sa zobrazujú vedľa snapov pod nadpisom Nainštalované aplikácie.

Nová rozbaľovacia ponuka Typ balíka umožňuje zobraziť len snapy, len Deb alebo oboje, pričom predvolené je oboje. Balíky Deb sa dajú triediť podľa najnovšej alebo najstaršej aktualizácie, veľkosti alebo dátumu inštalácie.

Technicky funkcia využíva PackageKit a AppStream, dve štandardné súčasti Linuxu na prácu s balíkmi a metadátami aplikácií. Zmena je pull request 2046 v repozitári App Center.

## Odstránenie dlhodobého nedostatku

App Center prišiel v Ubuntu 23.10 ako náhrada staršieho Ubuntu Software, odnože GNOME Software. Od začiatku vedel vyhľadávať a inštalovať aplikácie Deb. Ich odstránenie cez grafické rozhranie však znamenalo ísť na stránku každej aplikácie zvlášť, pretože chýbal zoznam nainštalovaných balíkov Deb. Nové zobrazenie to rieši.

## Zmeny aj pri snapoch

Tá istá aktualizácia prináša menšie zmeny pre snapy. Nainštalované snapy dostanú na svojej stránke tlačidlo Otvoriť a v ponuke možnosť Vrátiť, ktorá snap vráti na predchádzajúcu verziu. Samostatný návrh, pull request 2057, by pri odinštalovaní snapu vymazal aj dáta aplikácie, v tom čase však ešte nebol začlenený.

## Priestor na zlepšenie

Joey Sneddon z OMG! Ubuntu funkciu privítal, no kritizoval dizajn App Center. Aplikácia je postavená na Flutteri a Darte namiesto GTK, preto sa vizuálne líši od zvyšku prostredia GNOME a pri prichytení na polovicu obrazovky sa dobre neprispôsobuje. Podpora Flatpaku nie je súčasťou zmeny.

## Prečo je to dôležité

Väčšina používateľov Ubuntu má v systéme kombináciu snapov a balíkov Deb. Možnosť vidieť a odstrániť oboje na jednom mieste robí z predvoleného obchodu úplnejší nástroj a pri jednoduchých úlohách znižuje potrebu terminálu.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ubuntu-app-center-deb-management), 26. marca 2026
