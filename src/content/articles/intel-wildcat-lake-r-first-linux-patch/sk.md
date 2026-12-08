---
title: "Objavil sa prvý linuxový patch pre Intel Wildcat Lake R"
description: "Podľa fám príde v roku 2027 refresh Wildcat Lake na procese Intel 18A-P."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Kremíkový wafer s dúhovými odleskami"
coverCredit: "Foto: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-správy, hardvér, čipy, linux]
date: 2026-12-06 22:15
---

Objavila sa prvá úprava jadra Linux, ktorá spomína procesory Intel "Wildcat Lake R", napísal Phoronix 6. decembra. Úprava pridáva čipy do ovládača IGEN6 EDAC, ktorý na integrovaných pamäťových radičoch Intelu zisťuje a hlási chyby pamäte.

## Malá úprava, veľký náznak

Samotná zmena je drobná. Pridáva jeden identifikátor zariadenia, aby ovládač EDAC nové čipy rozpoznal. Dostala sa do vetvy edac-for-next v repozitári ras.git a očakáva sa v merge window Linuxu 7.5. V súčasných stabilných jadrách sa teda neobjaví.

Zaujímavý je názov. Intel Wildcat Lake R neoznámil. Staršia verzia úpravy ho opisovala ako obnovenú verziu, ktorá zdieľa pamäťový subsystém s existujúcimi čipmi Wildcat Lake. Finálna verzia túto formuláciu vypustila, takže nie je isté, či R znamená obnovenú alebo odolnú verziu. V druhom význame použil Intel písmeno R pri Panther Lake R, verzii Panther Lake pre náročné prostredia, ktorá sa v úpravách Linuxu objavila skôr tento rok.

## Čo je Wildcat Lake

Wildcat Lake je menšia, na náklady optimalizovaná platforma Intelu, predávaná ako Core Series 3 pod Core Ultra Series 3 založenou na Panther Lake. Vyrába sa procesom Intel 18A a používa rovnaké výkonné jadrá Cougar Cove a úsporné jadrá Darkmont ako Panther Lake, no s menším počtom jadier, bez NPU a so slabšou grafikou. Súčasné čipy majú dve výkonné a štyri nízkoodberové úsporné jadrá.

## Špekulácie o obnovenej verzii

Špekulácie o obnovenom Wildcat Lake sa objavujú už rok. V decembri 2025 leaker Jaykihn napísal na X, že Wildcat Lake Refresh bude mať konfigurácie 2+0+4 aj 4+0+4, teda verziu so štyrmi výkonnými jadrami. Neskoršie správy umiestnili obnovenú verziu do roku 2027 na vylepšený proces Intel 18A-P, možno s firemnými funkciami vPro. Nič z toho nie je potvrdené.

Intel zvyčajne pridáva podporu Linuxu pre nové čipy mesiace pred uvedením, takže úprava zodpovedá vydaniu v roku 2027. O úniku písal [Wccftech](https://wccftech.com/intel-wildcat-lake-refresh-cpus-feature-6-8-core-chiplet-design-entry-level-pcs/) a o úprave [FOSS Wire](https://fosswire.org/news/first-linux-kernel-patch-adds-intel-wildcat-lake-r-support-t).

Zdroj: [Phoronix](https://www.phoronix.com/news/Intel-Wildcat-Lake-R-Linux), 6. decembra 2026
