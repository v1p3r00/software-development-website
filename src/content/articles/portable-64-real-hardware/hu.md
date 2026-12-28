---
title: "Igazi Commodore 64-es alaplap kerül a Portable 64 laptop új változatába"
description: "Az első Portable 64-ben még emulátor futott egy Raspberry Pi-n. Kevin Noki most felújított C64-es alaplappal és billentyűzettel építi újra."
cover: "/images/library/lib-retro-computer-2/cover.webp"
coverAlt: "ZX Spectrum otthoni számítógép kiegészítőkkel"
coverCredit: "Fotó: Marcin Wichary from San Francisco, U.S.A. / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZX_Spectrum_and_peripherals_(2190356060).jpg"
tags: [it-hírek, maker, retro]
date: 2026-12-28 07:00
image: /articles/portable-64-real-hardware/share-hu.jpg
---

Kevin Noki, a laptopszerű Commodore 64, vagyis a Portable 64 készítője eredeti hardverrel építi újra a gépét. A projektről a Hackaday írt 2026. december 26-án. Az első változat csak szoftveresen utánozta a C64-et, a másodikba viszont felújított C64-es alaplap és eredeti billentyűzet kerül.

https://www.youtube.com/watch?v=aD8qVpBIjtw

## Ilyen volt az első változat

Az eredeti Portable 64 nagyjából egy éve jelent meg. Azt mutatta meg, milyen lehetett volna egy hordozható Commodore a nyolcvanas években. Az alakját a Macintosh Portable ihlette, a stílusa viszont a jól ismert, kenyértartónak becézett C64-re hasonlít.

Belül modern számítógép volt. Egy Raspberry Pi 5 futtatta a VICE nevű, elterjedt C64-emulátort. A ház több darabban, 3D nyomtatóval készült, a részeket ragasztás és fémcsapok tartották össze. A billentyűzet is egyedi volt, saját áramköri lappal, nyomtatott billentyűsapkákkal és egy Raspberry Pi Picóval, amely a leütéseket kezelte.

Ennek ára volt. Az eredeti C64-es kiegészítőket nem lehetett egyszerűen rádugni, a cserélhető játékmodulok (cartridge) támogatása pedig kimaradt. Az elkészült gép ma a kölni számítógép-múzeumban, a Computer Museum Cologne kiállításán látható.

## Mi változik most

Az újjáépítés a másik végéről indul. Már megvan a felújított C64-es alaplap és a billentyűzet, a hordozható házat ezek köré kell megtervezni. Az eredeti billentyűzet az első építés egyik legaprólékosabb munkáját is megspórolja, hiszen egyetlen gombot sem kell nulláról legyártani.

Eredeti alaplappal a játékok és programok azokon a chipeken futnak, amelyekre írták őket. Az emulátor ezeknek a chipeknek a viselkedését szoftverből állítja elő.

## Az áramellátás a nehéz rész

A Raspberry Pi jól megy akkumulátorról, mert egyetlen alacsony feszültséget kér. A C64-et hálózati tápegységhez tervezték, és többféle feszültségre van szüksége. A Hackaday szerint az a fő kihívás, hogy mindezt egy hordozható powerbankból állítsák elő, és munka közben füst is keletkezett.

A régi számítógépek hordozhatóvá alakításánál ez gyakori akadály. Minden feszültséget külön kell előállítani és stabilan tartani, egy hiba pedig olyan chipeket tehet tönkre, amelyeket már nem gyártanak.

## Mi következik

A projekt még tart. Noki utalt rá, hogy az eredmény olyan terv lesz, amelyet mások is megépíthetnek. A cikkben nincs befejezési dátum, alkatrészlista vagy ár, ezért korai lenne bármit megrendelni hozzá.

## Mit jelent ez neked

Ha főleg C64-es játékokkal játszanál útközben, az első változat útja továbbra is egyszerűbb. Egy Raspberry Pi és a VICE mellé nem kell régi alkatrész, és egy átlagos USB-s áramforrás is elég hozzá.

Ha van egy eredeti C64-ed a fiókban, az áramellátás miatt érdemes követned a projektet. A régi alaplappal addig is bánj óvatosan. Mielőtt bármilyen tápegységet rákötsz, mérd meg a kimenetét multiméterrel, és házi készítésű akkus áramkört ne egy működő alaplapon próbálj ki először.

Források: [Hackaday](https://hackaday.com/2026/12/26/portable-64-is-getting-real-hardware/), [Hackaday, az első változat, 2025](https://hackaday.com/2025/12/15/building-a-commodore-64-laptop/)
