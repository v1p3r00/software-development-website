---
title: "Az LLVM projektbe vinné az AMD a CUDA-kódot átalakító HIPIFY eszközét"
description: "A HIPIFY az Nvidia videokártyáira írt kódot alakítja át, hogy AMD hardveren is fusson. Az AMD most az LLVM fejlesztőit kérdezi, befogadnák-e."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passzív hűtésű videokártya HDMI kimenettel"
coverCredit: "Fotó: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-hírek, programming, amd]
date: 2026-12-26 07:06
image: /articles/amd-hipify-llvm-upstream/share-hu.jpg
---

Az AMD megkérdezte az LLVM közösségét, hogy az LLVM projekt részévé váljon-e a HIPIFY nevű eszköze. A HIPIFY az Nvidia CUDA platformjára írt programokat HIP-re fordítja át, arra a C++-alapú rendszerre, amely az AMD Radeon és Instinct kártyáin fut.

A javaslat december 21-én került fel az LLVM fórumára. Ez egy véleménykérés, döntés tehát még nincs. Amikor a Phoronix december 24-én írt róla, még egyetlen LLVM-fejlesztő sem szólt hozzá ahhoz, hogy befogadják-e az eszközt.

## Miért szeretné ezt az AMD

Az LLVM fordítóprogramokhoz való technológiák nagy, nyílt forráskódú gyűjteménye, a HIPIFY pedig ennek C és C++ fordítójára, a Clangra épül. Jelenleg a fő projekten kívül, az AMD saját LLVM-változatában található.

Az AMD két okot említ. Az egyik a láthatóság: több fejlesztő találná meg és használná az eszközt. A másik a karbantartás költsége. A bejegyzés szerint a hipify-clang az LLVM mindenkori fő ágára épül, és gyakran elromlik, amikor ott megváltoznak a programozói felületek. A fő projekten belül az ilyen hibák hamarabb kiderülnének.

A HIPIFY több mint tíz éve létezik. A Phoronix szerint használja többek között a PyTorch, a TensorFlow, az ONNX Runtime, a LAMMPS és a GROMACS.

## Mi költözne és mi nem

A javaslat csak a `hipify-clang` eszközről szól. Ez a változat valódi fordítóprogrammal elemzi a kódot. Az egyszerűbb `hipify-perl` szkript nincs benne, és az AMD közlése szerint már eldöntötték, hogy az LLVM válaszától függetlenül megszüntetik a támogatását.

Az eszközzel együtt költözne az a dokumentáció is, amely megadja a CUDA-függvények HIP-megfelelőit. Az AMD a Clang kiegészítő eszközei közé tenné. A hipify-clang most az 5.0-tól kezdve támogatja az LLVM verzióit, a régebbieket ezután elhagynák.

## Mit vállal az AMD

A nagy projektek óvatosak az olyan kóddal, amelyet később senki sem tart karban. Az AMD ezért felajánlja, hogy kijelöl egy mérnököt, aki határozatlan ideig gondozza a HIPIFY-t, és üzemelteti az automatikus teszteket futtató szervereket. A bejegyzés szerint a tesztcsomag egy LLVM- és CUDA-verzió párosításával 20 másodpercnél rövidebb idő alatt lefut.

A szerző szerint az a legfontosabb kérdés, hogy a HIPIFY-nak egyáltalán az LLVM projektben van-e a helye. Az elhelyezés és a fordítási beállítások csak ezután következnek.

## Mi jön ezután

Most az LLVM közösségének kell megvitatnia a javaslatot, határidőt a források nem említenek. Elutasítás esetén a HIPIFY az AMD saját tárolójában maradhat, ahol most is van.

## Mit jelent ez a vállalkozásodnak

Ha a céged saját AI- vagy tudományos kódot futtat Nvidia kártyákon, a HIPIFY-hoz hasonló eszközökön is múlik, mennyire nehéz AMD hardvert is használni. Az LLVM-be kerülés idővel megbízhatóbbá teheti az eszközt, de ma még semmit sem változtat.

Ha a `hipify-perl` szkriptet használod, kezdd el tesztelni a `hipify-clang` eszközt, mert a szkript támogatása megszűnik. Hardvervásárlást ne alapozz csak az automatikus átalakításra. Előbb alakítsd át a saját kódod egy részét, aztán ellenőrizd egy AMD kártyán az eredményeket és a sebességet is.

Források: [LLVM fórum](https://discourse.llvm.org/t/llvm-dev-rfc-should-hipify-be-upstreamed-into-the-llvm-project/93256), [Phoronix](https://www.phoronix.com/news/AMD-HIPIFY-Upstream-LLVM-RFC)
