---
title: "Linux 7.1 prináša prepísaný ovládač NTFS"
description: "Pridáva aj stav batérie na Apple Silicon a opravu zvuku na Steam Deck OLED."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, jadro]
date: 2026-06-14 23:45
---

Linus Torvalds vydal Linux 7.1 a jednou z jeho významných noviniek je nový ovládač NTFS, ktorý dokáže zapisovať na disky naformátované vo Windows. OMG! Ubuntu 14. júna 2026 informoval o vydaní, ktoré tiež zlepšuje správu napájania AMD, predvolene zapína Intel FRED a odstraňuje viac než 140-tisíc riadkov starého kódu.

## Nový ovládač NTFS

Nový voliteľný ovládač NTFS pochádza z dielne Namjae Jeon, odkiaľ je aj ovládač exFAT v jadre. Prestavuje starý ovládač NTFS jadra, ktorý vedel len čítať, a pridáva podporu zápisu, operácie so súbormi založené na iomap a nástroje na opravu poškodených diskov. Zapína sa voľbou v Kconfig.

Predvoleným zatiaľ zostáva ovládač ntfs3, ktorý do Linuxu 5.15 prispela firma Paragon Software. Podľa OMG! Ubuntu to tak nemusí byť dlho. Podpora NTFS je dôležitá pre každého, kto má na počítači aj Windows alebo používa externé disky naformátované vo Windows.

## Procesory a napájanie

- **AMD:** Dynamic EPP v ovládači amd-pstate prepína profily napájania podľa toho, či je notebook na sieti alebo na batérii. Predvolene je vypnutý a zapína sa parametrom `amd_pstate.dynamic_epp=1`. Ovládač NPU AMDXDNA dostal dotazy na pamäť a hlásenie spotreby.
- **Intel:** FRED, nový spôsob spracovania prerušení a výnimiek, je na podporovanom hardvéri teraz predvolene zapnutý. Phoronix nameral zrýchlenie o 4 až 7 percent v testoch zvukových pracovných staníc.
- **Apple Silicon:** Nový ovládač macsmc-power hlási stav batérie a nabíjačky a podporuje limity nabíjania.

## Súborové systémy a úložiská

EXT4 dostáva opravy a prípravu na prechod na iomap. exFAT získava predalokáciu cez `fallocate()`. io_uring dostáva podporu BPF, ublk zero-copy I/O a funkcia vypnutia v Btrfs je teraz stabilná.

## Hardvér a hry

Zvuk na Steam Decku OLED teraz funguje v hlavnom jadre. Nové ovládače pokrývajú ventilátory Lenovo Yoga, ovládač Legion Go a ďalšie senzory ASUS, ako aj nástroje Rock Band a DJ Hero. Staršie APU AMD radu A a E z obdobia Kaveri prechádzajú na ovládač amdgpu, čo im prináša podporu RADV Vulkan.

## Upratovanie

Linux 7.1 odstraňuje ISDN, rádioamatérsky protokol AX.25, UDP-Lite, CAIF, Bluetooth CMTP, podporu zbernicovej myši a niektoré staršie sieťové ovládače. Podpora procesorov Intel 486 sa postupne ruší. Menej starého kódu znamená menej údržby a menej cieľov pre automatizované hlásenia chýb. Minimálna verzia Rustu stúpa na 1.85.0.

Vývojové zostavenia Ubuntu 26.10 by mali Linux 7.1 dostať v najbližších týždňoch.

Písali o tom aj: [LWN.net](https://lwn.net/Articles/1067250/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/linux-7-1-kernel-features), 14. júna 2026
