---
title: "Nvidia vydala SDK na neurálnu kompresiu textúr pre Arm64"
description: "Nvidia uvádza až o 85 percent nižšiu spotrebu VRAM, ešte pred notebookmi RTX Spark."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, hardvér, grafika, vývoj hier]
date: 2026-08-06 13:45
---

Nvidia vydala RTX Neural Texture Compression (NTC) SDK pre Arm64. Doteraz bola sada nástrojov pre vývojárov dostupná iba pre Windows 11 na počítačoch x86. Wccftech o aktualizácii informoval 6. augusta 2026 a spojil ju s RTX Spark, čipom Nvidie na báze Arm pre notebooky s Windows, ktorý sa čaká neskôr v tomto roku. Nvidia vydala aj prvý grafický ovládač pre Windows 11 Arm64.

## Čo robí neurónová kompresia textúr

Textúry, teda obrázky natiahnuté na 3D modely, zaberajú v moderných hrách väčšinu videopamäte. Ukladajú sa vo formátoch blokovej kompresie, ktoré grafické karty používajú celé desaťročia. NTC ich nahrádza malými neurónovými sieťami natrénovanými pre každý materiál. Keď hra textúru potrebuje, GPU ju za chodu dekóduje pomocou svojho hardvéru pre AI.

Výsledkom sú oveľa menšie súbory. Podľa Nvidie dokáže NTC uložiť dve ďalšie úrovne detailov, teda 16-krát viac texelov, pri približne rovnakých nárokoch na úložisko ako bežná kompresia. Na ukážke v prvej polovici roka 2026 Nvidia predviedla úsporu videopamäte, ktorú Wccftech opísal ako pôsobivých 85 percent. Jedna z implementácií trénuje kompresiu pre každý materiál v rozlíšení až 8 192 x 8 192 pixelov. Kompresia 4K materiálu s deviatimi kanálmi trvá na RTX 4090 od 1 do 15 minút.

## Prečo záleží na Arm64

RTX Spark je vstup Nvidie do notebookov s Windows na Arm, ktorý spája procesorové jadrá Arm s grafickou jednotkou RTX. Vývojári hier, ktorí ho chcú podporiť, potrebujú nástroje a knižnice bežiace na Arm64. Port NTC SDK je jedným z krokov, ktoré dávajú vývojárom rovnakú sadu nástrojov na oboch architektúrach. Zdrojový kód a ukážky sú zverejnené v repozitári RTXNTC od Nvidie na GitHube.

Wccftech upozornil aj na jeden paradox. RTX Spark používa zjednotenú pamäť, až 128 GB LPDDR5X zdieľaných medzi CPU a GPU, takže videopamäte má menší nedostatok ako bežné herné notebooky. Hlavný prínos NTC sa preto môže viac prejaviť na stolových kartách s obmedzenou VRAM.

## V hrách zatiaľ nie

NTC bolo prvýkrát ukázané v roku 2023, no zatiaľ ho nepoužíva žiadna hra. Technológia existuje iba v ukážkach a demách. Aby niečo zmenila, vývojári ju musia zabudovať do svojich enginov a postupov tvorby obsahu a hráči potrebujú hardvér, ktorý neurónové textúry dekóduje dostatočne rýchlo bez poklesu snímkovej frekvencie. Nvidia nezverejnila údaje o snímkovej frekvencii pre NTC na Arm64.

## Čo príde ďalej

S notebookmi RTX Spark plánovanými na neskorší termín v roku 2026 Nvidia postupne pripravuje svoj softvér pre Windows na Arm. Či sa neurónové textúry stanú bežnou súčasťou hier, bude závisieť od toho, či ich prevezmú veľké enginy a podporia aj iní výrobcovia GPU.

Písali o tom aj [TechPowerUp](https://www.techpowerup.com/351402/nvidia-neural-texture-compression-now-runs-on-rtx-spark).

Zdroj: [Wccftech](https://wccftech.com/nvidia-rtx-neural-texture-compression-sdk-arm64/), 6. augusta 2026
