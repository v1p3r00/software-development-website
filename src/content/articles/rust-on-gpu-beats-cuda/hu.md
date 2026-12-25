---
title: "VectorWare: a sima Rust-kód akár 18%-kal gyorsabb a GPU-n, mint az optimalizált CUDA"
description: "Biztonságos Rustban írt fehérjekeresőt mért öt NVIDIA GPU-n a cég, és 4-18%-os előnyt közöl a CUDASW++ előtt. Független ellenőrzés még nincs."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, programming, rust]
date: 2026-12-25 07:17
image: /articles/rust-on-gpu-beats-cuda/share-hu.jpg
---

A VectorWare azt állítja, hogy a hagyományos processzorra szánt stílusban írt Rust-kód megelőzheti a kézzel hangolt CUDA-t az NVIDIA grafikus chipjein. A cég december 23-i blogbejegyzése 18%-os előnyről számol be a CUDASW++ 4.0-hoz képest, amelyet az általa ismert leggyorsabb GPU-s megoldásnak nevez erre a feladatra. Minden adat a VectorWare saját mérése.

## Mit mértek

A teszt a Smith-Waterman algoritmusra épül, amellyel itt fehérjeszekvenciák adatbázisában kerestek. Az ellenfelet, a CUDASW++ 4.0-t a mainzi Johannes Gutenberg Egyetem kutatói készítették az NVIDIA mérnökeivel, és egy 2024-es tanulmányban írták le. CUDA-ban íródott, az újabb GPU-generációkhoz külön kóddal.

A VectorWare a hyalite nevű, hagyományos processzorokra írt nyílt forráskódú Rust-könyvtárból indult ki. Ez változtatás nélkül szinte használhatatlan volt a GPU-n: 0,36 GCUPS-t (milliárd cellafrissítés másodpercenként) ért el, miközben a CPU-n 28,1-et. A cég ezután átállította a Rust hordozható SIMD-megoldására, és olyan módszert adott hozzá, amely egyszerre több szekvenciában keres. Azt írja, a végeredményben nincs `unsafe` kód, és semmi sem kifejezetten GPU-ra készült.

## Az eredmények

| GPU | CUDASW++ | Rust-változat | Előny |
|---|---|---|---|
| GB10 (DGX Spark) | 1629 | 1925 | 18% |
| H100 | 4073 | 4727 | 16% |
| B200 | 4325 | 5009 | 16% |
| L40S | 3850 | 4076 | 6% |
| A100 | 1694 | 1758 | 4% |

Az értékek GCUPS-ban értendők. A címben szereplő szám tehát egyetlen chipre igaz, az L40S-en és az A100-on kicsi az előny. A cég azonos órajelen 6-14%-kal alacsonyabb fogyasztást is mért a B200-on, a H100-on és az A100-on.

## Hogyan fut a Rust a GPU-n

A VectorWare az elmúlt évben a Rust szabványos könyvtárát, a szálakat és az aszinkron kódot vitte át a GPU-ra. A rendszerében minden Rust-szál egy warpon, vagyis 32 GPU-sáv csoportján fut, és minden SIMD-sáv ezek egyikének felel meg.

Egy másik példa a korlátokat is megmutatja. A BLAKE3 hashkönyvtár módosítás nélkül is elindult a GPU-n, és helyes eredményt adott, de csak 8,1 GB/s-ot ért el, a processzoron pedig 31,3-at. A SIMD-kód és a memóriaelérés átalakítása után 103,3 GB/s lett belőle.

A hordozható SIMD ráadásul még nem stabil, csak a Rust nightly változatában működik. A bejegyzés nem közli a driververziókat és a pontos órajeleket.

## Mit jelent ez a vállalkozásodnak

A GPU-programozáshoz általában külön CUDA-kódbázis kell, és szakember, aki karbantartja. Ha a VectorWare módszere beválik, egyetlen Rust-kódbázis is kiszolgálhatja a processzort és a videokártyát.

Ez egyelőre egy gyártó bemutatója egyetlen tudományos feladaton. AI-tanításról és futtatásról későbbre ígér eredményeket. Amíg nincsenek független tesztek, kezeld ígéretes állításként a számokat, és ne ezekre építs újraírást. A CUDA-függőség csökkentésének másik útja [az AMD projektje, amely CUDA-programokat visz át ROCm-re](/hu/articles/amd-moat-cuda-rocm-ai-agents/).

Forrás: [VectorWare](https://www.vectorware.com/blog/beating-cuda-with-ordinary-rust/)
