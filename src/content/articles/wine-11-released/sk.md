---
title: "Wine 11.0 prináša NTSync a úplný WoW64"
description: "Rozširuje sa aj integrácia s Waylandom."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, Wine, hry]
date: 2026-01-13 18:45
---

Vyšlo Wine 11.0. OMG! Ubuntu 13. januára 2026 informoval, že nová každoročná stabilná verzia open source vrstvy na spúšťanie hier a aplikácií pre Windows na Linuxe a macOS spája tisíce zmien z vývojovej série Wine 10.x vrátane stoviek opráv pre konkrétne hry.

## Podpora NTSYNC

Wine teraz dokáže na Linuxe 6.14 a novšom využiť jadrový modul ntsync. Ten emuluje synchronizačné primitíva Windows NT priamo v jadre, čo pomáha hlavne viacvláknovým aplikáciám a hrám. Niektoré distribúcie modul predvolene nenačítajú, načítať sa dá príkazom `sudo modprobe ntsync`.

## WoW64 je hotové

Nový režim WoW64, zavedený vo Wine 9.0 na spúšťanie 32-bitových programov pre Windows bez 32-bitových linuxových knižníc, je teraz plne podporovaný a vyrovná sa starému režimu. Pribudlo mapovanie pamäte OpenGL, priechod SCSI, podpora 16-bitových aplikácií a 32-bitové prefixy. Samostatný binárny súbor wine64 zmizol, nahradil ho jediný zavádzač wine.

## Wayland a grafika

Ovládač Wayland pridáva obojsmernú podporu schránky, presúvanie myšou z aplikácií Wayland do aplikácií Wine a škálovanie kompozitorom, keď program zmení režim zobrazenia.

V grafike Wine 11 pridáva exkluzívny režim celej obrazovky a lepšie spracovanie celej obrazovky v Direct3D. Na X11 sa predvoleným rozhraním pre OpenGL stáva EGL namiesto GLX. Podporované sú API Vulkan 1.4 a cez video API Direct3D 11 je s pomocou Vulkan Video dostupné hardvérové dekódovanie H.264.

## Ďalšie zmeny

- lepšia spätná väzba pre závodné volanty a letecké joysticky
- lepšia podpora SoundFont (SF2)
- nové nástroje príkazového riadka timeout a začiatočný runas
- nový ovládač Bluetooth so službami Bluetooth Low Energy
- Mono 10.4.0 a Unicode 17.0.0
- simulácia 4K stránok pamäte na ARM64

Opravy uvedené vo vydaní sa týkajú hier a aplikácií ako Nioh 2 Complete Edition, StarCraft 2, The Witcher 2, Call of Duty: Black Ops II, Final Fantasy XI a Battle.net. Zmeny priority vlákien na Linuxe a macOS môžu vyžadovať úpravu systémového limitu nice.

## Ako ho získať

Zdrojový kód je dostupný na GitLabe projektu Wine a pre hlavné linuxové distribúcie existujú oficiálne binárne balíky. Wine prevádzkuje vlastný repozitár pre Ubuntu 22.04 LTS a novšie, balíky však môžu prísť s oneskorením. Proton od Valve, na ktorom bežia hry pre Windows na Steame, je postavený na Wine.
Písali o tom aj: https://www.winehq.org/news/2026011301

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/wine-11-0-released), 13. januára 2026
