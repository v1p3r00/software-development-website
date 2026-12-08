---
title: "Desktop COSMIC ukázal efekt matného skla"
description: "System76 zverejnil obrázky pripravovaného rozmazania."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, COSMIC]
date: 2026-01-28 03:45
---

COSMIC, desktopové prostredie, ktoré System76 vyvíja pre svoju linuxovú distribúciu Pop!_OS, dostane voliteľný efekt rozmazania v štýle matného skla. OMG! Ubuntu 28. januára 2026 informoval, že funkcia je plánovaná pre Epoch 2, ďalšie veľké vydanie COSMIC. Súčasné vydanie je Epoch 1, ktoré vyšlo s Pop!_OS 24.04 LTS v decembri 2025.

## Ako to vyzerá

Efekt rozmazáva obsah za polopriehľadnými oknami, panelmi a ďalšími prvkami plochy, podobne ako priesvitné plochy v macOS, Windows 11 a niektorých linuxových prostrediach, napríklad KDE Plasma. Prvé obrázky zverejnilo na X vedenie System76 (Carl Richell). Bližšiu snímku obrazovky neskôr v komentároch pod článkom OMG! Ubuntu pridal tím System76 (Michael Aaron Murphy).

Obrázky sú návrhy, ktoré ukazujú cieľ, nie snímky funkčnej verzie. Podľa OMG! Ubuntu ešte potrvá, kým bude funkcia hotová.

## Ako to funguje

Podľa správy inžinieri System76 zvolili rozmazanie Dual Kawase, techniku bežne používanú v hrách. Opisuje sa ako blízka aproximácia Gaussovho rozmazania, ktorá je výkonnejšia, teda pri podobnom vzhľade spotrebuje menej prostriedkov. Je to dôležité, pretože rozmazanie sa musí prepočítať vždy, keď sa obsah za oknom zmení.

Práca zahŕňa samotný desktop COSMIC aj jeho sadu nástrojov založenú na Iced, grafickej knižnici napísanej v jazyku Rust. Kód funkcie sa už píše.

## Voliteľné a nastaviteľné

Efekt matného skla bude úplne voliteľný. Používatelia si budú môcť nastaviť napríklad silu rozmazania a mieru priehľadnosti alebo ho vypnúť.

COSMIC je napísaný v jazyku Rust a System76 ho postavil od základov ako náhradu predchádzajúceho desktopu Pop!_OS založeného na GNOME. Okrem Pop!_OS je dostupný aj v iných distribúciách a používatelia Ubuntu si ho môžu nainštalovať z PPA. Dátum vydania Epoch 2 System76 neuviedol.

Písali o tom aj: [Carl Richell na X](https://x.com/carlrichell/status/2014754933170467129)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/cosmic-desktop-frosted-glass-effect), 28. januára 2026
