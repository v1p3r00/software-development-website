---
title: "Linuxon a nyílt NVIDIA-meghajtók a gyári driver sebességének nagyjából 60%-át érik el"
description: "A Phoronix RTX 4080-on és RTX 5080-on mérte a Nouveau és az NVK párosát. A Cyberpunk 2077 fele olyan gyors, a sugárkövetés még nem kész."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, linux, graphics]
date: 2026-12-31 07:13
image: /articles/nouveau-nvk-60-percent-nvidia/share-hu.jpg
---

2026 végén az NVIDIA-kártyák nyílt forráskódú linuxos meghajtói a gyári driver teljesítményének nagyjából 60%-át nyújtják. Ez derül ki a Phoronix 2026. december 30-án közölt összehasonlításából. A lap alapítója, Michael Larabel két kártyát tesztelt, a GeForce RTX 4080-at és az újabb GeForce RTX 5080-at.

Az összes játékos és grafikus tesztet együtt nézve a nyílt meghajtók az RTX 4080-on a gyári sebesség körülbelül 61%-át, az RTX 5080-on körülbelül 59%-át érték el.

## Mit hasonlítottak össze

A nyílt oldal több részből áll. A Nouveau a Linux kernelben dolgozik, és a kártyát vezérli. A Mesa projekthez tartozó NVK a Vulkan grafikus felületet kezeli. A Zink a régebbi OpenGL-t használó programokat fordítja át Vulkanra. A tesztben Linux 7.4 és Mesa 26.3.2 futott.

A másik oldalon az NVIDIA saját meghajtója állt, a teszt idején legfrissebb 620.73.04-es verzióval.

## Játéktól függ a lemaradás

- **Batman: Arkham Knight:** a gyári sebesség 79%-a az RTX 4080-on, 69%-a az RTX 5080-on
- **DiRT Rally 2.0:** legfeljebb 78%
- **HITMAN 3:** 60% az RTX 4080-on, 53% az RTX 5080-on
- **Cyberpunk 2077:** nagyjából a fele
- **GravityMark Vulkannal:** nagyjából a fele

Az újabb kártya több esetben is rosszabbul szerepelt. Az RTX 5080 a Blackwell generáció tagja, és a nyílt meghajtók kevesebbet hoznak ki belőle, mint a régebbi Ada generációból.

A cikk szövege százalékokat közöl, a képkockaszámok csak grafikonokon szerepelnek. Ebből tehát nem tudjuk megmondani, melyik játék fut kényelmesen játszható sebességgel.

## Ahol a nyílt meghajtók elakadnak

A sebességen kívül a hiányzó funkciók is gondot okoznak. A GravityMark OpenGL-es változata összeomlott a nyílt meghajtókkal. A Breaking Limit teszt el sem indult, kikapcsolt sugárkövetéssel sem.

A valósághű fényeket és tükröződéseket számoló sugárkövetés az NVK-ban még nem készült el. A vulkanos sugárkövetési tesztet ezért csak az NVIDIA meghajtójával lehetett lefuttatni. A Phoronix a [linuxos videokártyák korábbi összehasonlításában](/hu/articles/linux-gpu-comparison-end-of-2026/) is a gyári meghajtót használta az NVIDIA kártyáihoz.

## Remények 2027-re

A modern kártyákon egy új, Rustban írt kernelmeghajtó, a Nova válthatja majd fel a Nouveau-t. Larabel szerint ez még készül, és a felhasználók egyelőre nem tudják használni. A cikk azt reméli, hogy 2027-ben a lelkes felhasználóknak és a játékosoknak is választható lesz, és az NVK is jó sugárkövetést kap.

Egy külön projekt, az NVDRIVER nagyrészt AI-jal készült. A Phoronix [december folyamán azt is tesztelte](/hu/articles/nvdriver-ai-nvidia-kernel-driver/). Mivel vele sötétek maradtak a monitorok, ebből az összehasonlításból kimaradt.

## Mit jelent ez neked

- **Ha NVIDIA-kártyán játszol,** maradj egyelőre a gyári meghajtónál. A teljes kártyát kifizetted, a nyílt driverek pedig alig több mint a felét használják ki.
- **Irodai munkához és böngészéshez** a nyílt meghajtók is elegendők lehetnek. Előbb próbáld ki őket pendrive-ról indított rendszeren, és nézd meg a monitoraidat meg az alvó módot is.
- **Ha fontos neked a nyílt forráskód,** vásárlás előtt nézd meg az AMD és az Intel kártyáit. Azok szokásos linuxos grafikus meghajtói nyílt forráskódúak.
- **Tartsd frissen a kernelt és a Mesát,** ha a Nouveau-t használod. Ezek az eredmények a Linux 7.4-re és a Mesa 26.3-ra vonatkoznak, egy régebbi rendszer másként viselkedhet.

Forrás: [Phoronix](https://www.phoronix.com/review/nvidia-nouveau-eoy2026), [Phoronix, 3. oldal](https://www.phoronix.com/review/nvidia-nouveau-eoy2026/3), [Phoronix, 5. oldal](https://www.phoronix.com/review/nvidia-nouveau-eoy2026/5)
