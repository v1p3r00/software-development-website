---
title: "VectorWare: bežný kód v Ruste bol na GPU až o 18 % rýchlejší než optimalizovaná CUDA"
description: "Firma testovala vyhľadávanie proteínov v bezpečnom Ruste na piatich GPU od NVIDIA a uvádza náskok 4 až 18 %. Nezávislé overenie zatiaľ chýba."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, programming, rust]
date: 2026-12-25 07:17
image: /articles/rust-on-gpu-beats-cuda/share-sk.jpg
---

Spoločnosť VectorWare tvrdí, že kód v Ruste písaný ako pre bežný procesor dokáže na grafických čipoch NVIDIA predbehnúť ručne ladenú CUDA. V blogu z 23. decembra uvádza náskok 18 % pred knižnicou CUDASW++ 4.0, ktorú označuje za najrýchlejšie jej známe riešenie tejto úlohy na GPU. Všetky čísla sú vlastné merania firmy.

## Čo sa testovalo

Test používa algoritmus Smith-Waterman, ktorý tu slúži na prehľadávanie databáz proteínových sekvencií. Súperom bola knižnica CUDASW++ 4.0 od výskumníkov z Univerzity Johannesa Gutenberga v Mohuči a inžinierov NVIDIA, opísaná v štúdii z roku 2024. Je napísaná v CUDA a pre novšie generácie GPU má samostatný kód.

VectorWare vychádza z hyalite, knižnice v Ruste s otvoreným kódom pre bežné procesory. Bez úprav bola na GPU takmer nepoužiteľná. Dosiahla 0,36 GCUPS (miliardy aktualizácií buniek za sekundu), na CPU to bolo 28,1. Firma ju potom prerobila na prenosné SIMD v Ruste a doplnila metódu, ktorá prehľadáva viac sekvencií naraz. Výsledok podľa nej neobsahuje `unsafe` kód ani nič určené špeciálne pre GPU.

## Výsledky

| GPU | CUDASW++ | Verzia v Ruste | Náskok |
|---|---|---|---|
| GB10 (DGX Spark) | 1 629 | 1 925 | 18 % |
| H100 | 4 073 | 4 727 | 16 % |
| B200 | 4 325 | 5 009 | 16 % |
| L40S | 3 850 | 4 076 | 6 % |
| A100 | 1 694 | 1 758 | 4 % |

Hodnoty sú v GCUPS. Údaj z titulku teda platí pre jediný čip a na L40S a A100 je náskok malý. Firma uvádza aj o 6 až 14 % nižší príkon na B200, H100 a A100 pri rovnakej frekvencii.

## Ako beží Rust na GPU

VectorWare počas uplynulého roka prenáša na GPU štandardnú knižnicu Rustu, vlákna aj asynchrónny kód. Každé vlákno Rustu beží na jednom warpe, teda na skupine 32 pruhov GPU, a každý pruh SIMD zodpovedá jednému z nich.

Druhý príklad ukazuje aj limity. Neupravená hašovacia knižnica BLAKE3 na GPU fungovala a dávala správne výsledky, dosiahla však len 8,1 GB/s, na procesore 31,3 GB/s. Po úpravách SIMD kódu a prístupu do pamäte to bolo 103,3 GB/s.

Prenosné SIMD navyše ešte nie je stabilné a funguje iba v nightly verzii Rustu. Článok neuvádza verzie ovládačov ani presné frekvencie.

## Čo to znamená pre vašu firmu

Programovanie GPU zvyčajne vyžaduje samostatný kód v CUDA a odborníkov, ktorí ho udržiavajú. Ak sa prístup VectorWare osvedčí, jeden kód v Ruste by mohol slúžiť procesorom aj grafickým kartám.

Zatiaľ ide o ukážku výrobcu na jednej vedeckej úlohe. Výsledky pre trénovanie a prevádzku AI sľubuje firma neskôr. Kým nebudú nezávislé testy, berte čísla ako sľubné tvrdenie a nestavajte na nich plány na prepísanie softvéru. Inou cestou k menšej závislosti od CUDA je [projekt AMD na prenos programov do ROCm](/sk/articles/amd-moat-cuda-rocm-ai-agents/).

Zdroj: [VectorWare](https://www.vectorware.com/blog/beating-cuda-with-ordinary-rust/)
