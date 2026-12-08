---
title: "Podpora Ubuntu 25.04 končí 15. januára"
description: "Pre bezpečnostné aktualizácie treba prejsť na 25.10."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-01-08 04:45
---

Podpora Ubuntu 25.04 „Plucky Puffin“ končí 15. januára 2026. OMG! Ubuntu 8. januára 2026 pripomenul, že po tomto dátume vydanie nedostane žiadne bezpečnostné záplaty, aktualizácie aplikácií ani opravy chýb.

## Čo znamená koniec podpory

Ubuntu 25.04 je priebežné vydanie. Vyšlo v apríli 2025 a ako všetky verzie mimo LTS dostávalo aktualizácie deväť mesiacov. Po skončení podpory systém naďalej naštartuje a funguje, no novo objavené bezpečnostné chyby zostanú neopravené.

Týka sa to aj softvéru tretích strán. Výrobcovia, PPA a ďalšie repozitáre APT zvyčajne po skončení podpory prestanú pre dané vydanie vydávať balíky. Canonical nakoniec presunie repozitár vydania na archívny server, čo inštaláciu balíkov cez apt sťaží.

## Cesta k aktualizácii

Používatelia by mali prejsť na Ubuntu 25.10 „Questing Quokka“. Dá sa to tlačidlom Upgrade v aplikácii Software Updater alebo príkazom `sudo do-release-upgrade` v termináli. Aktualizácia na mieste zvyčajne trvá 30 až 60 minút a OMG! Ubuntu odporúča najprv zálohovať súbory.

Na dve veci treba dať pozor:

- PPA a repozitáre tretích strán sa počas aktualizácie vypnú a potom ich treba znovu zapnúť v nástroji Software & Updates.
- GNOME 49 v Ubuntu 25.10 beží len na Waylande. Kto potrebuje reláciu X11 (Xorg), mal by zvážiť iné prostredie alebo novú inštaláciu Ubuntu 24.04 LTS.

## Krátka zastávka

Samotné Ubuntu 25.10 má podporu približne na šesť mesiacov, zhruba do júla 2026. Ďalšie vydanie s dlhodobou podporou, Ubuntu 26.04 LTS „Resolute Raccoon“, sa očakáva v apríli 2026.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/ubuntu-25-04-end-of-life), 8. januára 2026
