---
title: "COSMIC Epoch 1.1 pridáva monitor systému"
description: "COSMIC Monitor je postavený na knižnici Iced."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, desktop, open source]
date: 2026-06-24 01:15
---

System76 vydal COSMIC Epoch 1.1.0, prvú funkčnú aktualizáciu svojho desktopového prostredia napísaného v jazyku Rust. Hlavnou novinkou je vlastný monitor systému. OMG! Ubuntu 23. júna 2026 informoval, že aktualizácia sa už dostáva k používateľom.

## COSMIC Monitor

Nová aplikácia COSMIC Monitor je postavená na knižnici Iced a jej sade ovládacích prvkov, rovnako ako ostatné základné aplikácie prostredia. V Pop!_OS 24.04 nahrádza GNOME System Monitor založený na GTK ako predvolený monitor systému. Kto chce, môže si GNOME System Monitor stále nainštalovať.

Zmena pokračuje v odklone COSMIC od požičaných aplikácií GNOME k vlastným nástrojom s jednotným vzhľadom a spoločným kódom.

## Výkon a zmeny na desktope

Kompozitor cosmic-comp dostal zmeny, ktoré majú zabrániť postupnému spomaľovaniu a rastúcej záťaži procesora pri dlho bežiacich reláciách. To pomôže ľuďom, ktorí nechávajú počítač bežať celé dni bez odhlásenia.

Ďalšie zmeny:

- Rekurzívne prehľadávanie vlastných priečinkov s tapetami, takže sa nájdu aj tapety v podpriečinkoch.
- Názvy pre pripnuté pracovné plochy, nastavené v konfiguračnom súbore.
- Podpora protokolu Wayland pointer-warp-v1.

## COSMIC Files a ikony

Správca súborov namiesto znakov Unicode zobrazuje pri triedení riadne ikony, podporuje navigáciu klávesmi Page Up a Page Down a lepšie priraďuje aplikácie k typom súborov. Nové ikony dostali súbory PDF a ePub, spustiteľné súbory aj vývojárske súbory ako .css a .json.

Opravených je aj niekoľko chýb. Zobrazenie na obrazovke sa teraz ukáže aj vtedy, keď je hlasitosť vstupu a výstupu rovnaká, import OpenVPN zvláda adresy URL, ktoré nie sú súbormi, a dialóg nahrávania obrazovky má cez portály XDG lepšie usporiadanie výstupov.

## Čísla verzií

Vývojári vysvetlili nové číslovanie: plánujú pravidelne zvyšovať druhé číslo verzie, aby mohli v prípade potreby vydávať opravné verzie medzi vydaniami. V praxi je 1.1 prvé z radu pravidelných menších vydaní po prvej stabilnej verzii COSMIC.

## Dostupnosť

Používatelia Pop!_OS 24.04 LTS dostanú aktualizáciu ako bežné aktualizácie softvéru. Neoficiálny COSMIC PPA pre Ubuntu 26.04 LTS by sa podľa OMG! Ubuntu mal čoskoro aktualizovať, dátum neuviedli. Poznámky k vydaniu sú na [GitHube](https://github.com/pop-os/cosmic-epoch/releases/tag/epoch-1.1.0).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/cosmic-desktop-update-system-monitor), 24. júna 2026
