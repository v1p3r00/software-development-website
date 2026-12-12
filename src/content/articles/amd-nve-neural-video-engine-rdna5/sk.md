---
title: "AMD začína v Linuxe podporovať NVE, nový neurónový video engine pravdepodobne pre RDNA5"
description: "Nové záplaty AMDGPU pridávajú blok NVE (Neural Video Engine), ktorý môže v grafikách RDNA5 nahradiť VCN. Podporuje kódovanie a dekódovanie AV1, HEVC a H.264."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Grafická karta pre stolový počítač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-správy, hardvér, amd, linux]
date: 2026-12-12 07:13
image: /articles/amd-nve-neural-video-engine-rdna5/share-sk.jpg
---

AMD začalo do svojho open source grafického ovládača pre Linux pridávať podporu nového video hardvérového bloku. Záplaty odoslané tento týždeň na posúdenie prinášajú do jadrového ovládača AMDGPU základnú podporu pre NVE, teda Neural Video Engine. O záplatách informoval vo štvrtok 10. decembra web Phoronix, podľa ktorého je blok s veľkou pravdepodobnosťou určený pre ďalšiu generáciu grafických čipov AMD, v ovládači označenú ako GFX13, ktorá by sa mala predávať pod názvom RDNA5. AMD produkty RDNA5 zatiaľ neohlásilo a o NVE verejne nič nepovedalo.

## Čo ukazujú záplaty

Nový kód zapína dve verzie bloku, NVE 0.5 a NVE 0.5.1. Vlastné popisy AMD ho nazývajú „multimediálnym enginom“ (multimedia engine). Podľa Phoronixu pokrývajú podporované kodeky bežné moderné formáty. Pri dekódovaní NVE zvláda H.264 (MPEG-4 AVC), HEVC, JPEG, VP9 a AV1, pri kódovaní AV1, HEVC a H.264. Odkazy na novšie kodeky AV2 či H.266/VVC v tomto prvom kole kódu nie sú.

Blok pokrýva aj spracovanie JPEG a následné spracovanie videa (VPP). Phoronix si v kóde všimol položku „VPP_ML“, ktorá by mohla znamenať následné spracovanie pomocou strojového učenia, to však nie je potvrdené. Záplaty odkazujú aj na SMU15, jednotku správy systému, ktorá podľa predpokladov patrí k hardvéru GFX13.

V prvej správe Phoronix predpokladal, že N znamená „New“ alebo „Next“. Neskôr text opravil: „NVE znamená Neural Video Engine“ (NVE stands for the Neural Video Engine). Záplata pochádza od inžiniera AMD, kód teda poslala priamo firma.

## Nástupca VCN

AMD od APU Raven Ridge a Picasso používa na kódovanie a dekódovanie videa blok Video Core Next (VCN). Ten nahradil starší dekodér UVD a enkodér VCE. Pre GFX13 sa zatiaľ neobjavili záplaty VCN 6.0, preto Phoronix očakáva, že v čipoch RDNA5 prevezme úlohu VCN práve NVE. Nový názov zvyčajne znamená viac než drobnú revíziu a slovo „Neural“ naznačuje, že hardvér počíta aj so spracovaním videa pomocou AI a strojového učenia. AMD nepovedalo, čo to bude znamenať v praxi, napríklad pri upscalingu, odstraňovaní šumu alebo kvalite kódovania.

Práca na NVE nadväzuje na prvé grafické záplaty GFX13, ktoré 9. novembra poslal správca ovládača AMD Alex Deucher. Séria ôsmich záplat pridala viac ako 12 600 riadkov kódu pre GFX 13.0.1 a 13.0.4. Pre tú istú generáciu AMD poslalo aj záplaty Display Core Next 6 (DCN6) pre obrazovú časť.

## Kedy sa dostane do jadra

Záplaty NVE teraz čakajú na posúdenie v e-mailovej konferencii. Do Linuxu 7.5 sa pravdepodobne nedostanú a najskôr ich prinesie Linux 7.6. Zodpovedá to bežnej praxi AMD, ktoré podporu ovládačov posiela do jadra mesiace pred uvedením nového hardvéru, aby linuxové distribúcie zvládali karty už pri ich uvedení na trh.

## Čo to znamená pre vás

Pre používateľov Linuxu je skorá práca dobrou správou. Ak AMD udrží toto tempo, karty RDNA5 by mohli krátko po vydaní fungovať s open source ovládačmi aj s hardvérovou akceleráciou videa. Ak video kódujete alebo streamujete, kódovanie AV1 zostáva, čo prinesie časť „Neural“, však zatiaľ nie je známe. Záplaty zatiaľ hlavne potvrdzujú, že AMD pripravuje pre svoje ďalšie GPU prepracovaný video engine.

Zdroj: [Phoronix](https://www.phoronix.com/news/AMDGPU-Linux-Enabling-NVE), [Phoronix (záplaty GFX13)](https://www.phoronix.com/news/AMDGPU-Patches-GFX13), [TechPowerUp](https://www.techpowerup.com/354637/amds-rdna-5-inches-closer-as-gfx13-support-lands-in-linux-driver-patches)
