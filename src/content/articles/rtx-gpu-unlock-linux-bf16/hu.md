---
title: "Linuxon növeli az RTX 3090 Ti BF16-teljesítményét a nyílt forrású GPU Unlock"
description: "Zagitta projektje a beszámolók szerint 87,5-ről 157 TFLOPS-ra emeli a BF16 számítási teljesítményt, a vLLM-következtetést pedig legfeljebb 36 százalékkal gyorsítja."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, hardver, grafika, linux, visszafejtés]
date: 2026-10-24 18:15
---

Egy GPU Unlock nevű nyílt forráskódú projekt Linuxon megnövelheti a régebbi Nvidia GeForce kártyák AI-számítási sebességét azzal, hogy feloldja az Nvidia által a tenzormagokra tett korlátot. A GitHubon Zagitta néven ismert fejlesztő adatai szerint egy GeForce RTX 3090 Ti BF16 műveletekben 87,5-ről 157,4 TFLOPS-ra gyorsul, ez csaknem 80%-os növekedés. A Wccftech 2026. október 24-én számolt be az eredményekről.

## A feloldott korlát

A tenzormagok az Nvidia GPU-k azon egységei, amelyek az AI-ban használt mátrixműveleteket gyorsítják. A projekt dokumentációja szerint az Nvidia a GeForce kártyák tenzormagjait fél sebességre korlátozza FP16, BF16 és TF32 műveleteknél, ha az eredményt FP32-ben gyűjtik, miközben ugyanez a szilícium a professzionális RTX A-sorozatú kártyákban teljes sebességgel fut. A dokumentáció ezt piaci szegmentálásnak nevezi.

## Hogyan működik

A projekt GitHub-oldala szerint a GPU Unlock egy Linux-kernelmodul. Az initramfsből fut, mielőtt az Nvidia saját drivere átvenné a kártyát, módosítja a sebességbeállításokat, majd újraindítja a GPU-t. A projekt szerint ez sem módosított driver, sem átírt VBIOS, így a kártyára semmit nem kell flashelni. Csak a kernel indítási paraméterében megadott kártyákon lép működésbe. A Wccftech cikke másként írja le a módszert, úgy, hogy a driver professzionális modellnek látja a kártyát. A projekt saját dokumentációja a közvetlenebb forrás.

A leírás azt is hangsúlyozza, hogy maga a számítás nem változik: az eredmények bitre azonosak, csak a sebesség más.

## A számok

Az RTX 3090 Ti-re a fejlesztő a következőket közli:

- BF16: 87,50-ről 157,41 TFLOPS-ra
- FP16: 87,46-ról 118,39 TFLOPS-ra
- TF32: 42,58-ról 82,61 TFLOPS-ra

Egy RTX 3080 állítólag 65-ről nagyjából 110 TFLOPS-ra gyorsul FP16 és BF16 műveletekben, az alapértelmezett 320 wattos teljesítménykorláton. A vLLM következtetőmotorban a hosszú kontextus előfeldolgozása 33-36%-kal gyorsult, az első token megjelenéséig eltelt idő 25%-kal csökkent. A tokengenerálás nagyjából változatlan maradt, mert az főleg a memória sávszélességétől függ, amin a feloldás nem változtat. A játékok, valamint az INT8, FP8 és INT4 műveletek sem gyorsulnak.

## Támogatás és fenntartások

Az RTX 30-as kártyák a stabil célpont. A projekt leírása most kísérletiként jelöli az RTX 20 és RTX 40 támogatását, az RTX 50-es kártyák nem támogatottak. Laptopokon a feloldás észrevétlenül elveszhet, ha a dedikált GPU teljesen kikapcsol. A modul GPL-2.0 licencű, az általa használt Nvidia firmware viszont az Nvidia feltételei alá tartozik. A kártyák melegebbek is lehetnek. Az Nvidia nem nyilatkozott.

Azoknak, akik helyi AI-modelleket futtatnak használt RTX 3090 kártyákon, amelyek 24 GB memóriájuk miatt népszerűek, a projekt jelentős gyorsulást ad új hardver nélkül.

Erről írt még: [AI Weekly](https://aiweekly.co/alerts/zagitta-releases-gpu-unlock-lifts-fp16bf16-caps-on-rtx-3000s)

Forrás: [Wccftech](https://wccftech.com/nvidia-geforce-rtx-3090-ti-gets-nearly-80-fp16-bf16-compute-boost-with-linux-based-unlocking-trick/), 2026. október 24.
