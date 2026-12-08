---
title: "Nové rozšírenie presúva menu aplikácií do horného panela GNOME"
description: "Globálne menu podporuje 292 známych aplikácií a má pomocníka pre tie, ktoré menu neexportujú."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, desktop]
date: 2026-11-06 19:45
---

Nové rozšírenie GNOME Shell s názvom Global Menu presúva ponuky aplikácií do hornej lišty GNOME, podobne ako lišta ponúk v macOS alebo staré prostredie Unity v Ubuntu. O rozšírení informoval web OMG! Ubuntu 6. novembra 2026 v článku s podpisom Joey Sneddon.

## Ako funguje

Rozšírenie sa vyvíja na GitHube pod menom Unmade760 a je dostupné na webe GNOME Extensions. Väčšina moderných linuxových aplikácií už svoje ponuky neexportuje tak, aby ich pracovné prostredie mohlo použiť, a staršie projekty globálnej ponuky zlyhali pre Wayland, meniace sa API a tento posun. Global Menu volí iný prístup.

Pre približne 292 známych aplikácií, ktoré ponuky neexportujú, vytvorí ponuku z ich zdokumentovaných klávesových skratiek. Podľa článku to funguje bez ohľadu na sadu nástrojov aplikácie, dokonca aj pri Electrone, pokiaľ má aplikácia skratky. Pri aplikáciách, ktoré ponuky cez DBus stále exportujú, napríklad GIMP a Shotwell, prenesie voliteľný sprievodný program na panel celú ponuku. Ak aktívna aplikácia nie je pokrytá, panel namiesto prázdneho miesta ukáže akcie pre okno, pracovnú plochu a reláciu.

## Požiadavky a inštalácia

Global Menu podporuje GNOME 48 až 51, takže funguje na Ubuntu 26.04 LTS a novších. Samotné rozšírenie sa inštaluje jedným kliknutím z GNOME Extensions. Sprievodný program treba zostaviť zo zdrojového kódu: článok uvádza príkazy na inštaláciu nástrojov, klonovanie repozitára, spustenie make build a inštaláciu vzniknutého balíka .deb, potom sa treba odhlásiť a znova prihlásiť. Sprievodný program bol pre článok testovaný na Ubuntu 26.10.

## Obmedzenia

Firefox potrebuje zmenu nastavenia, aby sa zobrazila jeho celá ponuka, a projekt na to má návod. Ponuky majú v predvolenom stave plné pozadie a rozmazanie v teste fungovalo len spolu s rozšírením Blur My Shell. Bodky indikátora pracovných plôch z hornej lišty zmiznú, kým je rozšírenie aktívne, ak ich používateľ znova nezapne. Pokrytie aplikácií je obmedzené na vstavaný zoznam, používatelia si však môžu pridať vlastné mapovania skratiek a článok očakáva, že zoznam porastie.

## Prečo na tom záleží

Globálne ponuky šetria zvislé miesto na malých obrazovkách notebookov a sú známe ľuďom prichádzajúcim z macOS. Ubuntu zaviedlo takú ponuku v prostredí Unity v roku 2011 a pri prechode na GNOME ju opustilo. Toto rozšírenie vracia nápad spôsobom, ktorý funguje s dnešnými aplikáciami.

Písali o tom aj [Global Menu na GitHube](https://github.com/Unmade760/orbit-global-menu).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/global-menu-gnome-extension), 6. novembra 2026
