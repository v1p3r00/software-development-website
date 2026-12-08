---
title: "Terminál Ghostty 1.4 pridáva plný grafický protokol Kitty"
description: "Vyšiel po siedmich mesiacoch vývoja a zobrazí aj animované obrázky."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, open source, vývoj]
date: 2026-10-29 06:15
---

Po siedmich mesiacoch práce vyšla 27. októbra 2026 verzia 1.4.0 terminálového emulátora Ghostty s otvoreným zdrojovým kódom. Podľa poznámok k vydaniu na nej 172 prispievateľov urobilo 2 889 commitov. Hlavnou novinkou je úplná podpora grafického protokolu Kitty vrátane animovaných obrázkov a výrazne nižšia spotreba pamäte.

## Úplná podpora grafiky Kitty

Grafický protokol Kitty umožňuje programom zobrazovať obrázky priamo v termináli. Ghostty už podporoval väčšinu protokolu. Verzia 1.4 pridáva animácie a relatívne umiestnenie a podľa poznámok k vydaniu teraz pokrýva 100 % zverejnenej špecifikácie. Tím Ghostty uvádza, že ide o prvý terminál okrem samotného Kitty, ktorý to dosiahol. Spracovanie obrázkov je v teste s 64 MiB asi 16-krát rýchlejšie.

## Menej pamäte

História riadkov, ktoré odišli z obrazovky, sa teraz komprimuje, keď je terminál nečinný. Podľa poznámok to pri bežnom texte ušetrí 70 až 90 % fyzickej pamäte. Pri posúvaní späť alebo vyhľadávaní sa história rozbalí. Predvolený limit histórie stúpol z 10 MB na 50 MB. Prázdny terminál na macOS teraz zaberá asi 16 KiB namiesto 128 KiB a pri 20 skrytých kartách na macOS klesla pamäť GPU z približne 385 MiB na 18 MiB.

## Rýchlejšie vstupy a výstupy

Čítanie z terminálu a spracovanie výstupu teraz bežia v samostatných vláknach. Na macOS to zvýšilo priepustnosť o 25 až 55 %. Výpis 150 MB súboru príkazom `cat` sa skrátil z 1,5 sekundy na 566 milisekúnd.

## Ďalšie zmeny

- nový obal `ghostty +ssh`, ktorý na vzdialené počítače inštaluje popis terminálu Ghostty
- podpora protokolu schránky Kitty
- vykresľovanie cez EGL na Linuxe s ostrejším textom pri zväčšení 125 % a 150 %
- presúvanie rozdelených panelov myšou vo verzii GTK
- opravy pre macOS 27

Niektoré zmeny nie sú spätne kompatibilné. Voľba `copy-on-select` má nové hodnoty, niektoré skratky v GTK sa presunuli a `scrollback-limit` sa teraz volá `scrollback-limit-bytes`.

## Kto ho môže nainštalovať

Verzia pre Linux teraz vyžaduje GTK 4.18 a libadwaita 1.7, takže Ubuntu 24.04 LTS už nie je podporované, ako upozorňuje OMG! Ubuntu. Ubuntu 26.10 má Ghostty vo vlastných repozitároch, ale nie najnovšiu verziu. Na macOS sa oficiálne zostavy aktualizujú samy. OMG! Ubuntu dodáva, že budúce vývojové prostredia JetBrains budú pre svoje terminály používať knižnicu `libghostty`.

Písali o tom aj: [Linuxiac](https://linuxiac.com/?p=221857)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ghostty-1-4-released), 29. októbra 2026
