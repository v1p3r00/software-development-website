---
title: "Obscura VPN vydal aplikáciu pre Linux"
description: "Prevádzka vstupuje cez Obscuru a vychádza cez Mullvad."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, súkromie, aplikácie]
date: 2026-09-22 20:15
---

Obscura VPN vydala natívnu desktopovú aplikáciu pre Linux, takže používatelia už nemusia ručne nastavovať konfiguračné súbory WireGuard. Služba z dielne Carla Donga (predtým prispievanie do Bitcoin Core) smeruje prevádzku cez dve rôzne firmy, aby ani jedna nevidela celý obraz. OMG! Ubuntu o aplikácii informoval 22. septembra 2026.

## Dva skoky, dve firmy

Obscura používa dvojskokový návrh. Samotná Obscura je vstupným uzlom, ktorý vidí skutočnú IP adresu používateľa, ale nie stránky, ktoré navštevuje. Výstupný uzol prevádzkuje Mullvad, iný poskytovateľ VPN, ktorý vidí webové stránky, ale nie to, kto ich navštevuje. Myšlienkou je, že jedna firma už nedokáže spojiť človeka s jeho prehliadaním, ani keby chcela. Obscura sa označuje za prvú VPN, ktorá nedokáže zaznamenávať aktivitu používateľov.

## Skrytie samotnej VPN

Linuxová aplikácia podporuje aj protokol založený na QUIC, ktorý maskuje VPN prevádzku ako prehliadanie webu cez HTTP/3. To môže pomôcť v sieťach, ktoré blokujú alebo spomaľujú známe VPN protokoly, napríklad v niektorých firemných, hotelových alebo národných sieťach.

## Súkromie pri registrácii a platbe

Používatelia sa prihlasujú náhodne vygenerovaným číslom účtu bez e-mailu či iných osobných údajov. Platiť sa dá v Monero, Bitcoinom cez sieť Lightning alebo kartou cez Stripe. Služba stojí približne 8 dolárov mesačne a nemá bezplatnú verziu. Obscura tiež zmenila licenciu kódu z PolyForm Noncommercial na GPLv3, čím sa stala plne open source.

## Podpora Linuxu

Aplikácia oficiálne podporuje Ubuntu 24.04 LTS a novšie, Pop!_OS 24.04 a Linux Mint 22.3. Beží iba na procesoroch Intel a AMD, verzia pre Arm zatiaľ nie je. Inštalácia spočíva v pridaní balíka s repozitárom Deb od Obscury a spustení `sudo apt install obscura`.

## Prečo je to dôležité

Väčšina VPN služieb žiada, aby používatelia zverili jednej firme svoju identitu aj prevádzku. Rozdelenie týchto úloh medzi dvoch poskytovateľov obmedzuje, koľko môže vedieť každý z nich, hoci používatelia stále musia dôverovať, že si údaje nevymieňajú. Natívny klient pre Linux s maskovacím protokolom a otvorenou licenciou robí službu ľahšie overiteľnou a použiteľnou pre linuxových používateľov, ktorým často zostávajú len nástroje príkazového riadka alebo žiadny klient.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/obscura-vpn-linux-app), 22. septembra 2026
