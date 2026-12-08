---
title: "Miracle-WM pridáva Rust API a pluginy vo WebAssembly"
description: "Verzia 0.9 dlaždicového kompozitora na báze Mir sa otvára rozšíreniam."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, open source]
date: 2026-04-09 21:45
---

Miracle-WM 0.9, dlaždicový správca okien postavený na Wayland kompozitore Mir od Canonicalu, pridáva systém pluginov s Rust API a pluginmi vo WebAssembly. OMG! Ubuntu o vydaní informoval 9. apríla 2026.

## Čo je Miracle-WM

Miracle-WM je dlaždicový správca okien v štýle i3 a Sway: okná sa namiesto prekrývania automaticky usporiadajú vedľa seba a väčšina akcií sa robí klávesnicou. Je postavený na Mir, knižnici Canonicalu na tvorbu Wayland kompozitorov. Za projektom stojí Matthew Kosarek z Canonicalu, ide o súkromný vedľajší projekt.

## Pluginy v Ruste a WebAssembly

Hlavnou novinkou verzie 0.9 je systém pluginov. Pluginy sa kompilujú do WebAssembly a môžu ovládať správu okien, animácie a konfiguráciu. Nové Rust API umožňuje takéto pluginy písať, dokumentácia je na webe projektu. Cieľom je, aby sa Miracle dal naozaj voľne upravovať a používatelia mohli meniť správanie správcu okien bez úprav jeho jadra.

WebAssembly oddeľuje pluginy od samotného správcu okien, čo obmedzuje škody, ktoré môže chybný plugin spôsobiť.

## Ďalšie zmeny

- podpora tém kurzora
- konfiguráciu možno znova načítať skratkou Super+Shift+R
- konfigurácie displejov sa pri zmene načítajú automaticky
- zrýchlenia
- opravy okien, ktoré sa usporiadali do dlaždíc, hoci nemali
- lepšie zamykanie obrazovky
- nová ikona projektu

Jedna zmena nie je spätne kompatibilná. Konfigurácie, ktoré používajú linuxové kódy kláves pre vlastné akcie alebo na prepísanie predvolených skratiek, musia prejsť na hodnoty XKB keysym.

## Ako ho vyskúšať

Na Ubuntu sa Miracle-WM dá nainštalovať ako Snap príkazom `sudo snap install miracle-wm --classic`. Balíky Deb pre Ubuntu 24.04 LTS sú v PPA projektu, OMG! Ubuntu však upozorňuje, že PPA za novými vydaniami zaostáva.

Miracle-WM je správca okien, nie celé desktopové prostredie. Po inštalácii treba na prihlasovacej obrazovke vybrať reláciu miracle-wm. Na nastavenie aplikácií a skratiek je potrebný konfiguračný súbor a Super+Shift+E odhlási používateľa. Hodí sa preto pre tých, ktorí sa nebránia úpravám konfiguračných súborov, podobne ako pri iných dlaždicových správcoch okien.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/miracle-wm-rust-plugins), 9. apríla 2026
