---
title: "Firefox 153 pridáva dekódovanie videa cez Vulkan na GPU Nvidia"
description: "Predvolene je vypnuté a zapína sa dvoma nastaveniami v about:config."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, linux, open source, grafika]
date: 2026-07-01 17:15
---

Firefox dostáva hardvérové dekódovanie videa cez Vulkan a najviac z toho môžu vyťažiť používatelia Linuxu s grafickými kartami NVIDIA. OMG! Ubuntu 1. júla 2026 informoval, že funkcia je súčasťou Firefoxu 153, ktorý vyjde 21. júla. Spočiatku je predvolene vypnutá, no dá sa zapnúť ručne a vyskúšať už teraz v beta a nightly verziách.

## Aký problém rieši

Hardvérové dekódovanie presúva prácu s rozbaľovaním videa z procesora na grafický čip. Tým sa znižuje záťaž procesora, šetrí batéria notebookov a prehrávanie zostáva plynulé aj pri vysokom rozlíšení. V Linuxe na to Firefox používa VA-API, rozhranie, ktoré ovládače Intel a AMD dobre podporujú. Proprietárny ovládač NVIDIA VA-API natívne nepodporuje a Firefox v Linuxe hardvérové dekódovanie na všetkých zariadeniach NVIDIA zatiaľ vypína.

Bežným riešením bol nvidia-vaapi-driver, komunitný projekt, ktorý prekladá volania VA-API do vlastného dekódovacieho rozhrania NVIDIA. Podľa OMG! Ubuntu nová cesta cez Vulkan ušetrí používateľom NVIDIA ručné nastavovanie tohto balíka.

## Ako to funguje

Vulkan Video je rozšírenie grafického API Vulkan pre kódovanie a dekódovanie videa, nezávislé od výrobcu. Nie je viazané na NVIDIA, takže tá istá cesta môže fungovať aj na iných GPU, ak to ich ovládače podporujú. Implementácia vo Firefoxe stavia na podpore dekódovania cez Vulkan v knižnici FFmpeg, ktorú Firefox už používa.

Práca sa pôvodne zameriavala na grafické čipy Arm a vstavané GPU. Rieši hlásenie v Bugzille o chýbajúcom hardvérovom dekódovaní v 64-bitovom Linuxe na Arm. Súvisiaci sledovací záznam sa týka NVIDIA DGX Spark, ktorého čip GB10 nepodporuje VA-API ani V4L2.

## Ako to vyskúšať

Funkcia vyžaduje ovládač NVIDIA 595 alebo novší. Na zapnutie otvorte about:config, nastavte tieto dve predvoľby na true a reštartujte Firefox:

- media.hardware-video-decoding-vulkan.enabled
- media.hardware-video-decoding-vulkan.direct-export.enabled

Na test prehrajte video v podporovanom formáte. Podľa OMG! Ubuntu je čokoľvek v H.264 istá voľba. Nástroje ako nvtop ukážu, či je video dekodér GPU aktívny.

Oficiálny zoznam kompatibility neexistuje. Firefox overí podporu Vulkanu na GPU pri prvom zapnutí funkcie.

## Známe problémy

Niektorí používatelia notebookov s dvoma GPU hlásia, že samostatný čip NVIDIA sa zbytočne prebúdza, čo spôsobí krátke zaseknutie pri prepínaní pracovných plôch počas prehrávania. Aj preto funkcia začína ako voliteľná.

## Čo bude ďalej

Mozilla neuviedla, kedy bude dekódovanie cez Vulkan zapnuté predvolene. Aj potom bude obmedzené na kompatibilné ovládače a hardvér NVIDIA. Pre používateľov Linuxu, ktorí v prehliadači pozerajú veľa videa, najmä na notebookoch, by to časom malo znamenať nižšiu spotrebu bez ručného nastavovania.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/firefox-vulkan-video-decoding-nvidia), 1. júla 2026
