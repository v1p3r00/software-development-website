---
title: "AppManager uľahčuje inštaláciu AppImage na Ubuntu"
description: "Aplikácia v GTK4 ich pripája cez uruntime, takže netreba libfuse2t64."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, aplikácie, open source]
date: 2026-07-15 02:15
---

AppManager je nový nástroj s otvoreným kódom, vďaka ktorému sa aplikácie AppImage v Linuxe správajú skôr ako aplikácie na Macu. OMG! Ubuntu ho predstavil 14. júla 2026 a označil ho za jednoduchý spôsob, ako inštalovať, aktualizovať a odstraňovať AppImage v Ubuntu a vo väčšine ďalších desktopových distribúcií. Projekt pochádza z dielne pod prezývkou kem-a (Arnis K) a je dostupný na GitHube ako kem-a/AppManager.

## Aký problém rieši

AppImage je obľúbený spôsob, ako šíriť linuxový softvér ako jediný súbor, ktorý beží bez inštalácie. Pohodlie má však svoju cenu. Stiahnutý AppImage sa neobjaví v ponuke aplikácií, nemá ikonu, sám sa neaktualizuje a ľahko sa stratí v priečinku Stiahnuté. Novšie vydania Ubuntu navyše už neobsahujú FUSE 2, ktoré mnohé AppImage potrebujú na spustenie, takže používatelia často musia ručne inštalovať balík libfuse2t64.

## Ako AppManager funguje

AppManager je aplikácia postavená na GTK4 a libadwaita. Po dvojkliku na súbor .AppImage sa otvorí okno v štýle macOS: stačí presunúť ikonu aplikácie na priečinok Applications a inštalácia je hotová. Súbor sa presunie do ~/Applications alebo do iného zvoleného priečinka a vytvorí sa spúšťač aj položka v ponuke.

Podľa OMG! Ubuntu nástroj ponúka aj:

- Spúšťanie AppImage bez FUSE 2 pomocou uruntime, alternatívneho prostredia pre AppImage.
- Podporu AppImage na báze SquashFS aj DwarFS.
- Import existujúcich AppImage jednotlivo alebo z celého priečinka.
- Nastavenia pre každú aplikáciu: argumenty príkazového riadka, prenosné priečinky home a config, $PATH, premenné prostredia, ikony a kľúčové slová spúšťača.
- Kontrolu aktualizácií z vydaní na GitHube alebo GitLabe, podľa potreby aj podľa plánu, s rozdielovými aktualizáciami zsync, ak ich aplikácia podporuje.
- Možnosť rozbaliť obsah aplikácie pre potenciálne rýchlejšie spúšťanie za cenu miesta na disku. Podľa OMG! Ubuntu sa tento krok nedá ľahko vrátiť.
- Pribalený nástroj pre príkazový riadok na inštaláciu a aktualizácie.

Odinštalovanie znamená vybrať aplikáciu v AppManageri a kliknúť na „remove“.

## Kam zapadá

OMG! Ubuntu testoval AppManager v Ubuntu 26.04 LTS. Podľa stránky projektu by mal fungovať takmer v každej desktopovej distribúcii Linuxu vrátane starších. Konkuruje nástrojom ako Gear Lever a AppImageLauncher. Hlavný rozdiel je podľa recenzie v tom, že AppManager FUSE vôbec nepotrebuje.

## Prečo je to dôležité

Linux má tri konkurenčné formáty na šírenie desktopových aplikácií mimo balíkov samotnej distribúcie: Flatpak, Snap a AppImage. Flatpak a Snap majú zabudovaný obchod, aktualizácie a integráciu s prostredím. AppImage sa pri tom doteraz spoliehal na samostatných pomocníkov. Prepracovaný nástroj, ktorý zvládne inštaláciu, aktualizácie aj odstránenie, túto medzeru do veľkej miery uzatvára pre tých, ktorí uprednostňujú aplikácie v jednom súbore.

AppManager sa dá stiahnuť zo stránky vydaní projektu na GitHube.

Písali o tom aj [AppManager na GitHube](https://github.com/kem-a/AppManager).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/appmanager-appimage-installer-linux), 15. júla 2026
