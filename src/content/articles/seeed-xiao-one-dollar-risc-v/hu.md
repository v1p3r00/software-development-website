---
title: "Egydolláros RISC-V-lapot adott ki a Seeed Studio: itt a XIAO CH32X035"
description: "A körömnyi lapkán USB-C, 18 láb és Arduino-támogatás van, vezeték nélküli kapcsolat nincs. Az első 1000 darab már a rajt előtt elfogyott."
cover: "/images/library/lib-maker-raspberry-2/cover.webp"
coverAlt: "Raspberry Pi panel felülről"
coverCredit: "Fotó: Lucasbosch / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_B%2B_top.jpg"
tags: [it-hírek, maker, risc-v, mikrovezérlő]
date: 2026-12-29 07:03
image: /articles/seeed-xiao-one-dollar-risc-v/share-hu.jpg
---

A Seeed Studio bemutatta a XIAO CH32X035-öt, egy apró mikrovezérlős lapot, amely 1 dollárba kerül. A cég 2026. december 23-án írt róla a blogján. Az első 1000 darab még a hivatalos rajt előtt elkelt. A bolt most előrendelést vesz fel, rendelésenként legfeljebb 20 darabra.

## Mit kapsz egy dollárért

A mikrovezérlő olyan kis számítógép, amely egyetlen programot futtat, például leolvas egy érzékelőt vagy felkapcsol egy lámpát. Ezen a lapon a kínai WCH CH32X035 chipje dolgozik, egyetlen 32 bites RISC-V maggal, legfeljebb 48 MHz-en. A RISC-V nyílt utasításkészlet, ezért a chipgyártóknak nem kell érte olyan licencdíjat fizetniük, mint az Arm processzoraiért.

A fő adatok a Seeed Studio és a Notebookcheck alapján:

- **Méret:** 21 x 17,8 mm
- **Memória:** 20 KB RAM és 62 KB flash tárhely
- **Lábak:** 18, ebből 10 analóg jelet is olvas
- **Kapcsolatok:** UART, I2C, SPI és USB-C
- **A lapon:** zöld LED, RGB LED, reset és boot gomb

Az USB-porton az áram és az adat is átmegy. A chip közvetlenül kezeli az USB-t, így számítógéphez kötve a lap USB-eszközként is viselkedhet.

## Hogyan programozhatod

Az ingyenes Arduino IDE és a PlatformIO is támogatja. A Seeed Studio kezdő útmutatót is készített, a példák között villogó LED, szenzorolvasás és USB-eszköz szerepel.

Leginkább a memóriára kell figyelned. Az alapértelmezett rendszerbetöltő mellett a 62 KB-os flashből 46 KB marad a saját programodra. Ez elég érzékelőkhöz, gombokhoz és egyszerű vezérléshez. Nagy grafikus könyvtár vagy hosszú szöveg nem fér el rajta.

## Nincs wifi és Bluetooth

A lapon nincs vezeték nélküli kapcsolat. Ha a projektednek telefonra vagy otthoni hálózatra kell adatot küldenie, külön rádiómodul vagy másik lap kell. Ilyen feladatra általában egyszerűbb egy ESP32-alapú lapot venni.

A Notebookcheck nagyjából az Arduino MKR Zeróhoz hasonlítja az újdonságot. A blogbejegyzés nem közöl üzemi feszültséget és fogyasztást, ezért érzékelő vagy akkumulátor bekötése előtt nézd meg a dokumentációt és a kapcsolási rajzot.

## Mikor kapható

A Notebookcheck december 27-én elfogyottként látta a lapot, és nem tudta megerősíteni, hogy lenne belőle európai vagy amerikai raktáron. Az új szállítmányokról a Seeed Studio a XIAO hírlevélben ad hírt.

Az ár csak a lapra vonatkozik. A bejegyzés nem említ szállítást, adót vagy vámot. Egyetlen egydolláros lapnál az európai szállítás jóval többe kerülhet magánál a terméknél, ezért érdemes többet venni, vagy egy nagyobb rendeléshez tenni.

Iskolák, közösségi műhelyek és FabLabek ingyenes lapokra is pályázhatnak. A Seeed Studio azt kéri, hogy lehetőleg az intézmény hivatalos címéről írjanak.

## Mit jelent ez neked

Ennyi pénzért nyugodtan benne hagyhatod a lapot egy kész projektben, nem kell szétszedned a következőhöz. Szakkörre és workshopra is jó, mert minden résztvevő hazaviheti a sajátját. Ha viszont most kezded, és ez lenne az első lapod, könnyebb olyanon tanulni, amelyen több a memória, van wifi, és nagyobb közösség áll mögötte.

Források: [Seeed Studio](https://www.seeedstudio.com/blog/2026/12/23/meet-the-seeed-studio-xiao-ch32x035-a-risc-v-development-board-for-just-1/), [Notebookcheck](https://www.notebookcheck.net/Microcontroller-for-just-1-Seeed-Studio-launches-tiny-RISC-V-board-with-USB-Type-C.1489485.0.html)
