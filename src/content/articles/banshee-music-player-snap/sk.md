---
title: "Hudobný prehrávač Banshee sa vracia ako Snap"
description: "Alan Pope zabalil Banshee 2.6.2, posledné stabilné vydanie z roku 2014."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, open source, zvuk]
date: 2026-09-25 19:45
---

Banshee, hudobný prehrávač, ktorý bol v rokoch 2011 a 2012 predvolenou hudobnou aplikáciou Ubuntu, sa vrátil ako balík Snap. Starú verziu Banshee 2.6.2 zabalil Alan Pope, známy pod prezývkou popey, aby fungovala aj na súčasných vydaniach Ubuntu. OMG! Ubuntu o balíku informoval 25. septembra 2026.

## Čo je tento Snap

Snap spúšťa Banshee 2.6.2, posledné stabilné vydanie z roku 2014. Podľa opisu v Snap Store obsahuje build opravy kompatibility a obnovuje vybrané online služby, no upozorňuje, že nie všetky staré služby môžu fungovať. Nejde o oficiálne pokračovanie projektu. OMG! Ubuntu to označuje skôr za oživenú mŕtvolu než za reinkarnáciu.

## Čo funguje a čo nie

V teste OMG! Ubuntu na Ubuntu 26.04 LTS Banshee rýchlo načítal hudobný priečinok a prehral všetky skúšané formáty. Obaly albumov sa zobrazovali správne, MPRIS a mediálne klávesy fungovali a objavila sa aj pôvodná ikona v systémovej lište.

Niektoré funkcie nefungujú. Prihlásenie do Last.fm zlyhá s chybou Could not launch URL a nefunguje ani prehrávanie videa. Na čítanie hudby z externého disku potrebuje Snap ďalšie povolenie príkazom `sudo snap connect banshee:removable-media`. Banshee je aplikácia pre GTK2, takže jeho rozhranie sa na moderných obrazovkách s neceločíselným škálovaním zobrazuje zle a chyby z roku 2014 v ňom zostali.

## Trocha histórie

Banshee nahradil Rhythmbox ako predvolený hudobný prehrávač Ubuntu v roku 2011. Bol napísaný v Mono, open source implementácii častí Microsoft .NET, ktorú vytvoril Miguel de Icaza. Ubuntu neskôr pre miesto na disku a závislosti na Mono vyradilo Banshee, gBrainy a Tomboy zo základnej inštalácie a vrátilo sa k Rhythmboxu. Debian Banshee odstránil zo svojich archívov v roku 2018, pretože závisel od zastaraných knižníc. V roku 2024 Microsoft odovzdal správu Mono projektu Wine.

## Inštalácia

Banshee sa dá nájsť vyhľadaním v Ubuntu App Center alebo nainštalovať príkazom `sudo snap install banshee`. Závisí od runtime Core22, ktorý sa automaticky nainštaluje tam, kde chýba, napríklad na Ubuntu 26.04 LTS.

## Prečo je to dôležité

Pre väčšinu používateľov je Banshee skôr nostalgiou než každodenným prehrávačom a moderné alternatívy sú lepšie udržiavané. Balík však ukazuje, ako môžu Snap a podobné formáty udržať staré aplikácie pri živote dlho potom, čo ich distribúcie vyradili, keďže si závislosti nesú so sebou.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/banshee-music-player-snap-ubuntu), 25. septembra 2026
