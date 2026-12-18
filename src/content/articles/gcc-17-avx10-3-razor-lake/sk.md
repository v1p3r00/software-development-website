---
title: "GCC 17 pridáva AVX10.3, ACEv2 a podporu procesorov Intel Razor Lake a Coral Rapids pre rok 2028"
description: "Neskoré začlenenia prinášajú do GCC 17 nové x86 rozšírenia pre AI a vektory aj -march=razorlake. Prvé stabilné GCC 17.1 sa čaká okolo marca 2027."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, open-source, kompilátory]
date: 2026-12-18 07:21
image: /articles/gcc-17-avx10-3-razor-lake/share-sk.jpg
---

GNU Compiler Collection dostala podporu niekoľkých pripravovaných rozšírení inštrukčnej sady x86 a dvoch budúcich rodín procesorov Intel. Podľa správy Phoronix zo 17. decembra 2026 boli do GCC 17 začlenené počiatočná podpora AVX10.3, druhá verzia AI Compute Extensions (ACEv2) a ciele pre procesory Intel Razor Lake a Coral Rapids. Prvé stabilné vydanie série, GCC 17.1, sa očakáva okolo marca 2027.

## Neskoro, ale podľa očakávaní

Hlavná fáza vývoja funkcií GCC 17 sa skončila v novembri. Podpora nových procesorov sa však často pridáva aj neskôr, pretože neovplyvňuje existujúce ciele a pomáha distribúciám dodať kompilátor pripravený na nové čipy. Fedora 46 by mala byť medzi prvými distribúciami s GCC 17.

## AVX10.3 a ACEv2

AVX10 je zjednotená vektorová inštrukčná sada Intelu, ktorá namiesto množstva príznakov AVX-512 používa číslované verzie. Spolu s počiatočnou podporou AVX10.3 pribudlo päť nových sád intrinsics, medzi nimi AVX10_INT4_FP4 a AVX10_CVT_BF16, a tiež USER_DOITM. Phoronix ich podrobne neopisuje.

ACEv2 je druhá verzia AI Compute Extensions. Vyvinuli ju spoločne AMD a Intel v rámci x86 Ecosystem Advisory Group, skupiny, ktorú obe firmy založili, aby platforma x86 zostala jednotná. Podľa Phoronix ACEv2:

- nadväzuje na prvé ACE s API pre zníženú presnosť,
- pridáva 4-bitové formáty a rozširuje podporu 8-bitových formátov,
- podporuje režimy FP16, FP32 a FP64.

Formáty s nízkou presnosťou, napríklad 4-bitové a 8-bitové čísla, sú kľúčové pre efektívny beh AI modelov, a preto ich obaja výrobcovia pridávajú do x86.

## Razor Lake a Coral Rapids

Razor Lake je nástupca klientskych procesorov Intel Nova Lake a očakáva sa v roku 2028. GCC ho podporuje prepínačom `-march=razorlake`. Podľa záplat ponúka rovnaké schopnosti inštrukčnej sady ako Nova Lake.

Coral Rapids je serverový procesor, ktorý nasleduje po ďalšej generácii Xeonov Diamond Rapids, takisto v roku 2028. Jeho počiatočný zoznam inštrukcií obsahuje varianty AVX-512 a AMX, APX_F, AVX10.1 a AVX10.2. Zoznam končí pri AVX10.2, takže AVX10.3 a ACEv2 v ňom nie sú. Phoronix očakáva, že prídu s nástupcom Iron Rapids. Záplaty pre Razor Lake a Coral Rapids Intel zverejnil v novembri.

## Zen 7 zatiaľ nie

Na strane AMD zatiaľ neboli zverejnené žiadne záplaty pre Zen 7 (`znver7`). GCC 17 preto pravdepodobne nebude mať samostatný cieľ pre Zen 7.

## Čo to znamená pre vývojárov

Podpora v kompilátore zvyčajne prichádza roky pred hardvérom. Keďže tieto ciele budú v GCC 17.1, linuxové distribúcie vydané v rokoch 2027 a 2028 budú vedieť od prvého dňa kompilovať optimalizovaný kód pre Razor Lake a Coral Rapids. Vývojári, ktorí pracujú na AI inferencii, matematických knižniciach a multimediálnom kóde, môžu s novými intrinsics experimentovať v emulátoroch dávno pred príchodom čipov.

## Čo bude ďalej

GCC 17 teraz prechádza fázou stabilizácie smerom k vydaniu 17.1 okolo marca 2027. LLVM a Clang zvyčajne pridávajú podobnú podporu v rovnakom období.

Zdroj: [Phoronix](https://www.phoronix.com/news/GCC-17-Adds-Razor-Lake-Coral)
