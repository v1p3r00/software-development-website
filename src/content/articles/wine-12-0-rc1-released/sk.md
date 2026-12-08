---
title: "Wine 12.0-rc1 začína zmrazenie funkcií"
description: "Stabilné Wine 12.0 sa čaká v januári. Wine-Staging 12.0-RC1 priniesol opravu ovládača DualSense."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, hry, open source]
date: 2026-12-05 06:45
---

Vyšiel Wine 12.0-rc1, prvý kandidát na tohtoročnú stabilnú verziu vrstvy kompatibility, ktorá spúšťa programy pre Windows na Linuxe a macOS. Vydanie oznámené 4. decembra 2026 končí dvojtýždennú vývojovú sériu a spúšťa každoročné zmrazenie kódu Wine. Phoronix o ňom písal v ten istý deň.

## Čo znamená zmrazenie

Wine sa každý rok drží rovnakého rytmu. Nové funkcie prichádzajú vo vývojových verziách každé dva týždne až do začiatku decembra. Potom prvý kandidát kód zmrazí a až do vydania stabilnej verzie, zvyčajne v januári, sa prijímajú len opravy chýb. Projekt očakáva Wine 12.0 v januári 2027.

## Posledné funkcie pred zmrazením

Podľa zhrnutia FOSSWire sa tesne pred zmrazením dostalo dnu niekoľko zmien. GdiPlus, grafická knižnica Windows, ktorú používa veľa starších desktopových aplikácií, sa zrýchlila. Wine teraz podporuje upozornenia na preťaženie TCP/IP a na macOS dokáže vykresľovať naprieč procesmi cez OpenGL.

Kandidát uvádza aj 15 chýb opravených za posledné dva týždne v hrách a aplikáciách. Najstaršia je z roku 2008 a týka sa hudby v pozadí, ktorá nehrala v strategickej hre Anno 1503.

## Rok vývoja Wine

Celý cyklus Wine 12.0 prináša oveľa lepšiu podporu Waylandu, čo je dôležité, keďže linuxové desktopy opúšťajú X11. Podpora macOS na čipoch ARM64 od Apple je už v hlavnom kóde. Podpora Direct3D 12 sa zlepšuje vďaka najnovšiemu kódu VKD3D a port pre ARM64 získava emuláciu AVX. Ďalšími zmenami sú lepší výkon OpenGL pod WoW64, teda v režime, ktorý spúšťa 32-bitové programy pre Windows na 64-bitových systémoch, lepšie zaobchádzanie s CEF, teda Chromium Embedded Framework, ktorý používa veľa spúšťačov, a hardvérové dekódovanie videa cez VA-API.

## Prečo na tom záleží aj mimo Wine

Wine je základom Protonu od Valve, ktorý spúšťa hry pre Windows na Steam Decku a ďalších linuxových systémoch, aj CrossOveru na macOS. Práca vo Wine 12, najmä na Waylande a Direct3D 12, by sa mala dostať do ďalšej veľkej verzie Protonu. Kto chce pomôcť, môže kandidáta otestovať so svojimi programami a pred stabilným vydaním nahlásiť regresie.

Písali o tom aj [FOSSWire](https://fosswire.org/news/wine-120-rc1-begins-code-freeze-with-gdiplus-speedups-and-tc).

Zdroj: [Phoronix](https://www.phoronix.com/news/Wine-12.0-rc1-Released), 4. decembra 2026
