---
title: "EndeavourOS Triton pridáva COSMIC, končí s MATE, LXDE a i3 a prechádza na Wayland"
description: "Distribúcia založená na Archu vydala 30. decembra nový inštalačný obraz s Linuxom 7.3 a spoľahlivejším štartom na kartách NVIDIA. Staré inštalácie meniť netreba."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, open-source]
date: 2027-01-01 07:20
image: /articles/endeavouros-triton/share-sk.jpg
---

EndeavourOS, linuxová distribúcia založená na Arch Linuxe, vydala 30. decembra 2026 nový inštalačný obraz s názvom Triton. Živé prostredie v ňom spúšťa KDE Plasma na Waylande, do inštalátora pribudol desktop COSMIC a tri staršie možnosti vypadli.

Kto už EndeavourOS používa, nemusí nič preinštalovať. Bežiace systémy podľa projektu na Triton prechádzať nemusia a stačia im pravidelné aktualizácie balíkov. Zmeny sa týkajú obrazu a nových inštalácií.

## Nový výber prostredí

- **Pribudol COSMIC.** Desktop od spoločnosti System76 si možno vybrať pri inštalácii a má vlastnú prihlasovaciu obrazovku.
- **Sway nahrádza i3.** Oba sú dlaždicové správcovia okien ovládané najmä z klávesnice. Sway vychádza z princípov i3, je však určený pre Wayland.
- **MATE a LXDE sú preč.** Dôvod oznámenie neuvádza.
- **Budgie stále chýba.** V Archu sa už dodáva ako relácia pre Wayland, ktorú tím ešte nepovažuje za dosť vyspelú.

Plasma sa inštaluje iba s Waylandom a namiesto SDDM používa vlastného správcu prihlásenia. Xfce, Cinnamon a LXQt naďalej štandardne bežia na staršom systéme X11 a každé z nich si prináša potrebné balíky.

## Spoľahlivejší štart s kartami NVIDIA

Predvolená možnosť štartu má fungovať so všetkými grafickými kartami. Na hardvéri NVIDIA použije otvorené ovládače nouveau a NVK a rovnaké dostane aj nainštalovaný systém. Tým sa podľa tímu riešia problémy so štartom na počítačoch s NVIDIA.

Samostatná položka používa balík ovládačov od firmy NVIDIA v živom prostredí aj po inštalácii. Je určená pre generáciu Turing a novšie, kam patrí aj rad RTX. So staršou kartou zvoľte predvolenú možnosť.

Obraz obsahuje Linux 7.3.11, Mesa 26.3.3, ovládač NVIDIA 620.85.02 a Firefox 162.0.2.

## Opravy a známe problémy

Ručné delenie disku už správne zarovnáva oddiely na diskoch so 4K sektormi. Úložiská NVMe a MMC inštalátor rozpozná ako SSD. Opravená je aj chyba, pre ktorú v nainštalovanom systéme zostalo nesprávne rozloženie klávesnice.

Živé prostredie automaticky prispôsobí mierku displejom s vysokým rozlíšením a virtuálnym strojom. Kopírovanie medzi virtuálnym strojom a hostiteľom má pod Waylandom obmedzenia. Vo VirtualBoxe nefunguje spoločná schránka ani presúvanie myšou. Vo VMware je schránka nespoľahlivá a v QEMU so SPICE sa nedá kopírovať z virtuálneho stroja von.

Rozloženie klávesnice sa v živom prostredí neprepne samo. Prepínač je na pravej strane panela a tlačidlo má aj aplikácia Welcome.

## Čo to znamená pre vás

Wayland je novší systém, ktorý v Linuxe vykresľuje okná na obrazovku a nahrádza X11. Triton ide rovnakým smerom ako iné distribúcie, s Xfce, Cinnamonom alebo LXQt však môžete zostať pri X11.

Pred novou inštaláciou si stiahnite aktuálny obraz a v živom prostredí vyskúšajte grafickú kartu, zvuk a klávesnicu. Ak používate MATE, LXDE alebo i3, zmena inštalátora ich z vášho systému neodstráni. Arch sa aktualizuje priebežne, preto si pred väčšou aktualizáciou prečítajte jeho novinky a zálohujte súbory.

Zdroj: [EndeavourOS](https://endeavouros.com/news/new-de-and-wm-options-and-live-environment-running-wayland-this-is-triton/), [Phoronix](https://www.phoronix.com/news/EndeavourOS-Triton)
