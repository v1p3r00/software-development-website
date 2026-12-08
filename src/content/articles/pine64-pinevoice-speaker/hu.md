---
title: "50 dolláros RISC-V-alapú okoshangszórót adott ki a Pine64 Home Assistanthez"
description: "A PineVoice Bouffalo Lab BL606P chipet, Wi-Fit, Bluetooth 5.0-t és Zigbee-t használ."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Szervizeléshez szétszedett laptop"
coverCredit: "Fotó: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-hírek, hardver, nyílt forráskód, kütyük]
date: 2026-06-24 17:45
---

A Pine64 piacra dobta a PineVoice-t, egy 49,99 dolláros okoshangszórót, amely RISC-V chipre épül, és saját üzemeltetésű Home Assistant rendszerekhez készült. Az OMG! Ubuntu 2026. június 24-én arról írt, hogy a korábban PineVox néven ismert eszköz már kapható a Pine64 webáruházában.

## Hardver

A PineVoice egy Bouffalo Lab BL606P RISC-V egylapkás rendszeren fut, beépített Wi-Fi-vel, Bluetooth 5.0-val és Zigbee-vel. 32 MiB pSRAM-ot, 16 MiB flash tárhelyet és 128 KiB ROM-ot kapott. A hangot két mikrofonból álló tömb és egy hangszóró adja, a beszédes aktiválás felismerése helyben történhet.

A tetején lévő gombokkal lehet némítani, ilyenkor egy LED jelzi, hogy a mikrofonok ki vannak kapcsolva. Van indító és leállító gomb, valamint hangerőszabályzó is. A dobozban USB-kábel és gyors útmutató van, az eszközre 30 napos garancia jár.

## Szoftver

A gyári firmware az Alibaba nyílt forrású YoC platformjára épül, és a Wyoming Satellite protokollt futtatja. Így a hangszóró helyi mikrofonként és hangszóróként működik egy ugyanazon a hálózaton lévő Home Assistant szerverhez. A hangutasítások a felhasználó saját rendszeréhez jutnak, nem egy nagy techcég felhőszolgáltatásához. Az OMG! Ubuntu megjegyzi, hogy a Home Assistant Snapként is telepíthető, és Ubuntu Core-on is futtatható.

Van egy bökkenő. Az OMG! Ubuntu szerint a Wyomingot a saját projektje már elavultnak nyilvánította, és helyette a Linux Voice Assistantot ajánlja, amely az ESPHome protokollt használja. A PineVoice-felhasználóknak így új firmware-re lehet szükségük, hogy az ajánlott úton maradjanak.

## Korai állapot

Az OMG! Ubuntu korai fázisú terméknek nevezi a PineVoice-t, és figyelmeztet, hogy a vásárlók furcsaságokra és teljesítménygondokra számíthatnak. A későbbi firmware-frissítések várhatóan idővel megoldják a problémákat. Ez illik a Pine64 szokásos gyakorlatához: korán kiadja a hardvert, és a szoftver fejlesztésében a közösségére számít.

## Ár és versenytársak

Nagyjából 50 dolláros árával a PineVoice annyiba kerül, mint a népszerű hangszórók, például az Amazon ötödik generációs Echo Dotja. A Google Nest Mini, egy másik olcsó rivális, már nem kapható. A különbség az, hogy a PineVoice azoknak szól, akik helyben akarják futtatni saját hangasszisztensüket, anélkül hogy felvételeket küldenének egy külső cégnek.

A műszaki adatok és a beállítási útmutató a [PineVoice dokumentációs oldalán](https://pine64.org/documentation/PineVoice/) találhatók.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/pine64-pinevoice-riscv-smart-speaker-launch), 2026. június 24.
