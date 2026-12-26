---
title: "Rust 1.101 umožňuje zvoliť veľkosť alebo rýchlosť pre každú funkciu zvlášť"
description: "Nová stabilná verzia vie z hotových programov odstrániť súkromné cesty k súborom a Cargo sťahuje závislosti cez nainštalovaný príkaz git."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, programming, rust]
date: 2026-12-26 07:31
image: /articles/rust-1-101-released/share-sk.jpg
---

Tím jazyka Rust vydal 24. decembra verziu 1.101.0. Hlavnou novinkou je možnosť riadiť optimalizáciu pre jednotlivé funkcie. Viacero nových nastavení má aj Cargo, nástroj na zostavovanie programov a správu balíkov. Jedno z nich zabráni tomu, aby sa do hotových programov dostali názvy súkromných priečinkov.

## Optimalizácia pre každú funkciu

Optimalizácia sa doteraz zvyčajne vyberala pre celý program alebo balík. Vo verzii 1.101 sa dá jedna funkcia označiť jedným z troch atribútov:

- `#[optimize(size)]` žiada menší kód
- `#[optimize(speed)]` žiada rýchlejší kód
- `#[optimize(none)]` žiada kompilátor, aby funkciu neoptimalizoval

Hodí sa to vtedy, keď má väčšina programu zostať malá, napríklad v zariadení s malou pamäťou, no jeden výpočet musí byť rýchly. Atribúty ovplyvňujú iba optimalizované zostavenia. Podľa tímu Rustu ide o odporúčania, nie o záruky, výsledok preto treba zmerať.

## Cesty k súborom môžu zostať súkromné

Skompilované programy môžu obsahovať úplné cesty k súborom z počítača, na ktorom vznikli. Tie môžu prezradiť meno používateľa alebo názov priečinka s projektom. Spôsobujú aj to, že z rovnakého zdrojového kódu vzniknú na dvoch počítačoch rozdielne súbory.

Nové nastavenie `trim-paths` v Cargu tieto absolútne cesty z výstupu odstráni. Určuje sa pre každý profil zostavenia, napríklad `trim-paths = "object"` v časti `[profile.release]`. Podľa oznámenia pomáha súkromiu aj reprodukovateľným zostaveniam, pri ktorých si každý môže overiť, že program naozaj vznikol zo zverejneného zdrojového kódu.

## Ďalšie zmeny v Cargu

Nové nastavenie `build.profile` určuje predvolený profil pre väčšinu príkazov na zostavenie a `install.profile` robí to isté pre `cargo install`.

Mení sa aj sťahovanie závislostí z repozitárov git. Cargo predvolene používa program `git` nainštalovaný v počítači a v prípade potreby sa vráti k vstavanej podpore. Ak by to spôsobovalo problémy, pôvodné správanie obnoví `net.git-fetch-with-cli=false`.

## Novinky v štandardnej knižnici

Nový typ `SyncView<T>` pomáha, keď treba medzi vláknami zdieľať dáta, ktorých typ to bežne nedovoľuje. Prístup povolí len tam, kde kompilátor vie dokázať, že dáta nepoužíva nikto iný, takže počas behu programu netreba zámok.

Stabilných je aj niekoľko menších funkcií, napríklad `Vec::try_remove`, `String::into_chars` a `split_once` pre rezy. Vo Windows pribudla možnosť riadiť dedenie popisovačov pri spúšťaní iného programu.

## Ako aktualizovať

Ak máte Rust nainštalovaný cez rustup, stačí jeden príkaz:

`rustup update stable`

## Čo to znamená pre vašu firmu

Ak vaša firma dodáva softvér v Ruste, pozrite sa najprv na `trim-paths`. Je to malé nastavenie, ktoré môže zabrániť tomu, aby sa k zákazníkom dostali interné mená používateľov a názvy priečinkov.

Zmenu v sťahovaní cez git otestujte na serveroch, ktoré zostavujú vaše programy. Minimálne kontajnerové obrazy nemusia obsahovať program `git` a inak sa môžu správať aj prihlasovacie nastavenia. Atribúty optimalizácie používajte iba tam, kde meranie ukáže problém, a potom merajte znova.

Zdroje: [Blog jazyka Rust](https://blog.rust-lang.org/2026/12/24/Rust-1.101.0/), [Phoronix](https://www.phoronix.com/news/Rust-1.101)
