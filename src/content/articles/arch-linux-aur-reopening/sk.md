---
title: "Arch Linux neuvádza termín obnovenia AUR, repozitár sa vráti, keď bude pripravený"
description: "Používateľský repozitár zatvorili po tohtoročných vlnách malvéru. Pripravuje sa dôveryhodné vydávanie, tlačidlo na nahlásenie a prísnejšie pravidlá."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, security]
date: 2026-12-24 07:11
image: /articles/arch-linux-aur-reopening/share-sk.jpg
---

Tím Arch Linux nestanovil dátum, kedy znova otvorí Arch User Repository. V mesačnej správe za november uvádza, že sa tak stane, keď bude všetko pripravené. O správe písal 22. decembra Phoronix.

AUR je zbierka návodov na zostavenie balíkov, ktoré vytvárajú používatelia. Ľudia s Arch Linuxom tam hľadajú programy, ktoré chýbajú v oficiálnych repozitároch. Prispieť mohol ktokoľvek, vďaka čomu bol užitočný a zároveň ľahko zneužiteľný.

## Prečo ho zatvorili

Útočníci tento rok napadli množstvo balíkov v AUR a vo viacerých vlnách cez ne šírili malvér. V balíkoch od používateľov sa objavil aj spam a vulgarizmy. Tím zastavil preberanie balíkov a uzavrel aj prístup.

Prebranie znamená, že sa používateľ ujme balíka, ktorý už nemá správcu. Komunita mu v tom čase môže dôverovať, preto je lákavým cieľom.

Podľa správy tím upravuje proces tak, aby zadržal záplavu malvéru, ktorá v tomto roku prichádzala vo vlnách. Žiada o trpezlivosť a odkazuje na systém na sledovanie chýb, kde vidno postup prác.

## Čo sa pripravuje

Phoronix vymenúva viacero zmien, na ktorých sa pracuje:

- ochrana pred falošnými e-mailovými adresami v commitoch
- dôveryhodné vydávanie (trusted publishing)
- automatické označovanie zastaraných balíkov
- zákaz preberania mimoriadne dôležitých balíkov
- tlačidlo na nahlásenie škodlivého balíka

Nie je známe, ktoré z nich musia byť hotové pred opätovným otvorením.

## Čo ešte správa obsahuje

Hlavnou témou mesiaca bola bezpečnosť. Tím opravil viacero naliehavých zraniteľností vrátane tej s názvom java4shell a opravy vydal čo najskôr. Arch prešiel aj na OpenSSL 4.0. Túto knižnicu používa množstvo programov na šifrované spojenia.

Allan McRae, dlhoročná opora vývoja systému Arch a správcu balíkov Pacman, už nie je súčasťou projektu. Správa za túto prácu ďakuje.

Na účet v GitLabe projektu sa dlho čakalo. Tím pracuje aj na tomto procese.

## Čo to znamená pre vás

Uzavretie sa týka AUR, oficiálne repozitáre Arch Linuxu dostávajú aktualizácie ďalej. Ak používate Arch alebo systém na ňom založený, teraz sa oplatí urobiť toto:

- Príkazom `pacman -Qm` si vypíšte balíky, ktoré nepochádzajú z oficiálnych repozitárov.
- Odstráňte tie, ktoré už nepotrebujete. Kým je AUR zatvorený, aktualizácie z neho nedostanú.
- Pre ostatné hľadajte verziu v oficiálnych repozitároch, vo formáte Flatpak alebo priamo u autorov.
- Pozor na neoficiálne kópie AUR. Môžu obsahovať rovnaké škodlivé balíky.

Keď sa AUR vráti, pred každou inštaláciou si prečítajte súbor na zostavenie balíka. Nové kontroly riziko znížia, obsah však bude naďalej pochádzať od používateľov.

Zdroje: [Phoronix](https://www.phoronix.com/news/Arch-Linux-AUR-When-Ready), [mesačná správa Arch Linux](https://monthly-reports.archlinux.page/2026/11/)
