---
title: "Používatelia Ubuntu 24.04 LTS môžu prejsť na 26.04 LTS"
description: "Canonical sprístupnil priamy upgrade na mieste, ktorý sa dá spustiť hneď alebo odložiť."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-09-29 19:45
---

Používatelia Ubuntu 24.04 LTS môžu teraz prejsť priamo na Ubuntu 26.04 LTS cez bežné nástroje na aktualizáciu. Canonical povolil priamu aktualizáciu po prvom opravnom vydaní 26.04.1, ktoré vyšlo v auguste. OMG! Ubuntu 29. septembra 2026 informoval, že používatelia môžu aktualizovať bez obchádzok cez príkazový riadok.

## Prečo sa čakalo

Ubuntu 26.04 LTS vyšlo 23. apríla 2026. Rovnako ako pri predchádzajúcich vydaniach s dlhodobou podporou Canonical ponúka prechod z LTS na LTS až po prvom opravnom vydaní. Mesiace medzi tým slúžia na opravy chýb, zmeny v balíkoch a opakované testovanie aktualizácie, aby sa počítače so starším vydaním pri prechode nepokazili.

## Ako aktualizovať

Najprv treba cez Aktualizáciu softvéru nainštalovať všetky čakajúce aktualizácie. Potom nástroj ponúkne správu, že je k dispozícii Ubuntu 26.04, s tlačidlom na aktualizáciu. Kto uprednostňuje terminál, môže spustiť `sudo do-release-upgrade`. V oboch prípadoch proces vedie grafický sprievodca. Ak je v systéme softvér mimo hlavných repozitárov Ubuntu, objaví sa otázka o cudzích balíkoch. Podľa OMG! Ubuntu je jej potvrdenie zvyčajne bezpečné.

## Zmeny, o ktorých treba vedieť

Najväčšou zmenou je, že predvolené prostredie GNOME už nebeží na X11. Po aktualizácii zostane Xorg nainštalovaný, ale na prihlasovacej obrazovke nie je relácia GNOME na Xorg. Aplikácie pre X11 naďalej fungujú cez vopred nainštalovaný XWayland. Prostredia Xfce, LXQt, Cinnamon a MATE X11 stále podporujú.

Zvýšila sa aj odporúčaná veľkosť pamäte. Podľa webu distribúcia teraz na plynulý chod odporúča 6 GB RAM, kým pri 24.04 to boli 4 GB. Systém to nevynucuje, takže aktualizácia funguje aj na počítačoch s menšou pamäťou.

Ubuntu 26.04 prináša Linux 7.0, GNOME 50, Mesa 26.0, nové aplikácie ako prehrávač videa Showtime, prepracované ikony priečinkov, vyšší výkon a aktualizované ovládače.

## Zostať na 24.04

Kto chce počkať, nemusí sa ponáhľať. Ubuntu 24.04 LTS dostáva štandardné aktualizácie do roku 2029 a Ubuntu Pro potom pridáva ďalších päť rokov bezpečnostných opráv. Pre väčšinu používateľov počítačov je však táto cesta aktualizácie teraz najjednoduchším spôsobom, ako prejsť na nové LTS.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-2604-upgrades-live-2404), 29. septembra 2026
