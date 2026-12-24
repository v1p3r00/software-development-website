---
title: "Google zverejnil VROOOM, ovládač Vulkan v jazyku Rust, ktorý beží na procesore"
description: "Softvérový ovládač mieri na Vulkan 1.4 v Linuxe a Androide a nestavia na projekte Mesa. Je vo vývoji a údaje o rýchlosti zatiaľ chýbajú."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, open-source, graphics]
date: 2026-12-24 07:15
image: /articles/google-vrooom-vulkan-rust-driver/share-sk.jpg
---

Google zverejnil zdrojový kód projektu VROOOM. Je to nový ovládač Vulkan napísaný prevažne v jazyku Rust, ktorý vykresľuje grafiku na procesore, takže nepotrebuje grafickú kartu. Phoronix o ňom informoval 22. decembra po tom, čo sa objavila žiadosť o oficiálny identifikátor ovládača Vulkan.

Vulkan je programovacie rozhranie, cez ktoré hry a iné programy vykresľujú 3D grafiku. Názov VROOOM je skratkou slov Vulkan Rust Out-of-Order Machine.

## Prečo je to samostatný projekt

Open-source ovládače Vulkan v Linuxe zvyčajne pochádzajú z projektu Mesa. Ten už ovládač bežiaci na procesore má, volá sa Lavapipe. VROOOM na projekte Mesa nestavia a nezávisí ani od iných veľkých knižníc.

Podľa stránky projektu je cieľom Vulkan 1.4. Ovládač podporuje 64-bitové procesory x86 s AVX2 a procesory ARM s NEON, a to v Linuxe a Androide. Malé časti, ktoré ho spájajú s okenným systémom, sú napísané v jazyku C.

## Ako funguje

Procesor nevie grafické shadery spúšťať priamo, ovládač ich preto musí najprv preložiť. VROOOM na to používa generátor kódu Cranelift, ktorý shadery mení na strojový kód počas behu programu. Výsledok si uloží, takže ten istý shader netreba prekladať znova.

Prácu rozdeľuje medzi pevný počet vlákien procesora. Stránka uvádza aj tieto vlastnosti:

- obraz do rozlíšenia 8K
- vyhladzovanie hrán 4x MSAA
- geometry shadery
- rozšírenia ray query na sledovanie lúčov
- režim bez displeja pre automatické testy

Pamäť si rezervuje vopred a jej vyčerpanie má viesť k štandardnej chybe Vulkan. Naznačuje to aj motto projektu "No OOM in VROOOM", kde OOM znamená nedostatok pamäte.

## Čo ešte nevieme

Projekt je vo vývoji. Google podľa Phoronix pracuje na úplnej zhode s testovacou sadou Khronos pre Vulkan. Stránka projektu zatiaľ neuvádza výsledok zhody ani údaje o výkone. Priložený testovací skript umožňuje porovnanie s ovládačom Lavapipe, Google však žiadne nezverejnil.

Pri okenných systémoch sa zdroje mierne líšia. Podľa Phoronix zatiaľ funguje len Wayland v Linuxe a Android, stránka projektu uvádza aj X11.

Google na stránke nepíše, v ktorom svojom produkte ovládač použije.

## Čo to znamená pre vás

Ak hráte hry, nič sa nemení. Vykresľovanie na procesore je oveľa pomalšie než na grafickej karte a tento ovládač nenahradí ten, ktorý používate dnes.

Ak vyvíjate softvér, môže sa hodiť na automatické grafické testy na serveroch bez grafickej karty. Zostavíte ho bežným nástrojom cargo a testovací skript porovná výsledky s ovládačom Lavapipe. Licencia Apache 2.0 povoľuje aj komerčné použitie. S nasadením do ostrej prevádzky počkajte na výsledky zhody a dovtedy používajte ako referenciu Lavapipe.

Zdroje: [Phoronix](https://www.phoronix.com/news/Google-VROOOM-Vulkan), [VROOOM na GitHube](https://github.com/google/vrooom)
