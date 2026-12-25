---
title: "AI segítségével talált GCC-javítások: egyes tesztekben 6,5-szer gyorsabbak a régi AMD FX-ek"
description: "Négy javasolt fordítójavítás hozza rendbe a Piledriver és az Excavator hangolását. A gyorsulás egyes ciklusokra igaz, nem az egész gépre."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Processzormodul hőelosztóval"
coverCredit: "Fotó: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-hírek, linux, compilers]
date: 2026-12-25 07:14
image: /articles/gcc-bulldozer-ai-patches/share-hu.jpg
---

Több mint tíz évvel az AMD Bulldozer családjának megjelenése után egy fejlesztő talált módot arra, hogy gyorsabb kód készüljön ezekre a processzorokra. Laurent Wandrebeck december 23-án négy javítást küldött be a GNU Compiler Collectionhöz (GCC), miután egy AI-asszisztens segítségével nézte át a fordító kódját. A legjobb eredmény 6,5-szeres gyorsulás, egyetlen tesztciklusban.

## Otthoni gépeken mérve

Wandrebeck otthon ilyen AMD-gépeket használ, és kettőn mérte a javításokat: egy Piledriver-alapú FX-8370E és egy Excavator-alapú A10-8770E processzoron. A levelezőlistás bejegyzés nem nevezi meg az AI-asszisztenst. Azt viszont leírja, hogy minden változtatást valódi hardveren mértek, és ami nem hozott kimutatható javulást, az kiesett.

A javítások nem adnak új processzorutasításokat a rendszerhez. Azt érik el, hogy a GCC ne válasszon olyan meglévőket, amelyekkel ezek a chipek lassan boldogulnak.

## Mit csinál a négy javítás

- **Igazított 256 bites tárolás (Piledriver):** a nagy memóriaírást két kisebbre bontja. A tárolóciklusok 3,1-5,4-szer gyorsabbak lettek.
- **Maszkolt tárolás (Piledriver):** a GCC nem vektorizálja azokat a ciklusokat, amelyekhez ez a lassú utasítás kellene. Az egyik teszt 6,5-szer gyorsabban futott.
- **Lebegőpontos műveletek (Bulldozer család):** a vektoros számolás jobb párhuzamosítása legfeljebb 2,2-szeres gyorsulást hozott az összegző jellegű műveleteknél.
- **Gather utasítások (Excavator):** vektorizáláshoz már nem használja őket. Egy 38 esetből álló teszten a kód -O2 beállítással 1,47-szer, -O3-mal 1,93-2-szer gyorsabb lett.

## A géped ettől nem lesz gyorsabb

A számok a szerző saját teszteiből származnak, és kiválasztott ciklusokra vonatkoznak. A Wccftech hangsúlyozza, hogy nem általános teljesítménynövekedésről van szó, és senki ne várjon érezhetően gyorsabb rendszert. Ráadásul csak az a program profitál belőle, amelyet kifejezetten ezekre a processzorokra hangolva fordítottak le.

Más gépeket a változás nem érint, a bejegyzés szerint a többi processzorra készülő kód ugyanaz marad. A sorozatot Intel Xeon és AMD EPYC gépeken is tesztelték, új hiba nélkül.

## Mi jön ezután

A sorozat már a negyedik változatnál tart, a módosítások a GCC-javításokat véleményező Sashiko rendszerből érkezett észrevételek után készültek. Elfogadni még nem fogadták el. A Phoronix nyitva hagyja, hogy elkészül-e a jövő tavaszra várt GCC 17.1-ig, amely [jövőbeli Intel processzorok támogatását](/hu/articles/gcc-17-avx10-3-razor-lake/) is hozza.

## Mit jelent ez neked

Ha még FX vagy hasonló AMD processzort használsz, és kész programokat telepítesz, valószínűleg semmit sem veszel észre. A javítás főleg annak érdekes, aki maga fordít programokat ilyen hardverre, például egy otthoni szerverre. Az AI-asszisztensek egy gyakorlatias felhasználását is mutatja: gyenge pontokat kerestek egy ritkán nézegetett, régi kódban, és minden javaslatot ember mért le.

Források: [Phoronix](https://www.phoronix.com/news/AMD-Bulldozer-AI-GCC-Patches), [GCC levelezőlista](https://gcc.gnu.org/pipermail/gcc-patches/2026-December/746177.html), [Wccftech](https://wccftech.com/amd-piledriver-cpus-like-the-fx-8370e-gain-up-to-6-5x-in-specific-tests-with-proposed-gcc-patches/)
