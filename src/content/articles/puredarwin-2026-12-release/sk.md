---
title: "PureDarwin 2026.12 je prvé vydanie projektu po ôsmich rokoch"
description: "Komunitný systém postavený na otvorenom kóde Darwin 25.5 od Apple sa vracia s pracovným prostredím Wayland, GPU ovládačmi z Linuxu a obrazmi pre x86_64 a ARM."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Notebook otvorený na servis"
coverCredit: "Foto: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-správy, open source, operačné systémy]
date: 2026-12-17 07:18
image: /articles/puredarwin-2026-12-release/share-sk.jpg
---

PureDarwin, komunitný operačný systém postavený z otvorených častí systému macOS od Apple, vydal prvú verziu po ôsmich rokoch. Vydanie 2026.12 s prezývkou „A Fresh Start“ projekt oznámil v nedeľu 13. decembra na svojom webe. Obsahuje inštalačné obrazy pre počítače x86_64, virtuálne stroje a niekoľko zariadení ARM.

Darwin je otvorené jadro, ktoré Apple zverejňuje pod macOS: kernel XNU a základné používateľské prostredie. Sám osebe nikdy nebol použiteľným desktopovým systémom. PureDarwin sa ho snaží takým urobiť.

## Čo vydanie obsahuje

Nová verzia vychádza z Darwinu 25.5, teda kódu za macOS 26.5. Podľa [poznámok k vydaniu](https://puredarwin.org/news/PureDarwin-2026-12-A-Fresh-Start.html) programy v systéme stále vidia macOS 26.5, projekt však používa vlastné číslovanie podľa roka a mesiaca, aby opravy ako plánovaná 2026.12.1 nezáviseli od zverejňovania zdrojového kódu zo strany Apple.

Hlavné zmeny podľa projektu:

- Na zostavenie systému už netreba Apple SDK. Build si vlastné SDK poskladá z otvorených hlavičkových súborov, takže stačí počítač s Linuxom a Nix.
- Pracovné prostredie Wayland postavené na kompozitore neuswc a Finder s kontextovými ponukami, kopírovaním na pozadí a ikonami na ploche.
- GPU ovládače prenesené z Linuxu: amdgpu, Intel i915 a Nouveau. Ovládač NVIDIA R580 funguje na kartách Maxwell, Pascal a Volta.
- Wi-Fi cez ovládače z FreeBSD. Podľa Phoronixu táto vrstva stavia na kóde sieťovej kompatibility s FreeBSD zo systému Haiku a podpora linuxových ovládačov na LinuxKPI z FreeBSD.
- Niektoré neupravené programy pre macOS, napríklad Firefox, sa dajú spustiť.

Samostatný režim pdlinux spúšťa PureDarwin nad linuxovým jadrom. Projekt uvádza, že sa v ňom dá prihlásiť do Steamu a Microsoft Word otvorí okno a ponuky, vykresľovanie obsahu Wordu a grafika Metal sú však ešte rozpracované.

## Podpora hardvéru a obmedzenia

Vydanie je určené pre počítače x86_64, virtuálne stroje QEMU a Lenovo ThinkPad X13s so Snapdragonom 8cx Gen 3. Práca na doskách NVIDIA Jetson TX1 a Orange Pi Zero 3 a 4 je menej pokročilá. Podpora Apple Silicon v tomto vydaní chýba.

Prvé testy ukazujú nedostatky. Michael Larabel z Phoronixu skúšal obrazy na niekoľkých systémoch AMD vo svojom laboratóriu a ani na jednom sa nedokončilo spustenie cez UEFI. Projekt sám píše, že ovládače hardvéru treba doladiť na ďalších strojoch, a podporu spánku a batérie notebookov plánuje pre vydanie 2027.1.

## Pozadie

PureDarwin bol roky nečinný. Plánované vydanie 20.5 nikdy nevyšlo a zostalo len vývojovým obrazom. Nový príspevok vymenúva malú skupinu prispievateľov, ktorí pracovali na kompatibilite, portoch pre Qualcomm a balíčkoch pre Nix, a tiež skorších správcov projektu.

## Čo to znamená pre vás

- Pre väčšinu používateľov ide o zaujímavosť a experiment, nie o systém na každodennú prácu. Vyskúšajte ho najprv vo virtuálnom stroji.
- Vývojári so záujmom o vnútro XNU dostávajú zostaviteľné prostredie Darwin, na ktoré netreba Mac ani Apple SDK.
- Najdôležitejšia je práca na ovládačoch prevzatých z Linuxu a FreeBSD. Od nej závisí, či PureDarwin pobeží na bežných počítačoch.

Zdroj: [Phoronix](https://www.phoronix.com/news/PureDarwin-2026.12), [PureDarwin](https://puredarwin.org/news/PureDarwin-2026-12-A-Fresh-Start.html)
