---
title: "Rýchly linker Mold 3.1 už funguje aj na macOS a Windows, sľubuje až päťnásobné tempo"
description: "Nová verzia pridáva pre oba systémy podporu v beta stave. Pri zostavovaní Chromia je na macOS podľa projektu 1,7-krát rýchlejšia než linker od Apple."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, open-source, programming]
date: 2026-12-25 07:04
image: /articles/mold-3-1-macos-windows/share-sk.jpg
---

Linker Mold, na Linuxe známy svojou rýchlosťou, odteraz funguje aj na macOS a Windows. Verziu 3.1 s beta podporou oboch systémov predstavuje 24. decembra vývojár Rui Ueyama. Podľa poznámok k vydaniu spája prehliadač Chromium na Windows 4 až 5-krát rýchlejšie než lld-link z projektu LLVM.

Linker je nástroj, ktorý spojí preložené časti programu do jedného spustiteľného súboru. Vo veľkých projektoch sa spúšťa po každej drobnej zmene, takže pomalý linker znamená, že vývojári čakajú.

## Uvádzané rýchlosti

Čísla pochádzajú priamo od projektu:

- **macOS, Chromium:** 1,7-krát rýchlejší než ld od Apple
- **Windows, Chromium:** 4 až 5-krát rýchlejší než lld-link od LLVM
- **Windows, herný engine Godot:** 4,5-krát rýchlejší než link.exe od Microsoftu

Podľa portálu Phoronix sa na oboch nových platformách už dá zostaviť Chromium aj prekladač Clang.

## Ako ho vyskúšať

Na macOS podporuje Mold čipy Apple ARM64 aj staršie Macy s x86-64. Pri použití prekladača Clang stačí pridať voľbu `-fuse-ld=mold`. Na Windows je zatiaľ podporovaná len architektúra x86-64 a programy `mold-link.exe` a `mold-lib.exe` nahrádzajú `link.exe` a `lib.exe` od Microsoftu.

Mold 3 bol prepísaný do Rustu a verzia 3.1 sa dá nainštalovať z registra balíkov Rust príkazom `cargo install mold`. Pribudli aj hotové balíky pre Macy s ARM64 a pre linuxové systémy založené na musl, napríklad Alpine.

## Menšie ladiace údaje a nižšia spotreba pamäte

Nová voľba `--compact-debug` zmenší ladiace informácie za cenu dlhšieho spájania. Nekomprimované údaje sa pri Godote zmenšili o 33 %, pri Clangu o 31 % a pri Firefoxe o 18 %.

Aktualizovaný alokátor znižuje najvyššiu spotrebu pamäte o 8 až 14 % pri spájaní vydaní Chrome, Clang a Firefox. Mold už podporuje aj ochranu toku riadenia na ARM64 a upozorní na časti programu, do ktorých sa dá zapisovať a zároveň sa dajú spustiť, čo je bezpečnostné riziko.

Vydanie opravuje aj občasný pád pri veľkých programoch, ako je Chrome, a chybu, pre ktorú niektoré hotové programy padali hneď pri štarte.

## Čo to znamená pre vašu firmu

Rýchlejší linker nezrýchli hotový softvér. Skráti čakanie pri vývoji a čas automatických zostavení, ktorý stojí peniaze, ak za zostavovacie servery platíte po minútach.

Rozdiel pocítite najmä vo veľkých projektoch v jazykoch C, C++ alebo Rust. Pri webovej stránke či malej aplikácii bude zanedbateľný. Keďže verzie pre macOS a Windows sú v beta stave, vyskúšajte ich najprv na vývojových zostavách a porovnajte s terajším linkerom. Pri verziách pre zákazníkov zostaňte pri osvedčenom nástroji.

Zdroje: [Phoronix](https://www.phoronix.com/news/Mold-3.1-Linker), [GitHub](https://github.com/rui314/mold/releases/tag/v3.1.0)
