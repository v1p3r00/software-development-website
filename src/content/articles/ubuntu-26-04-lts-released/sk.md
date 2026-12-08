---
title: "Vyšlo Ubuntu 26.04 LTS s GNOME 50 a Linuxom 7.0"
description: "Resolute Raccoon je prvé LTS vydanie bez relácie Xorg."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-04-23 19:45
---

Canonical vydal Ubuntu 26.04 LTS s kódovým názvom Resolute Raccoon. Nové vydanie s dlhodobou podporou prichádza s jadrom Linux 7.0 a GNOME 50 a je prvým vydaním Ubuntu bez desktopovej relácie Xorg. OMG! Ubuntu o vydaní informoval 23. apríla 2026.

## Len Wayland

GNOME 50 už neobsahuje desktop X11, takže Ubuntu 26.04 beží len na Waylande. Staršie aplikácie X11 fungujú cez XWayland a ich škálovanie na Waylande sa zlepšilo. Premenlivá obnovovacia frekvencia (VRR) je na podporovaných displejoch zapnutá predvolene a vzdialená plocha má teraz akceleráciu GPU.

Pod kapotou sú ovládače Mesa 26.0 a ovládač Nvidia je predvolene zo série 595. ROCm a CUDA sú dostupné v repozitároch Ubuntu, čo uľahčuje nastavenie výpočtov na GPU a nástrojov AI. Pribudla aj podpora hardvéru SpaceMIT RISC-V.

## Nové a nahradené aplikácie

Zmenilo sa viacero predvolených aplikácií:

- Showtime nahrádza Totem ako prehrávač videa
- Resources nahrádza GNOME System Monitor
- Document Viewer dostáva nástroje na kreslenie perom a voľný text
- App Center už spravuje aj balíky Deb
- Security Center pridáva nastavenia šifrovaných inštalácií a ukazuje stav Ubuntu Pro
- nový panel telemetrie ovláda odosielanie údajov Ubuntu Insights

Nástroj Software & Updates bol odstránený, takže už neexistuje grafické rozhranie na správu PPA, repozitárov či ovládačov. Sudo teraz pri písaní hesla zobrazuje hviezdičky. Aplikácia Súbory je rýchlejšia, ikony priečinkov sú nové a Ubuntu Dock už nie je priehľadný.

## Podpora a požiadavky

Ako vydanie LTS dostane 26.04 najmenej päť rokov aktualizácií a Ubuntu Pro pridáva ďalších päť rokov bezpečnostnej podpory. Canonical odporúča dvojjadrový procesor s 2 GHz, 6 GB RAM a 25 GB voľného miesta na disku, funguje však aj so 4 GB RAM. 64-bitové desktopové ISO má teraz viac ako 6 GB. K dispozícii sú aj obrazy pre ARM64, Raspberry Pi a Windows Subsystem for Linux.

## Ako aktualizovať

Používatelia Ubuntu 25.10 dostanú ponuku na aktualizáciu v najbližších dňoch. Pre Ubuntu 24.04 LTS sa priama aktualizácia otvorí s Ubuntu 26.04.1, prvým opravným vydaním. Dovtedy OMG! Ubuntu odporúča čistú inštaláciu tým, ktorí nechcú čakať.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/ubuntu-26-04-lts-released), 23. apríla 2026
