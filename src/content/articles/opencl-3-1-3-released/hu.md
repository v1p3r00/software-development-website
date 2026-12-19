---
title: "Megjelent az OpenCL 3.1.3, benne a cooperative matrix bővítménnyel MI- és HPC-feladatokhoz"
description: "Az OpenCL 3.1.3 kisebb specifikációfrissítés, egyetlen új bővítménye, a cl_khr_cooperative_matrix a Vulkanéhoz hasonló mátrixműveleteket hoz."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-hírek, nyílt forráskód, opencl, gpu]
date: 2026-12-19 07:01
image: /articles/opencl-3-1-3-released/share-hu.jpg
---

A Khronos Group közzétette az OpenCL 3.1.3-at, a GPU-kon, CPU-kon és más gyorsítókon végzett párhuzamos programozás nyílt szabványának legújabb alverzióját. A specifikációt 2026. december 17-én címkézték meg a GitHubon, a Phoronix december 18-án számolt be róla. A változások többsége apró pontosítás, egy figyelemre méltó újdonság azonban van benne: a cl_khr_cooperative_matrix bővítmény, amely a gépi tanulási inferenciát és a nagy teljesítményű számítástechnikát (HPC) célozza.

## Mire jó a cooperative matrix

A mai GPU-kban külön hardver végzi a kis mátrixok szorzását, amely a neurális hálózatok és sok tudományos program alapművelete. A cooperative matrix bővítmények hordozható módot adnak a programozóknak ennek a hardvernek a használatára. Ahelyett, hogy minden szál a saját adatdarabjával foglalkozna, szálak egy csoportja együtt dolgozik egy mátrixcsempén, a meghajtó pedig a művelethez a chip mátrixegységeit rendeli.

A Phoronix szerint az új OpenCL-bővítmény a Vulkan VK_KHR_cooperative_matrix bővítményéhez hasonló, amelyet a Vulkan-fejlesztők már egy ideje használnak. Az OpenCL-változat SPIR-V cooperative matrix kódot is elfogad, így a Vulkan compute számára már SPIR-V-t előállító fordítók ugyanezekkel az építőelemekkel célozhatják az OpenCL-t.

A Phoronix 2026 folyamán korábban már írt az OpenCL cooperative matrix fejlesztéséről. A 3.1.3-as verzióval a bővítmény hivatalosan is a közzétett specifikáció része lett. A fordítóoldali munka is halad: az LLVM közösségi fórumán egy RFC Clang front-end módosításokat javasol az OpenCL C cooperative matrix bővítményéhez.

## Kis alverzió

A Phoronix megjegyzi, hogy az OpenCL 3.1.3 csak néhány változást hoz az előző alverzióhoz képest. A korábbi frissítés, az OpenCL 3.1.2 a cl_khr_command_buffer bővítményt emelte be, amely parancssorozatok rögzítésére és újrajátszására szolgál. A GitHubon közzétett kiadás mindössze az „OpenCL 3.1 Specification v3.1.3” sort és a specifikációs fájlokat tartalmazza, hosszú változásnapló nincs.

## Hol tart az OpenCL

Az MI területén az OpenCL-t háttérbe szorították a gyártóspecifikus platformok, különösen az NVIDIA CUDA, de továbbra is széles körben implementált, és a nyílt forráskódú szoftverkörnyezetekben fontos szerepe van. A Phoronix által ismertetett közelmúltbeli eredmények közé tartozik a PoCL 7.2, amely OpenCL 3.0 megfelelőséget ért el RISC-V és x86_64 processzorokon, valamint az első megfelelőségi tanúsítvánnyal rendelkező OpenCL 3.1 implementáció, a Mesa Rusticl meghajtója Apple M1 és M2 chipeken, Asahi Linux alatt.

A Phoronix nem nevez meg olyan gyártót, amely már szállítaná a cl_khr_cooperative_matrix támogatását meghajtóban. Ahogy a legtöbb Khronos-bővítménynél, a támogatás azon múlik, hogy a GPU-gyártók és a nyílt forráskódú meghajtóprojektek mikor építik be az elkövetkező hónapokban.

## Mi következik

A bővítmény sorsa az elterjedésen múlik. A nyílt forráskódú meghajtók, például a Rusticl elérhetővé tehetik olyan hardveren, amely már támogatja a Vulkan cooperative matrix bővítményét, hiszen a mögöttes műveletek hasonlók. A fejlesztők számára akkor lesz igazán érdekes, amikor megjelenik a kiadott meghajtókban és az OpenCL-kódot előállító fordítókban.

## Mit jelent ez a vállalkozásodnak

Azok a cégek, amelyek vegyes hardveren futtatnak inferenciát vagy numerikus számításokat, vagy nem akarnak egyetlen GPU-gyártóhoz kötődni, most szabványos utat kapnak a mátrixgyorsító hardver eléréséhez OpenCL-en keresztül. A gyakorlati haszon még odébb van, mert a meghajtóknak fel kell zárkózniuk. Az MI- vagy HPC-célú OpenCL-kódot karbantartó csapatoknak érdemes figyelniük, mely gyártók építik be a bővítményt, és a támogatás megjelenésével tesztelniük.

Forrás: [Phoronix](https://www.phoronix.com/news/OpenCL-3.1.3-Released), [Khronos Group a GitHubon](https://github.com/KhronosGroup/OpenCL-Docs/releases/tag/v3.1.3)
