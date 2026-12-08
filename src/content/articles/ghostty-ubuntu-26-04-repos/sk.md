---
title: "Terminál Ghostty sa dostal do repozitárov Ubuntu"
description: "Používatelia Ubuntu 26.04 si GPU-akcelerovaný terminál nainštalujú cez apt."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, open source, vývojárske nástroje]
date: 2026-04-10 18:45
---

Ghostty, rýchly open source emulátor terminálu, ktorého autorom je Mitchell Hashimoto, je teraz zabalený v oficiálnych repozitároch Ubuntu 26.04 LTS. Je to prvýkrát, čo je aplikácia dostupná priamo z archívu Ubuntu. OMG! Ubuntu o tom informoval 10. apríla 2026.

## Ako ho nainštalovať

Na Ubuntu 26.04 LTS sa Ghostty dá nainštalovať príkazom `sudo apt install ghostty` alebo nájsť v App Center. Zabalená verzia je Ghostty 1.3.0 v časti universe. Nejde o najnovšie vydanie.

Keďže universe udržiava komunita, Canonical pre Ghostty nesľubuje priebežné aktualizácie. Predplatitelia Ubuntu Pro však dostávajú bezpečnostné pokrytie aj pre balíky z universe. Doteraz museli používatelia Ubuntu inštalovať Ghostty z komunitného PPA, samostatných balíkov Deb alebo ako Snap.

## Čo je Ghostty

Ghostty sa sám opisuje ako rýchly open source emulátor terminálu pre macOS a Linux. Ghostty bol spustený v decembri 2024 a podľa OMG! Ubuntu ho dnes používajú milióny ľudí. Je napísaný v jazyku Zig.

Na rozdiel od mnohých multiplatformových terminálov používa Ghostty na každej platforme natívne rozhranie. Na macOS je postavený na Swifte a systémových API, na Linuxe používa GTK4 a libadwaita a funguje na Waylande. Jeho web uvádza, že spája natívne rozhranie platformy a akceleráciu GPU.

Medzi funkcie patria okná, karty, rozdelené zobrazenia, profily, farebné témy, ligatúry písma, správne zobrazenie zložitých emoji vďaka zoskupovaniu grafém a podpora grafického protokolu Kitty, ktorý umožňuje nástrojom príkazového riadka zobrazovať obrázky v termináli. Nastavenia sa robia v obyčajnom textovom súbore.

## Na čo pamätať

Vykresľovanie s akceleráciou GPU robí Ghostty na modernom hardvéri rýchlym, na slabších počítačoch alebo vo virtuálnych strojoch bez dobrej podpory grafiky však môže byť obmedzením. Ubuntu 26.04 LTS si ako predvolený terminál ponecháva Ptyxis, takže Ghostty je voliteľný doplnok, nie náhrada.

## Prečo na tom záleží

Prítomnosť v oficiálnych repozitároch uľahčuje používateľom Ubuntu inštaláciu Ghostty a ukazuje, ako rýchlo si terminál od verejného spustenia pred necelými dvoma rokmi získal priaznivcov.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/ghostty-terminal-ubuntu-26-04-apt-install), 10. apríla 2026
