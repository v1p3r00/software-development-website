---
title: "Canonical zostavil tím na zrýchlenie Ubuntu Core Desktop"
description: "Zostavy sľubuje ešte pred Ubuntu 27.04."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-10-28 21:45
---

Canonical obnovil práce na Ubuntu Core Desktop, svojom nemennom desktope postavenom na balíkoch snap, a vytvoril preň samostatný tím. Plán 28. októbra 2026 ohlasuje na fóre Ubuntu Discourse príspevok Jona Seagera (vedenie inžinierstva Ubuntu v Canonicale). Zostavy majú byť k dispozícii ešte pred Ubuntu 27.04, ktoré vyjde v apríli 2027.

## Čo je Ubuntu Core Desktop

Ubuntu Core je systém Canonicalu pre zariadenia, postavený výlučne z balíkov snap s jadrom len na čítanie. Core Desktop prenáša rovnakú myšlienku na desktop. Príspevok na fóre ho opisuje ako zatiaľ nevydaný, nemenný a overiteľný linuxový desktop Canonicalu. Canonical ho prvýkrát ukázal v roku 2023 ako vývojársku ukážku, potom však projekt utíchol. Podľa OMG! Ubuntu nedostatok viditeľného pokroku a čerstvých zostáv viedol mnohých k pochybnostiam, či to firma myslí vážne.

## Nový tím a plán

Na projekte teraz pracuje samostatný tím zložený z rôznych oblastí. Obnovil zostavovacie procesy a obrazy systému a základ presunul na `core26`. Canonical spolupracuje aj s tímom KDE Neon Core a konzultačnou firmou enioka Haute Couture. Podľa príspevku sa Core Desktop nemá obmedziť na ekosystém GNOME, takže v pláne je aj verzia s KDE Plasma.

V najbližších týždňoch chce Canonical zaviesť priebežné testovanie a denné obrazy. V ďalšom vydávacom cykle sa má desktop rozdeliť na modulárne snapy, aby sa jednotlivé časti dali vymieňať samostatne.

## Tri prvé scenáre

- počítač zameraný na prehliadač so snapmi Firefox a Chromium a výzvami na povolenie kamery a mikrofónu
- vývojárska stanica s LXD a nástrojom Canonical Workshop na izolované prostredia, ktorý má od hostiteľského systému oddeliť aj programovacích AI agentov
- herný počítač so snapom Steam, Protonom a grafickými komponentmi, ktoré sa aktualizujú samostatne

## Klasický desktop zostáva

V jednom je príspevok jasný: Ubuntu Desktop v súčasnej podobe nezanikne. Z dlhodobého hľadiska však Canonical chce, aby sa Core Desktop časom stal predvoleným desktopom Ubuntu.

## Otvorené problémy

OMG! Ubuntu spomína medzeru v aplikáciách. Niektoré populárne linuxové programy v Snap Store chýbajú alebo tam majú menej funkcií. Aplikácie, ktoré potrebujú klasické obmedzenie, napríklad Visual Studio Code, nemôžu bežať priamo na Core. Canonical preferuje riešenie, pri ktorom takéto aplikácie bežia v kontajneri Workshop a ich okná sa zobrazujú na hostiteľovi, podobne ako Windows spúšťa linuxové aplikácie cez WSLg.

Písali o tom aj: [Phoronix](https://phoronix.com/news/Ubuntu-Core-Desktop-2026)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ubuntu-core-desktop-2704), 28. októbra 2026
