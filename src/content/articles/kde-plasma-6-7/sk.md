---
title: "KDE Plasma 6.7 pridáva virtuálne plochy pre každý monitor"
description: "Vydanie vracia aj klasickú tému Oxygen, venovanú Ericovi Laffoonovi."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, desktop, open source]
date: 2026-06-16 16:45
---

KDE vydalo 16. júna 2026 Plasma 6.7, ktorá konečne plní jednu z najstarších požiadaviek na toto prostredie: každý monitor môže zobrazovať vlastnú virtuálnu plochu. Podľa OMG! Ubuntu vydanie vracia aj klasickú tému Oxygen a na notebookoch s Intelom znižuje záťaž procesora kompozitorom.

## Virtuálne plochy pre každý monitor

Doteraz prepnutie virtuálnej plochy v Plasme posunulo všetky obrazovky naraz. Vo verzii 6.7 môže každý pripojený monitor prepínať samostatne, takže na jednej obrazovke môže zostať referenčný dokument, kým sa na druhej striedajú pracovné plochy. OMG! Ubuntu to označuje za jednu z najdlhšie čakajúcich požiadaviek KDE. Pôvodné hlásenie s číslom 107302 pochádza ešte z čias KDE 3.

## Nižšia spotreba na Inteli

KWin teraz predvolene zapína hardvérové overlay roviny na integrovaných GPU Intel s ovládačmi i915 a Xe. Priame zobrazenie na celú obrazovku používa len vtedy, keď šetrí energiu. Pri aplikáciách vykresľovaných procesorom na displejoch s vysokým rozlíšením klesá záťaž procesora kompozitorom až o 70 percent, čo pomôže výdrži notebookov.

## Oxygen sa vracia

Téma Oxygen z čias KDE 4 je späť, upravená pre Plasma 6, spolu s tapetami Air, KDE 4 Air a Horos. Globálne témy sú teraz vo svetlej, tmavej a súmrakovej variante.

Plasma 6.7 obsahuje aj prvé verejné vydanie Union, vrstvy tém, ktorá má zjednotiť vzhľad aplikácií Plasma, QtQuick a QtWidgets. Zatiaľ pokrýva len QtQuick, vyzerá ako Breeze a predvolene je vypnutá.

## Ďalšie zmeny

- Tlačidlo na test mikrofónu v ovládaní zvuku na paneli s nastavením citlivosti a krátkou nahrávkou
- Aplikácie Flatpak bežiace na pozadí sa zobrazujú v systémovej lište
- Farebné profily ICC a HDR teraz fungujú spolu a notebooky s AMD môžu obmedziť posun do červena pri nízkom jase
- Upozornenia sa vysúvajú od najbližšieho okraja obrazovky
- Prepínač svetlého a tmavého režimu v applete Jas a farby
- Vyhľadávanie súborov písaním priamo na ploche
- „Hide from Screencast“ teraz skrýva okná aj zo snímok obrazovky
- Prehľad umožňuje prepínať plochy kolieskom myši, touchpadom alebo klávesmi Page Up a Page Down
- Discover má prepracované karty aplikácií, výraznejšie tlačidlo Inštalovať a stránku Nainštalované zoskupenú podľa typu balíka

## Venovanie a dostupnosť

Vydanie je venované pamiatke Erica Laffoona, dlhoročného podporovateľa KDE, ktorý zomrel v máji 2026. KDE neon a priebežne aktualizované distribúcie ako Arch Linux by mali Plasma 6.7 dostať v najbližších dňoch. Používatelia Kubuntu 26.04 LTS ju nájdu v Kubuntu Backports PPA v najbližších týždňoch. [Úplný zoznam zmien](https://kde.org/announcements/changelogs/plasma/6/6.6.5-6.7.0/) je na webe KDE.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/kde-plasma-6-7-released), 16. júna 2026
