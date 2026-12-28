---
title: "Megjöttek a Linux 7.5 első mérései AMD Strix Halón: kis gyorsulás játékban, nagyobb a kerneltesztekben"
description: "A Phoronix a félkész Linux 7.5-öt vetette össze a 7.4-gyel egy HP ZBook Ultra G1a laptopon. A könnyű játékok 2-3 százalékot gyorsultak."
cover: "/images/library/lib-hw-minipc/cover.webp"
coverAlt: "Egy kézben elférő mini PC"
coverCredit: "Fotó: VIA Gallery from Hsintien, Taiwan / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZOTC_ZBOX_mini-PC_-_In_Hand_(5763974959).jpg"
tags: [it-hírek, linux, hardware]
date: 2026-12-28 07:08
image: /articles/linux-7-5-strix-halo-benchmarks/share-hu.jpg
---

Megjelentek a Linux 7.5 első mérései, és szerény gyorsulást mutatnak a 7.4-hez képest az AMD Strix Halo platformján. Michael Larabel, a Phoronix szerzője december 27-én tette közzé az eredményeket. Ekkor még csak félidőnél tartott az az időszak, amelyben az új kódok bekerülnek a kernelbe.

A legnagyobb javulás a kernel egyes részeit mérő tesztekben látszik. A könnyebb játékok kicsit gyorsabban futottak, a komoly grafikai tesztek eredménye nem változott.

## Ezen a gépen mértek

A Phoronix egy HP ZBook Ultra G1a laptopot használt AMD Ryzen AI Max+ PRO 395 processzorral. Ez a chip egy tokban tartalmazza a CPU-t és egy nagy integrált grafikus egységet. Főleg mobil munkaállomásokban és kompakt PC-kben találkozhatsz vele.

Ugyanazon a gépen két kernel futott. Az egyik a jelenlegi stabil Linux 7.4, a másik a Linux 7.5 december 24-i fejlesztői állapota.

## Játékok: 2-3 százalék

A Phoronix grafikonjainak számait a Wccftech sorolja fel. Mindkét játék nyílt forráskódú, és 2880 x 1800 képponton futott.

- Xonotic 0.8.6: 409,10 képkocka másodpercenként a Linux 7.5-tel, 399,18 a 7.4-gyel. Ez nagyjából 2,5 százalék többlet.
- Unvanquished 0.56.1: 742,2 képkocka a Linux 7.5-tel, 721,9 a 7.4-gyel. Ez körülbelül 2,8 százalék.

Ilyen magas képkockaszámnál ezt szemmel nem lehet észrevenni. A nehezebb grafikai tesztekben, ahol a grafikus egység szab határt, a Phoronix nem talált érdemi eltérést.

Ez az okra is utal. A Phoronix szerint a javulás az ütemezőn végzett munkából jöhet, nem az AMD grafikus meghajtójából. Az ütemező a kernelnek az a része, amely eldönti, melyik feladat melyik processzormagon fusson.

## Hálózat és kerneltesztek

A hálózati mérésekben is a Linux 7.5 volt jobb. A 16 párhuzamos kapcsolattal futtatott fireperf akkor mutatott gyorsulást, amikor a laptop kliensként küldött, illetve szerverként fogadott adatot. A sockperf átviteli tesztje kicsit javult.

A Stress-NG eredményei emelkedtek ki. Ezek a tesztek egy-egy szűk kernelfeladatot ismételnek sokszor, például üzeneteket adnak át programok között, szemaforokat kezelnek vagy memóriát rendelnek hozzá. Larabel itt kifejezetten szép javulásról ír, és ezen a gépen visszaesést sehol sem talált.

Az ilyen mérés a kernelfejlesztőknek hasznos, mert egyetlen funkciót vizsgál. A napi munkáról kevesebbet árul el, hiszen egy program az idejének csak kis részét tölti egy-egy ilyen művelettel.

## Mennyire vedd komolyan a számokat

Egy laptopról, egy processzorról és egy befejezetlen kernelről van szó. A mérés idején még érkezett új kód, és utána hetekig tartó hibajavítás következik. A kiadásig az eredmények mindkét irányba elmozdulhatnak.

A Phoronix az új évben teljes Linux 7.5 tesztet ígér. A stabil verzió 2027. február végéig várható.

## Mit jelent ez neked

Ha Strix Halo laptopod vagy mini PC-d van, 2-3 százalék kedvéért nem érdemes fejlesztői kernelt telepítened. Maradj annál, amelyet a disztribúciód támogat, és várd meg a stabil kiadást.

Két csoportnak érdemes figyelnie a következő mérésekre. Az egyik az, aki ilyen gépen nagy hálózati forgalmú szolgáltatást futtat. A másik az, akinek a szoftvere folyamatosan apró üzeneteket küldözget folyamatok között. Nekik a februári kiadás után egy saját terheléssel végzett teszt többet mond majd bármelyik közölt grafikonnál.

Források: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Early-Benchmarks), [Wccftech](https://wccftech.com/linux-7-5-boosts-amd-strix-halo-in-gaming-networking-and-cpu-workloads/)
