---
title: "Megjelent a GNU Linux-libre 7.4, a csapat a zárt firmware-ek visszafejtésére hív"
description: "A zárt részektől megtisztított kernel órákkal a Linux 7.4 után jött ki, és Free the Firmware néven wiki is indult a visszafejtések összehangolására."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, linux, open-source, reverse-engineering]
date: 2026-12-22 07:12
image: /articles/linux-libre-7-4-free-the-firmware/share-hu.jpg
---

December 20-án, órákkal a hagyományos Linux 7.4 után kiadta a 7.4-gnu verziót a GNU Linux-libre projekt. A csapat ezzel együtt új kezdeményezést is bejelentett Free the Firmware néven. Azokat szeretné összefogni, akik vissza tudják fejteni a sok eszköz működéséhez szükséges zárt firmware-eket.

## Mit távolít el a Linux-libre

A Linux-libre a Linux kernel olyan változata, amely azoknak készül, akik kizárólag szabad szoftvert akarnak futtatni. A csapat kiveszi belőle a zárt mikrokódot és firmware-t, a forráskódban megbúvó egyéb bináris adatokat, és azt a lehetőséget is, hogy a kernel nem szabad modulokat töltsön be.

A Phoronix szerint ezúttal három meghajtó tisztítására már nincs szükség, mert maguk a meghajtók is kikerültek a Linux 7.4-ből. Ezek a Moxa Intellio soros meghajtója, az SD-kártyákat USB-n csatlakoztató VUB300 adapteré és a Realtek RTL8723BS Wi-Fi-meghajtója.

Új feladat is akadt. A firmware-fájlokra mutató hivatkozásokat az új Realtek RTL8723B és a Qualcomm Bluetooth meghajtókból is ki kellett venni. Az egyik új meghajtóban számtömböknek álcázott futtatható kód volt. Sok meglévő meghajtónál is frissültek a tisztítási szabályok, például az AMDGPU-nál, az Adreno GPU-nál, az Intel és a Realtek Wi-Fi-nél, valamint az Intel és a MediaTek Bluetooth-nál.

## Wiki a firmware-ek felszabadításához

A bejelentés szerint a freethefirmware.org „vadonatúj wiki, amely a közösség visszafejtő és firmware-felszabadító munkáját hangolja össze”. Első lépésként összegyűjtik, mely firmware-ekkel érdemes foglalkozni, és a csapat elismeri, hogy a lista „biztosan hiányos”.

A szerzők szerint nem elég, ha egy bináris fájlhoz megengedő licenc tartozik. „A licenc nem mond el mindent, forráskód nélkül a program nem szabad”, olvasható a bejelentésben.

A közelmúlt eredményei közül a vt6656 Wi-Fi-chip felszabadított firmware-ét hozzák példának. Az erről szóló üzenet 2026 novemberében kelt.

## Ki segíthet

A projekt háromféle önkéntest keres:

- aki firmware-t tud javasolni a listára
- aki ért a disassembler vagy a decompiler használatához
- aki ismeri a hardvert, és segít elnevezni és dokumentálni a részeit

Az érdeklődőket arra kérik, hogy nézzék át a wikin lévő listát. Kérdezni a linux-libre levelezőlistán vagy a Libera Chat hálózat #gnu-linux-libre csatornáján lehet. Pénzügyi támogatásról és határidőkről nincs szó a bejelentésben.

## Mit jelent ez neked

A Linux-libre használatának gyakorlati ára van. A Phoronix is megjegyzi, hogy egyes hardverek zárt firmware nélkül egyszerűen nem működnek, a Wi-Fi és a grafika tipikus példa erre. Ha kipróbálnád, előbb nézd meg, hogy az eszközeid támogatottak-e.

Az új wiki ezen a körön kívül is hasznos lehet. A dokumentált, nyílt firmware a gyártói támogatás vége után is javítható és ellenőrizhető, ami azoknak is számít, akik hagyományos disztribúciót futtatnak régebbi gépen.

Forrás: [Phoronix](https://www.phoronix.com/news/GNU-Linux-Libre-7.4-gnu), [GNU Linux-libre](https://lists.gnu.org/archive/html/info-gnu/2026-12/msg00006.html)
