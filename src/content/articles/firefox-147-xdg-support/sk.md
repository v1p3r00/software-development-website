---
title: "Firefox 147 pridáva na Linuxe podporu priečinkov XDG"
description: "Prináša aj automatický obraz v obraze."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, prehliadače]
date: 2026-01-12 18:15
---

Mozilla vydala Firefox 147. OMG! Ubuntu 12. januára 2026 informoval, že aktualizácia dostupná od 13. januára konečne prináša na Linuxe podporu špecifikácie XDG Base Directory a opravuje tak podľa webu 20 rokov starú linuxovú „chybu“.

## Upratanejší domovský priečinok na Linuxe

Firefox doteraz ukladal všetko do jedného skrytého priečinka ~/.mozilla. Od verzie 147 sa riadi štandardom freedesktop.org: konfigurácia ide do ~/.config/mozilla, dáta do ~/.local/share/mozilla a vyrovnávacia pamäť do ~/.cache/mozilla. Existujúce inštalácie sa nepresúvajú. Nové rozloženie používajú len nové inštalácie a nové profily.

V GNOME so zlomkovým škálovaním Firefox teraz prispôsobí veľkosť okna a vykresľovacej plochy skutočnej mriežke pixelov, takže text a obraz sú ostrejšie.

## Nové funkcie

- Automatický obraz v obraze je stabilný. Videá sa pri prepnutí karty môžu presunúť do plávajúceho okna. Voľba je v Nastaveniach v časti Prehliadanie.
- Prehrávanie hardvérovo dekódovaného videa bez kopírovania by malo zlepšiť výkon na GPU AMD. Podľa Mozilly ich to vyrovná s GPU Intel a NVIDIA.
- Podpora štandardu Compression Dictionaries, ktorý môže znížiť objem prenesených dát a zrýchliť načítanie stránok na pomalom pripojení.
- Prechod na verziu 5 protokolu Safe Browsing.
- V prísnom režime ochrany pred sledovaním sa Firefox teraz pýta, kým verejné stránky smú použiť zdroje v lokálnej sieti.
- WebGPU je zapnuté na počítačoch Mac s Apple Silicon v podporovaných verziách macOS.

## Pre webových vývojárov

Firefox 147 pridáva Navigation API, ES moduly v service workeroch, podporu Brotli v CompressionStream, CSS Module Scripts, ukotvenie prvkov cez CSS anchor positioning a nové jednotky relatívne k písmu koreňového prvku (rcap, rch, rex a ric). Sekundárne jazyky v hlavičkách požiadaviek majú teraz prioritu 0,9 ako v Chrome, čo rieši prípady, keď niektoré servery požiadavky odmietali. Bezpečnostné opravy tohto vydania Mozilla zverejnila v upozornení MFSA 2026-01.

## Stále experimentálne

Rozdelené karty zostávajú experimentálne. Vlastné klávesové skratky nastaviteľné na stránke about:keyboard Mozilla plánuje na prvú opravnú verziu 147.x.

Na Ubuntu prichádzajú aktualizácie Firefoxu cez Snap Store na pozadí. Používatelia Linux Mint ich dostanú cez aktualizačný nástroj Mintu.
Písali o tom aj: https://www.mozilla.org/security/advisories/mfsa2026-01/

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/firefox-147-released), 12. januára 2026
