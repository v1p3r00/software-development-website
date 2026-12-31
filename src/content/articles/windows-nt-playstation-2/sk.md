---
title: "Windows NT 4.0 beží na PlayStation 2 vďaka hobby projektu"
description: "Vlastný firmvér predstavuje konzolu ako starú pracovnú stanicu MIPS. Spustí sa na nej DOOM aj Word a kód podľa blogu napísala AI."
cover: "/images/library/lib-retro-computer-2/cover.webp"
coverAlt: "Domáci počítač ZX Spectrum s príslušenstvom"
coverCredit: "Foto: Marcin Wichary from San Francisco, U.S.A. / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZX_Spectrum_and_peripherals_(2190356060).jpg"
tags: [it-správy, modding, retro]
date: 2026-12-31 07:20
image: /articles/windows-nt-playstation-2/share-sk.jpg
---

Na konzole Sony PlayStation 2 sa podarilo nainštalovať Windows NT 4.0 Workstation, firemný systém Microsoftu z 90. rokov. Projekt aj so zdrojovým kódom a dlhým technickým opisom je od 29. decembra 2026 zverejnený na blogu, ktorý píše Ricardo Gomes da Silva. O deň neskôr o ňom písal Hackaday.

[Oficiálne video projektu: inštalácia Windows NT 4.0 na PlayStation 2](https://www.youtube.com/watch?v=hkyXhITYosA)

Konzola sa dostane až na pracovnú plochu, pripojí sa k sieti, prehráva zvuk a pracuje s USB klávesnicou a myšou. Na snímkach obrazovky je stará verzia programu Microsoft Word, na videu beží DOOM.

## Prečo je to vôbec možné

Windows NT nebol viazaný na procesory Intel. Microsoft ho vydal aj pre iné rodiny čipov vrátane MIPS. Na architektúre MIPS je založený aj hlavný procesor PS2 s názvom Emotion Engine.

Zhoda je len čiastočná. Čipu v PS2 chýba niekoľko inštrukcií, s ktorými NT počíta, a inak pracuje s prerušeniami aj s desatinnými číslami. Projekt tieto rozdiely obchádza. Používa napríklad emulátor, ktorý zasiahne iba vtedy, keď narazí na chýbajúcu inštrukciu. Všetko ostatné beží priamo na čipe.

Úlohu BIOS-u plní vlastný firmvér ps2arc. Windowsu predstavuje konzolu ako pracovnú stanicu MIPS, takže sa z pôvodného obrazu disku dá spustiť inštalátor od Microsoftu. Časti jadra Windowsu sa potom menia v pamäti, a preto je podporovaná iba jedna konkrétna verzia NT 4.0 Workstation.

## Pomalé úložisko, málo pamäte

PS2 má 32 MB pamäte. Windows je uložený na virtuálnom disku s veľkosťou 512 MB alebo 1 GB, čo je v skutočnosti súbor na USB kľúči. Konzola má iba USB 1.1, takže namerané rýchlosti sú približne 860 KB za sekundu pri čítaní a 750 KB za sekundu pri zápise.

Grafická akcelerácia chýba. Obraz sa pripraví v hlavnej pamäti a 60-krát za sekundu sa pošle grafickému čipu. Hry musia byť skompilované pre MIPS, bežné programy pre PC z tých čias sa teda nespustia. K projektu patria vhodné verzie hier DOOM, Wolfenstein 3D, Duke Nukem 3D a Quake.

## Kód od AI, test na jedinej konzole

Text na blogu otvorene uvádza, že firmvér a softvér napísala AI a že pri hľadaní chýb pomáhal Claude. Nápad a text na blogu pochádzajú od človeka.

Microsoft ani Sony projekt nepodporujú. Vyskúšaný je iba na jedinej konzole, tenkom modeli SCPH-90006. Príspevok označuje výsledok za „dosť dobrý“, ďalší vývoj nesľubuje a varuje pred pripojením systému na internet. K otázke, aký má projekt zmysel, sa v ňom píše, že žiadny.

Nejde o prvý počítačový systém na PS2. Hackaday pripomína, že Linux tam bol skôr. Z rovnakej dielne pochádza aj port programovacieho jazyka Go na túto konzolu z roku 2025.

## Čo to znamená pre vás

Projekt je určený ľuďom, ktorých baví starý hardvér. Potrebujete PS2, na ktorej už fungujú amatérske programy, USB kľúč a platnú kópiu správnej verzie NT. Ak chcete Windows NT iba znova vidieť, virtuálny počítač na bežnom PC je oveľa jednoduchší. Pre vývojárov je najcennejší samotný text na blogu, pretože krok za krokom ukazuje, ako veľmi operačný systém závisí od drobných vlastností procesora.

Zdroj: [Ricardo Gomes da Silva](https://rgsilva.com/blog/ps2-nt/), [Hackaday](https://hackaday.com/2026/12/30/can-you-imagine-a-more-exciting-ps2-game-than-windows-nt/)
