---
title: "Google Chrome prichádza na Linux pre Arm64 aj s Widevine"
description: "Oficiálna verzia beží aj na Raspberry Pi a šíri sa cez repozitáre Google."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, web, hardvér]
date: 2026-07-26 23:45
---

Google Chrome je teraz dostupný pre linuxové počítače s procesormi Arm64 vrátane Widevine DRM. OMG! Ubuntu 26. júla 2026 informoval, že buildy pre Arm64 sa potichu objavili v oficiálnych repozitároch Debian a RPM od Googlu. Google v marci oznámil, že Chrome pre Arm64 Linux príde v druhom štvrťroku 2026.

## Ako ho získať

V čase správy stránka na stiahnutie Chromu na nové buildy neodkazovala a ponúkala len balík pre x86-64. OMG! Ubuntu získal verziu pre Arm64 tak, že v adrese na stiahnutie zmenil amd64 na arm64. Priamy odkaz na balík .deb je dl.google.com/linux/direct/google-chrome-stable_current_arm64.deb. Pre aarch64 sú k dispozícii buildy Stable, Unstable aj Canary. Inštalácia balíka .deb pridá aj repozitár Googlu, takže aktualizácie Chromu prichádzajú spolu s bežnými aktualizáciami systému.

## Test na Raspberry Pi 5

OMG! Ubuntu testoval Chrome verzie 150 na Raspberry Pi 5 s Ubuntu 26.04 LTS. Synchronizácia účtu Google fungovala pre rozšírenia, záložky, heslá a nastavenia, čo otvorený prehliadač Chromium neponúka. Balík RPM testovaný nebol. Build by mal fungovať aj na ďalších počítačoch s Arm64 Linuxom, napríklad Pinebook Pro, notebookoch so Snapdragon X, pracovných staniciach s Arm a Nvidia DGX Spark, ani tie však testované neboli.

## Widevine v balíku

Najpraktickejšou zmenou je Widevine, modul DRM, ktorý vyžadujú streamovacie služby ako Netflix, Disney+ či Spotify. Chrome pre Arm64 Linux ho obsahuje ako natívny modul aarch64. Doteraz sa používatelia Linuxu na Arm museli spoliehať na obchádzky, napríklad vyťahovanie Widevine z obrazov ChromeOS.

Podľa OMG! Ubuntu modul pravdepodobne beží na úrovni „Software Secure“. To obmedzuje Netflix a podobné služby na 720p alebo 1080p, bez 4K a HDR. V teste BBC iPlayer bežal plynulo v najvyššej kvalite, zatiaľ čo Firefox v Snape mal problémy. YouTube v 1080p a 2K bežal plynulo aj bez hardvérového dekódovania videa. V 4K vypadávali snímky, čo článok pripisuje obmedzenému hardvéru Pi.

## Prečo je to dôležité

Chromium a prehliadače na ňom založené, napríklad Vivaldi, sú pre Arm64 Linux dostupné už roky. Oficiálny Chrome však chýbal, hoci ho Google pre Arm dlho ponúka na Windowse, macOS a ChromeOS. Keďže notebooky s Arm, napríklad modely so Snapdragon X, ako aj výkonné stolové počítače s Arm a jednodoskové počítače sú čoraz bežnejšie, chýbajúci Chrome a funkčné DRM boli jednou z najviditeľnejších medzier Linuxu na Arm.

Písali o tom aj [PiunikaWeb](https://piunikaweb.com/2026/07/27/google-chrome-available-arm64-linux-devices/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/chrome-arm64-linux-available), 26. júla 2026
