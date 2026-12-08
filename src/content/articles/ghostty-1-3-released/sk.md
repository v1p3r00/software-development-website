---
title: "Ghostty 1.3 pridáva vyhľadávanie v histórii a posuvníky"
description: "Terminál vie aj upozorniť na koniec dlhého procesu."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, open source, vývojárske nástroje]
date: 2026-03-10 23:15
---

Vyšiel Ghostty 1.3.0, nová verzia otvoreného emulátora terminálu napísaného v jazyku Zig. OMG! Ubuntu o vydaní informoval 10. marca 2026. Je výsledkom šiestich mesiacov práce s viac ako 2 800 commitmi od 180 prispievateľov a hlavnými novinkami sú vyhľadávanie v histórii výstupu a natívne posuvníky.

## Vyhľadávanie a posuvníky

Prišli dve z najžiadanejších funkcií. Vo výstupe terminálu sa teraz dá vyhľadávať skratkou Ctrl+Shift+F na Linuxe alebo Cmd+F na macOS a skratky sa dajú zmeniť. V tomto vydaní vyhľadávanie nachádza zhody len v aktuálne viditeľnej časti, nie v celej histórii.

Podľa projektu vyhľadávanie beží vo vlastnom vlákne súbežne so vstupom a výstupom terminálu, takže výstup nespomaľuje. Vlákno sa ukončí po zatvorení vyhľadávania.

Ghostty dostáva aj natívne systémové posuvníky, ktoré sú teraz zapnuté pre všetkých. Na Ubuntu sa zobrazujú ako prekryvné posuvníky, viditeľné len pri priblížení myši.

## Ďalšie novinky

- upozornenie po dokončení príkazu s nastavením zvuku, notifikácie, oneskorenia a správania pri zameraní v konfiguračnom súbore
- click-events, ktoré umožňujú posúvať kurzor v príkazovom riadku kliknutím vo Fish, Nushell, Zsh a ďalších shelloch
- úplnejšia implementácia OSC 133, riadiacich sekvencií, ktoré označujú prompt a výstup príkazov
- zmena poradia rozdelených panelov presunutím myšou, zatiaľ na macOS, s plánovanou podporou v GTK

## Zmeny pre Linux

Linuxová verzia dostáva prepínanie kariet potiahnutím dvoma prstami, nové parametre príkazového riadka -e a --working-directory, správne centrovanie okna pri vlastnej veľkosti, rešpektovanie nastavenia vkladania stredným tlačidlom v GNOME a funkčné mapovanie XKB.

## Rýchlejšie vykresľovanie

Okrem funkcií vydanie obsahuje stovky výkonnostných úprav. Lepšia práca so vstupom a výstupom a prepracovaný renderer skracujú čas, keď je terminál uzamknutý, dva- až päťnásobne, čo pomáha plynulému výstupu aj pri veľkej záťaži.

## Inštalácia

Ghostty beží na macOS, Linuxe a FreeBSD, nie však na Windows. Na macOS sú oficiálne binárky so zabudovanými aktualizáciami, dostupné aj cez Homebrew. Pre Linux zatiaľ oficiálne balíky nie sú. Prebiehajú práce na zaradení Ghostty do archívu Ubuntu, do Ubuntu 26.04 LTS sa však pravdepodobne nedostane. Dovtedy si používatelia môžu vybrať komunitný DEB, AppImage, neoficiálny snap, komunitné PPA (ppa:mkasberg/ghostty-ubuntu) pre Ubuntu 24.04 a 25.10 alebo kompiláciu zo zdrojového kódu.

## Pozadie

Ghostty vytvoril spoluzakladateľ HashiCorpu Mitchell Hashimoto a verzia 1.0 vyšla v decembri 2024. Cieľom je byť rýchly a bohatý na funkcie a zároveň používať natívne rozhranie každej platformy, na Linuxe GTK a na macOS SwiftUI.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ghostty-1-3-terminal-brings-big-new-features), 10. marca 2026
