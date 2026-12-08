---
title: "Softvér BenQ Display Pilot 2 má verziu pre Linux"
description: "Nástroj bol doteraz dostupný pre Windows a macOS."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Herný monitor zobrazujúci testovací obrazec"
coverCredit: "Foto: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-správy, hardvér, monitory]
date: 2026-03-22 04:45
---

BenQ Display Pilot 2, sprievodný softvér k monitorom firmy určeným pre programátorov, má verziu pre Linux. OMG! Ubuntu na ňu upozornil 22. marca 2026. BenQ vydal linuxovú verziu koncom roka 2025 a aktuálna verzia 1.1.0 je len druhým vydaním od decembra 2025.

## Čo dokáže

Display Pilot 2 umožňuje ovládať funkcie monitora z pracovnej plochy namiesto ponuky na obrazovke. Na Linuxe si používatelia môžu priradiť ľubovoľné akcie k tlačidlám monitora na programovanie a prehliadač. Nastaviť môžu aj zadné podsvietenie MoonHalo vrátane jasu, farebnej teploty a svetelných režimov.

## Podporované monitory

Linuxová verzia funguje výhradne s radom RD od BenQ pre programátorov:

- RD240Q (24 palcov)
- RD280U, RD280UA a RD280UG (28 palcov)
- RD320U a RD320UA (32 palcov)

Verzie Display Pilot 2 pre Windows a macOS podporujú aj iné rady monitorov BenQ.

## Distribúcie a Wayland

BenQ dodáva linuxovú verziu ako AppImage zo svojej stránky na stiahnutie, takže nezávisí od konkrétneho formátu balíkov. Oficiálne firma podporuje Ubuntu 24.04.2 LTS s GNOME 46 pod X11.

Väčšina moderných prostredí dnes predvolene používa Wayland. Podľa OMG! Ubuntu sa aplikácia dá použiť aj tam, ak sa spustí v režime kompatibility s X11 cez prepínač -platform xcb alebo premennú prostredia QT_QPA_PLATFORM=xcb, hoci niektorí používatelia hlásili problémy.

## Zriedkavý krok výrobcu monitorov

Výrobcovia monitorov len zriedka vydávajú ovládací softvér pre Linux, takže používatelia Linuxu sa väčšinou musia uspokojiť s ponukou na obrazovke alebo nástrojmi tretích strán, ako je ddcutil. OMG! Ubuntu, ktorý softvér pre chýbajúci kompatibilný monitor netestoval, poznamenal, že linuxová verzia existuje preto, že sa ju BenQ rozhodol vytvoriť.

## Prečo je to dôležité

BenQ ponúka rad RD vývojárom a mnohí vývojári používajú Linux, takže linuxová verzia dáva zmysel. Úzka podpora monitorov a požiadavka na X11 ukazujú, že ide o ranú snahu. OMG! Ubuntu vyzval používateľov, aby BenQ posielali spätnú väzbu, pretože záujem používateľov zvyšuje šancu na ďalšie verzie.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/benq-display-pilot-2-linux), 22. marca 2026
