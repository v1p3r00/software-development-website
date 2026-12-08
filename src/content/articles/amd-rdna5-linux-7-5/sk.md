---
title: "AMD pripravuje ďalšiu podporu RDNA5 pre Linux 7.5"
description: "Posledná dávka funkcií AMDGPU pred oknom zlúčenia sa sústreďuje na GFX13 a displeje."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, jadro, hardvér]
date: 2026-12-05 15:15
---

AMD poslal poslednú plánovanú dávku nových funkcií pre svoje grafické ovládače Radeon pred oknom na zlučovanie Linuxu 7.5 a jednou z hlavných tém je opäť podpora ďalšej generácie GPU, pravdepodobne RDNA5. Michael Larabel z Phoronixu o žiadosti písal 5. decembra 2026.

## Príprava na RDNA5

Žiadosť sa týka AMDGPU, grafického ovládača jadra, aj AMDKFD, časti, ktorá spracúva výpočtové úlohy. Podľa Phoronixu podpora RDNA5 a GFX13 zostáva jednou z hlavných tém AMDGPU v Linuxe 7.5. Veľmi raná podpora grafického bloku GFX13, ktorý je pravdepodobne RDNA5, je už v DRM-Next, strome, ktorý zbiera grafické zmeny pre ďalšie jadro.

Najnovšia dávka pridáva do výpočtového ovládača CWSR trap handler pre GFX13. CWSR znamená compute wave save and restore, mechanizmus, ktorým GPU pozastaví a obnoví výpočtovú prácu. Prináša aj ďalšie úpravy DCN 6, radiča displeja očakávaného v RDNA5, a podporu MES 13, plánovača mikroenginu, ktorý tiež pravdepodobne súvisí s novou generáciou. Výpočtový ovládač dostáva aj podporu GC 13.

AMD zvyčajne pridáva podporu nových GPU do Linuxu mesiace pred tým, než sa hardvér dostane do obchodov, aby distribúcie mali v deň uvedenia funkčné ovládače. Množstvo práce na GFX13 v 7.5 naznačuje, že príprava pokračuje.

## Opravy pre súčasný aj starší hardvér

Nie všetko sa týka budúcich čipov. Kód displeja dostáva optimalizácie gamy, úpravy diagnostiky, priepustnosti a opravy i2c. Ďalšie zmeny zahŕňajú opravy TMZ, GPUVM, GC 12.x a GC 9, opravu UALink, vylepšenia PSR a Replay pre samoobnovovanie panela, opravy OTG pre viac prúdov, aktualizácie SR-IOV pre virtualizáciu, opravy správy napájania a uspávania a opravy kurzora. Prichádzajú aj rôzne opravy pre staršie Macy a odstránenie nepoužívaného kódu.

Na výpočtovej strane zoznam obsahuje opravy profilera, resetu, CRIU, SVM a SDMA.

## Načasovanie

Žiadosť prišla tesne pred Linuxom 7.4-rc6, ktorý mal vyjsť na druhý deň. DRM-Next zvyčajne okolo fázy rc6 aktuálneho cyklu prestáva prijímať nové funkcie, takže ide o poslednú funkčnú dávku AMD pre 7.5. Potom už pribúdajú len opravy.

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Last-AMDGPU), 5. decembra 2026
