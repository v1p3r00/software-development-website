---
title: "A WinPOPBit 1.1-gyel már a 2003-as AMD Athlon 64 processzorokon is elindul a Windows 11 26H2"
description: "Az ingyenes eszköz megkerüli a Windows 11 processzorkövetelményeit. A Microsoft nem támogatja, és a régi hardver más korlátokat is hoz magával."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Processzormodul hőelosztóval"
coverCredit: "Fotó: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-hírek, hardware, windows-11, open-source]
date: 2026-12-27 07:48
image: /articles/windows-11-athlon-64-winpopbit/share-hu.jpg
---

A WinPOPBit nevű ingyenes, nyílt forráskódú eszközzel a Windows 11 26H2 már a legelső 64 bites PC-processzorok egy részén is elindul. Ezek a chipek 2003-ból származnak. Az 1.1-es verziót a Smu1zel néven ismert fejlesztő készítette, Bob Pony és mások közreműködésével, írta december 25-én a Wccftech.

Bob Pony az X-en egy még újabb rendszerrel mutatta be az eredményt. Egy AMD Athlon 64 3400+ processzoros, AGP-s Nvidia GeForce 6200 videokártyás gépen a Windows 11 27H2 29728-as Insider buildje futott. Ez a hardver a Windows Vistánál is régebbi.

## Miért maradtak ki a régi processzorok

A Windows 11 a 24H2-es verzió óta olyan processzorutasításokra épít, mint a POPCNT és az SSE4.2. Amelyik chipből ezek hiányoznak, azon a rendszer el sem indul.

Az első WinPOPBit azoknak a processzoroknak készült, amelyek a POPCNT-ot ismerik, az SSE4.2-t viszont nem. Ilyen az AMD Phenom. Az 1.1-es verzió régebbre nyúlik vissza, és azokat a chipeket is kezeli, amelyekből a POPCNT és több más utasítás is hiányzik.

Az eszköz a Windows rendszerfájljait módosítja. Ha a rendszer olyan utasítást kér, amelyet a processzor nem ismer, a javítás elkapja a hibát, és szoftveresen végzi el a feladatot. Ahol a chip ismeri az utasítást, ott ez a lépés kimarad.

## Mely chipeken működik

A Wccftech szerint a lista már ezeket is tartalmazza:

- Intel Core 2 Duo
- korai AMD Athlon 64 modellek
- egyes 64 bites Pentium 4 Prescott chipek

Egy 2009-es notebookprocesszoron, az Athlon II M320-on a beszámolók szerint a Windows 11 25H2 fut. Az eszköz a Windows 10 több hosszú támogatású kiadásával és a Windows 11 LTSC 2024-gyel is működik. Az SSE4.1 nélküli processzorokhoz néhány régebbi fájl is kell a Windows 11 23H2-ből.

## A korlátok

A szoftveres pótlás lassít. Bob Pony szerint Core 2 Duo és hasonló chipeken ez elviselhető, és a rendszer nagyjából úgy viselkedik, mint a Windows 10. Összehasonlító mérést nem tettek közzé, így ezt nem lehet ellenőrizni. Legalább DirectX 10-es videokártya ajánlott.

A projekt GitHub-oldala kísérletinek nevezi az eszközt, és ismert hibákat is felsorol. Egyes Nvidia nForce lapkakészletes alaplapok például induláskor lefagynak. Az oldal azt is leírja, hogy a Microsoft nem támogatja ezeket a módosításokat.

A későbbi Windows-frissítések is gondot okozhatnak. A Wccftech ezt a kockázatok között említi, a hiányzó illesztőprogramok és biztonsági funkciók mellett.

## Mit jelent ez neked

Ez a régi gépek kedvelőinek való projekt. Olyan tartalék gépen próbáld ki, amelyen nincs fontos adat. Ne használd ott, ahol bankolsz vagy dolgozol, mert módosított rendszerfájlokkal fut, és a javítások önkénteseken múlnak.

Ha egy régi PC-t napi használatban szeretnél tartani, általában egyszerűbb egy könnyű Linux-disztribúció. Rendszeresen kap frissítést, és nem kell hozzá átírt rendszerfájl.

Források: [Wccftech](https://wccftech.com/windows-11-26h2-can-now-run-on-23-year-old-amd-athlon-64-cpus-thanks-to-winpopbit-1-1/), [WinPOPBit a GitHubon](https://github.com/Smu1zel/WinPOPBit)
