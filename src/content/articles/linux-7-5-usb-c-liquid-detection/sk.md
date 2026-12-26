---
title: "Linux 7.5 dostáva jednotný spôsob, ako ohlásiť tekutinu v porte USB-C"
description: "Časť jadra pre napájanie už vie oznámiť, že zariadenie zistilo vlhkosť. Zatiaľ to využíva jediný nabíjací čip Texas Instruments, ďalšie sa môžu pridať."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, hardware]
date: 2026-12-26 07:14
image: /articles/linux-7-5-usb-c-liquid-detection/share-sk.jpg
---

Jadro Linuxu dostáva spoločný spôsob, ako oznámiť, že zariadenie našlo tekutinu v porte USB-C alebo v jeho okolí. Kód sa dostal do verzie 7.5 spolu s úpravami pre napájanie, informoval 24. decembra Phoronix.

Zatiaľ ho používa iba jeden ovládač. Rozhranie je však všeobecné, takže podporu môžu neskôr doplniť aj ovládače iných nabíjacích čipov.

## Čo sa mení v jadre

Linux opisuje batérie a nabíjačky spoločnou sadou vlastností. Programy z nej zistia napríklad to, že batéria je príliš teplá, napätie príliš vysoké alebo prúd nad limitom. Do tohto zoznamu teraz pribudol stav „zistená tekutina“.

Druhou novinkou je riadiaci súbor pre zariadenia, ktoré majú detekciu tekutín zabudovanú:

`/sys/class/power_supply/[supply_name]/liquid_detection_control`

Detekcia sa ním zapína a vypína a dá sa z neho prečítať jej aktuálny stav. Výhodou spoločného rozhrania je, že pracovné prostredie alebo monitorovací program nepotrebuje osobitný kód pre každého výrobcu.

## Čip, ktorý zmenu vyvolal

Podnetom bol čip BQ25630 od Texas Instruments. Riadi nabíjanie batérie a rozdeľovanie energie v zariadení. Rozpoznáva pripojenie USB Type-C a dokáže zistiť aj tekutinu alebo vlhkosť v okolí portu.

Základný ovládač pre Linux vznikol skôr v samostatnej sérii úprav, pod ktorou je podpísané meno Waqar Hameed. Úvod k sérii uvádza, že pokročilé funkcie vrátane detekcie tekutín prídu osobitne, po potrebných zmenách v rámci jadra. Tento krok sa teraz uskutočnil.

## Čo to zatiaľ nevie

Jadro informáciu iba odovzdá ďalej. Či sa na obrazovke objaví upozornenie, závisí od pracovného prostredia alebo iného softvéru. Zdroje nespomínajú žiadny program, ktorý by to už robil.

Do existujúcich počítačov tým nepribudne ani snímač. Ak nabíjací obvod vášho notebooku nevie zistiť vlhkosť, nové jadro na tom nič nezmení. V zdrojoch chýba aj zoznam zariadení, ktoré čip BQ25630 obsahujú.

Linux 7.5 je ešte vo vývoji. Po vydaní ho distribúcie prevezmú podľa vlastného plánu.

## Čo to znamená pre vašu firmu

Správa je dôležitá najmä vtedy, ak vyrábate alebo kupujete zariadenia s Linuxom, ktoré sa nabíjajú cez USB-C, napríklad ručné terminály, kamery, techniku do terénu alebo priemyselné tablety. Spoločná vlastnosť uľahčí zaznamenávanie vlhkosti v porte aj odoslanie varovania obsluhe. Ak vyberáte nabíjací čip do nového výrobku, pýtajte sa, či vie zistiť tekutinu a či jeho ovládač pre Linux podporuje nové rozhranie.

Pri bežnom používaní platí stará rada. Ak port USB-C navlhne, odpojte kábel, nechajte port úplne vyschnúť a až potom znovu nabíjajte. Na softvérové upozornenie sa nespoliehajte, väčšina počítačov ho zatiaľ nezobrazí.

Zdroje: [Phoronix](https://www.phoronix.com/news/Linux-Power-Liquid-Detection), [Úpravy ovládača BQ25630 na Patchew](https://patchew.org/linux/cover.1782683551.git.waqar.hameed@axis.com/)
