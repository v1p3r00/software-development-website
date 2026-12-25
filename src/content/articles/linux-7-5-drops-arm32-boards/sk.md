---
title: "Linux 7.5 vyraďuje 54-tisíc riadkov starého kódu ARM32 a pridáva základy pre Apple M5"
description: "Z jadra mizne väčšina zostávajúcich súborov pre staré 32-bitové dosky ARM. Pribúdajú čipy Apple, Qualcomm, Rockchip, Ambarella aj RISC-V."
cover: "/images/library/lib-maker-arduino-2/cover.webp"
coverAlt: "Doska Arduino prepojená s nepájivým poľom"
coverCredit: "Foto: Valerio Bozzolan / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Linux_Day_Ivrea_2021_-_talk_FabLab_Arduino_sensore_qualit%C3%A0_aria.jpg"
tags: [it-správy, linux, open-source]
date: 2026-12-25 07:12
image: /articles/linux-7-5-drops-arm32-boards/share-sk.jpg
---

Ďalšia verzia jadra Linux sa lúči s veľkou skupinou starých 32-bitových zariadení ARM. Balík pre čipy ARM a RISC-V začlenený do Linuxu 7.5 odstraňuje približne 54-tisíc riadkov, informuje Phoronix 23. decembra. Jadro zároveň získava základnú podporu čipov Apple M4 Pro, M4 Max a M5 a mnohých ďalších nových procesorov a dosiek.

## Čo mizne

Zmazaná bola väčšina zostávajúcich súborov dosiek ARM32. Tie opisujú hardvér jedného konkrétneho zariadenia priamo v zdrojovom kóde jadra. Pochádzajú z čias pred zavedením Device Tree, teda samostatného dátového súboru, ktorý jadru povie, čo sa v počítači nachádza.

Odchádzajú aj ďalšie dve skupiny, ktoré boli už predtým označené za zastarané:

- platformy ARM bez jednotky správy pamäte (NOMMU)
- čipy s jadrom ARM1136r2

Linux bez jednotky správy pamäte nekončí úplne. Platformy tohto typu m68k ColdFire a SuperH J2 sú podľa portálu Phoronix naďalej udržiavané.

Načasovanie nie je náhodné. [Linux 7.3 sa stal tohtoročným jadrom s dlhodobou podporou](/sk/articles/linux-7-3-lts/), takže majitelia dotknutých zariadení majú verziu, ktorá bude udržiavaná najmenej do októbra 2028. To otvorilo cestu k upratovaniu.

## Čipy Apple naštartujú do konzoly

Podpora M4 Pro, M4 Max a M5 je len prvým krokom. Počítače naštartujú do textovej konzoly s minimom funkcií. Podrobnosti nájdete v našom staršom článku o [podpore Apple v Linuxe 7.5](/sk/articles/linux-7-5-apple-m4-m5-support/).

## Ďalší nový hardvér

Celý balík je približne o 50 % väčší než pri Linuxe 7.4. Medzi novinkami sú:

- Qualcomm Maili s ôsmimi jadrami Oryon-3 a malý jednojadrový Kuno
- Rockchip RK3506 s tromi jadrami Cortex-A7
- Allwinner A733, opisovaný ako najrýchlejší čip tejto firmy
- Ambarella CV75, prvý čip tohto špecialistu na počítačové videnie v hlavnej vetve jadra
- Tenstorrent Atlantis s ôsmimi jadrami Ascalon RISC-V

Podporu dostali aj dva počítače so Snapdragonom X2, ASUS Ascent QN10 a model HP OmniBook Ultra. Ovládač čipu, ktorý riadi napájanie Raspberry Pi, je už súčasťou hlavnej vetvy jadra. Pribudol aj režim reštartu pre systém A/B aktualizácií firmvéru.

## Čo to znamená pre vás

Bežných počítačov a notebookov sa odstránenie netýka, rovnako ani 64-bitových dosiek ARM. Nové 32-bitové čipy ako RK3506 dokonca pribúdajú, takže podpora ARM32 nekončí ako celok.

Hardvér si preverte, ak používate staré zariadenie ARM, napríklad priemyselný riadiaci systém alebo skoršiu vývojovú dosku, a jadro si preň zostavujete sami. Ak závisí od súboru dosky, zistite, či preň existuje opis Device Tree. Ak nie, zostaňte pri vetve Linux 7.3. Obdobie jej podpory vám dá čas naplánovať výmenu.

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-7.5-SoC)
