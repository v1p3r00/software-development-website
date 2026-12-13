---
title: "Linus Torvalds navrhuje limit 1 kB pre názvy súborov a adresárov v Linuxe"
description: "Po opravách FUSE pre veľmi dlhé položky adresárov Linus Torvalds navrhol, aby vrstva VFS v jadre Linuxu odmietala názvy dlhšie ako 1 kB."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, jadro, súborové systémy]
date: 2026-12-13 07:41
image: /articles/torvalds-file-name-length-limit/share-sk.jpg
---

Linus Torvalds navrhuje, aby jadro Linuxu vynucovalo pevný limit pre dĺžku jedného názvu súboru alebo adresára. Návrh zaznel v piatok 11. decembra v e-mailovej konferencii jadra, keď Torvalds preberal sadu opráv FUSE pre Linux 7.4. Podľa neho by vrstva virtuálneho súborového systému (VFS) mala odmietnuť každú časť cesty dlhšiu ako 1 kB vrátane ukončovacieho nulového bajtu.

## Čo diskusiu spustilo

Opravy FUSE zlúčené v ten deň riešili výpisy adresárov s veľmi dlhými názvami súborov. FUSE umožňuje, aby súborové systémy bežali v používateľskom priestore. Portál Phoronix, ktorý o výmene informoval, poznamenáva, že takéto dlhé názvy sa v praxi objavia len ťažko.

Torvalds samotné opravy nekritizoval a potvrdil, že ich prevzal. Podľa neho by však jadro také názvy vôbec nemalo prijímať. „Mimochodom, myslím si, že by sme také šialené časti cesty nemali prijímať vôbec“ (Side note: I think we should not accept insane path components like this at all), píše Torvalds. „Začnime vynucovať skutočný limit namiesto toho, aby sme robili takéto veci.“

A dodáva: „Nemá žiadnu výhodu byť hlúpy a prijímať nereálny odpad“ (There is no upside in being silly and accepting garbage that isn't realistic).

## Prečo 1 kB a nie 255 bajtov

Linux už teraz definuje konštantu `NAME_MAX` s hodnotou 255 bajtov v hlavičke `linux/limits.h`. Opisuje maximálnu dĺžku jedného názvu súboru alebo časti cesty. Podľa Phoronixu ju však vrstva VFS zvyčajne nevynucuje, hoci programy v používateľskom priestore kvôli nej dlhšie názvy často odmietajú. Jednotlivé súborové systémy sa tak môžu stretnúť aj s oveľa dlhšími názvami.

Navrhované číslo vychádza z Windows. Ten povoľuje názvy s dĺžkou do 255 znakov v kódovaní UCS-2. Po prevode do UTF-8 môže jeden názov narásť zhruba na 765 bajtov. Limit na úrovni VFS preto musí byť vyšší, aby názvy zo súborových systémov Windows fungovali aj v Linuxe.

„Inak povedané, myslím si, že vo vrstve VFS by sme mali časti cesty obmedziť na túto hodnotu“ (Put another way: I think we at the VFS layer should limit path components to that), píše Torvalds. „A keďže 765 bajtov je zvláštny limit, urobme z toho jednoducho 1 kB aj s ukončovacím nulovým bajtom.“

## Čo bude ďalej

Zatiaľ ide len o návrh v e-mailovej konferencii. Žiadna úprava ešte nebola zlúčená a podľa Phoronixu nie je isté, či bude zmena pripravená na začleňovacie okno Linuxu 7.5, ktoré sa otvorí po vydaní verzie 7.4.

Ak sa zmena dostane do jadra, limit na úrovni VFS by platil pre všetky súborové systémy vrátane FUSE, sieťových súborových systémov a ovládačov cudzích formátov. Kód jadra by sa tak mohol spoliehať na jednu pevnú hornú hranicu a nemusel by dôverovať správaniu každého súborového systému.

## Čo to znamená pre vás

Pre veľkú väčšinu používateľov a vývojárov sa nič nemení. Názvy súborov dlhšie ako 1 kB sú mimoriadne zriedkavé a mnohé nástroje už dnes odmietajú všetko nad 255 bajtov. Tímy, ktoré vyvíjajú súborové systémy cez FUSE, archivačné alebo synchronizačné nástroje a môžu naraziť na nezvyčajné názvy z iných systémov, by mali diskusiu sledovať. Budúce jadro by totiž mohlo vrátiť chybu tam, kde názov doteraz prijalo.

Zdroj: [Phoronix](https://www.phoronix.com/news/Torvalds-File-Length-Limit)
