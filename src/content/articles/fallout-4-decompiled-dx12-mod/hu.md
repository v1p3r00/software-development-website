---
title: "DirectX 12-es megjelenítőt, sugárkövetést és DLSS-t kapott a visszafejtett Fallout 4"
description: "A theSchizz92 nevű modder a frissen visszafejtett Fallout 4-re épít sugárkövetést. Az egyik összehasonlításban 69-ről 125 FPS-re nő a képkockaszám."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Gamer PC világító alkatrészekkel, üveg oldallap mögött"
coverCredit: "Fotó: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-hírek, modding, gaming]
date: 2026-12-28 07:17
image: /articles/fallout-4-decompiled-dx12-mod/share-hu.jpg
---

Rajongói készítésű, DirectX 12-n futó megjelenítőt kapott a Fallout 4, sugárkövetéssel, NVIDIA DLSS-sel és HDR10-es képpel. A projekt neve Fallout 4 RT, készítője egy theSchizz92 néven ismert modder. A Wccftech december 27-én írt róla, néhány nappal azután, hogy a Bethesda 2015-ös játékának visszafejtett kódja megjelent a GitHubon.

## Miért számít a visszafejtés

Visszafejtéskor a kész programból újra olvasható forráskódot állítanak elő. A modderek eddig kívülről kapcsolták a módosításaikat a játékhoz. A helyreállított kóddal magát a futtatható fájlt is újra tudják építeni, így a motor olyan részeihez is hozzáférnek, amelyeket egy szokásos mod nem ér el.

theSchizz92 egy olyan modult készített, amely a játék DirectX 11-es rajzolási parancsait DirectX 12-n hajtja végre. Ettől több tárgyat tud kirajzolni a motor, mielőtt a processzor lenne a szűk keresztmetszet.

## Mit tud az új megjelenítő

A projekt oldala szerint ezek vannak benne:

- sugárkövetett árnyékok a naptól és a lámpáktól
- egyszer visszaverődő közvetett fény, amelytől a megvilágított felületek a környezetüket is derítik
- sugárkövetett napsugárnyalábok
- tükröződés a fémeken, alapból kikapcsolva
- DLSS Super Resolution, Ray Reconstruction és NVIDIA Reflex
- HDR10-es kimenet, valamint javítások a 60 FPS feletti futáshoz

A beállítások a játék saját képernyőmenüjében jelennek meg. Ha a videókártya nem tud valamit, a program elvileg egyszerűbb módra vált, DirectX 12 nélkül pedig az eredeti megjelenítőt használja.

## Óvatosan a sebességadatokkal

Egy összehasonlító képen az eredeti játék 69, a módosított 125 FPS-sel fut. A Wccftech ezt úgy írja le, hogy ugyanazokban a jelenetekben nagyjából megduplázódik a képkockaszám. A két felvétel azonban nem azonos feltételekkel készült. Az eredeti natív 4K-ban futott, a mod viszont Quality módú DLSS-sel, amely 1440p-ben számol, és onnan nagyítja fel a képet. Képkockagenerálást nem használtak.

A tesztgépben GeForce RTX 5090 és Ryzen 7 9800X3D dolgozott. A projekt oldala nyíltan leírja, hogy csak ezen az egy gépen próbálták ki, és a más hardverekre szánt tartalék módokat ilyen hardveren még nem futtatták.

## Ez még nem egykattintásos mod

Letölthető, kész változat nincs. A tárhely csak forráskódot tartalmaz, játékfájlt nem. Aki ki akarja próbálni, annak saját, legális játékpéldány kell az 1.10.163-as futtatható fájllal, 64 bites Windows 10 vagy 11, DXR 1.1-et támogató videókártya és Visual Studio 2022. A DLSS-hez és a Reflexhez NVIDIA RTX kártya is szükséges.

A modult és a futtatható fájlt magadnak kell lefordítanod. Az oldal arra is figyelmeztet, hogy az első indítás akadozik, amíg elkészülnek az árnyalók. A Pip-Boyt, a VATS-et és a távcsöves célzást embernek kell ellenőriznie, mert az automatikus tesztek ezekre nem terjednek ki.

A készítő a teljesítményt és a távoli tárgyak minőségét szeretné javítani. A projektnek nincs köze a Bethesdához vagy az anyacég ZeniMaxhoz.

## Egy másik sugárkövetős projekt is figyel

Egy Kim2091 nevű modder régebb óta dolgozik egy másik sugárkövetős Fallout 4 modon, amely az NVIDIA RTX Remixre épül. A Wccftech szerint most mérlegeli, átálljon-e az új módszerre. Jelenleg valószínűbb, hogy marad az RTX Remixnél, de a visszafejtett kód annak is segíthet, főleg a teljesítményben.

## Mit jelent ez neked

Ha csak játszani szeretnél, várj. Nincs még játékosoknak szánt kész csomag, és hiányoznak a középkategóriás kártyákon végzett tesztek is. Az 1.10.163-as verzió ráadásul régebbi a jelenlegi Steam-kiadásnál. Mielőtt bármihez hozzányúlsz, nézd meg, melyik verzió kell a többi mododhoz, és ments másolatot az eredeti `Fallout4.exe` fájlról meg a mentéseidről.

Források: [Wccftech](https://wccftech.com/fallout-4-decompiled-dx12-dlss-ray-tracing-hdr10/), [Fallout 4 RT a GitHubon](https://github.com/theSchizz92/Fallout4-RT)
