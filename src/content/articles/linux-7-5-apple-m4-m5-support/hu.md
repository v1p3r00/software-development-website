---
title: "A Linux 7.5 első device tree-jei megérkeznek az Apple M5-ös MacBookokhoz és az M4 Pro, M4 Max gépekhez"
description: "A Linux 7.5-be szánt Apple Silicon device tree frissítések minimális támogatást adnak az M5-ös MacBook Air és Pro, valamint az M4 Pro és Max gépeknek. Grafika még nincs."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, apple, apple-silicon]
date: 2026-12-12 07:08
image: /articles/linux-7-5-apple-m4-m5-support/share-hu.jpg
---

A Linux kernel következő verziója már el tud indulni, legalább szöveges konzolig, az Apple legújabb, M5-ös laptopjain. Az Apple Silicon device tree (DT) frissítések december 10-én, csütörtökön kerültek a kernel SoC fájába a Linux 7.5 beolvasztási ablaka előtt, írta a Phoronix. A pull request első device tree-ket ad az M4 Pro és M4 Max gépekhez, valamint az alap M5-ös MacBook Air és MacBook Pro modellekhez. A beolvasztási ablak várhatóan az ünnepek körül nyílik meg.

A device tree olyan adatfájl, amely megmondja a kernelnek, milyen hardver van a gépben és hol találja. Az Arm alapú rendszereken, így az Apple Silicon Maceken is, a helyes device tree alapfeltétel, mielőtt bármilyen meghajtófejlesztésnek értelme lenne.

## Mely Macek kapnak támogatást

Az M4 Pro és M4 Max kiegészítések a Linux 7.4-be került első M4-es device tree-ket követik. A Linux 7.5-tel ezek a gépek kapnak device tree-t:

- MacBook Pro 14 és 16 hüvelykes, M4 Pro és M4 Max chippel (2024)
- Mac mini M4 Pro chippel (2024)
- Mac Studio M4 Max chippel (2025)
- MacBook Pro 14 hüvelykes, M5 chippel (2026), azonosítója apple,j704
- MacBook Air 13 hüvelykes, M5 chippel (2026), apple,j813
- MacBook Air 15 hüvelykes, M5 chippel (2026), apple,j815

## Mi működik és mi nem

A támogatás minimális. Az M5-ös device tree-k csak a CPU-magokat, a megszakításvezérlőt, a watchdogot, a soros portot, a lábvezérlőket, az I2C-t és a framebuffert írják le. A Phoronix által összefoglalt pull request szerint az M5-ös MacBook Prót (j704) macOS 26.6 iBoot firmware-rel és az m1n1 legújabb verziójával tesztelték. Az m1n1 az Apple Siliconon futó Linux közösség rendszerbetöltője. A kernel konzolig bootol, de gyorsított grafika nincs, és a laptopok hardverének nagy része egyelőre használhatatlan.

Ez egybevág azzal, amit a fejlesztők az M5-ös munka első beküldésekor mondtak. A Phoronix novemberben arról írt, hogy az M5-ös device tree-ket Yureka Lilian készítette, Sven Peter pedig az apple-soc/dt-7.5 ágba sorolta be őket. „Ez a sorozat csak a hardver minimális részét fedi le, ami jó alap a további fejlesztésekhez” (This series covers only a minimal amount of hardware, which is useful as a basis for future developments), írta Lilian a patchsorozatban. A Phoronix akkor megjegyezte, hogy az újabb M-szériás chipek GPU-támogatása továbbra is a legnagyobb akadály.

## További Apple változások ugyanebben a csomagban

A Linux 7.5-be szánt Apple DT pull a régebbi chipeket is fejleszti:

- M3: NVMe, PCIe és CPU-frekvenciaskálázási csomópontok és kötések, valamint SMC, SPMI és PMIC csomópontok az alap M3-hoz. Az SMC-támogatás elég a hardveres szenzorokhoz és az újraindításhoz.
- A18 Pro, a MacBook Neóban használt iPhone-osztályú chip: lábvezérlő és I2C csomópontok.
- M1 és M2: USB4 és Thunderbolt reset vezérlő csomópontok.
- Különféle javítások.

## Egyenletes tempó

Az új fák azt a mintát folytatják, hogy kernelkiadásonként egy-két Apple chipgeneráció kap alapszintű upstream támogatást. Az M3 a Linux 7.2-ben, az M4 és az A18 Pro a Linux 7.4-ben érkezett. Az upstream támogatás azért fontos, mert így a disztribúciók idővel külön, downstream kernel nélkül is futhatnak ezeken a Maceken. Az M4-es és M5-ös gépek tulajdonosainak, akik mindennapi Linux asztalt szeretnének, egyelőre még várniuk kell. GPU-gyorsítás nélkül és a laptophardver nagy részének támogatása nélkül a konzolos boot főleg a fejlesztőknek hasznos.

## Mi jön ezután

A Linux 7.5 beolvasztási ablaka az ünnepek körül nyílik meg, a szokásos kernelciklus szerint a stabil kiadás nagyjából két hónappal később jön. Az M5-ös gépeken minden, ami az alapokon túlmegy, a beviteli eszközöktől a tárolón át a GPU-ig, még megírásra és későbbi kernelekbe való beolvasztásra vár.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Apple-DT-M4-M5), [Phoronix (M5 sorozat)](https://phoronix.com/news/Apple-M5-For-Linux-7.5), [BornCity](https://borncity.com/news/apple-m5-linux-7-5-soll-erste-grundlegende-chip-unterstuetzung-erhalten/)
