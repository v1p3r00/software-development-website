---
title: "Beta BleachBit 5.1 pridáva správcu cookies a expertný režim"
description: "Čistič podporuje aj viac prehliadačov."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, open source, súkromie]
date: 2026-02-20 01:45
---

BleachBit, open source nástroj na uvoľnenie miesta na disku a odstránenie stôp po používaní, vydal betaverziu 5.1.0 so správcom cookies a novým expertným režimom. OMG! Ubuntu o bete informoval 19. februára 2026. Zostavenia sú dostupné pre Windows a Linux, s oficiálnymi balíkmi pre Ubuntu 25.10 a Fedoru 43.

## Správca cookies

Nový správca cookies umožňuje vybrať, ktoré cookies si BleachBit ponechá pri čistení prehliadačov založených na Chromiu a Firefoxe. Používateľ tak môže zostať prihlásený na niekoľkých vybraných stránkach a ostatné vyčistiť. Funguje s HTTP a HTTPS cookies. Údaje v localStorage zatiaľ nespracúva rovnako, tieto súbory sa však dajú chrániť zoznamom položiek na ponechanie.

## Expertný režim

Expertný režim je nový prepínač v Nastaveniach. Keď je vypnutý, niektoré možnosti čistenia sa dajú len zobraziť v náhľade, nie spustiť, a vlastné cesty na mazanie sú zablokované. Oznámenie o vydaní to opisuje ako súčasť širších bezpečnostných vylepšení a prísnejších poistiek.

## Viac čističov a nové názvy

BleachBit 5.1 už dokáže čistiť prehliadač Zen a Flatpak zostavenia Chromia vrátane ungoogled Chromium. Vymaže aj zoznam nedávnych dokumentov LibreOffice bez toho, aby sa dotkol samotných dokumentov. Pre Chromium pridáva typy údajov Network Persistent State, DawnCache, GrShaderCache, GraphiteDawnCache a Code Cache. Čistenie možnosti Sync teraz upozorní, že sa vymažú aj webové aplikácie.

"Overwrite free space" sa premenovalo na "wipe empty space" a "whitelist" na "allowlist". Staré prepínače príkazového riadka a identifikátory čističov naďalej fungujú. Niektoré modálne okná nahradili informačné lišty a po prerušenom mazaní BleachBit pri ďalšom spustení ponúkne odstránenie zostávajúcich dočasných súborov.

Na Linuxe beta pridáva podporu fstrim pri mazaní oddielov, opravuje čistenie cache pacmanu, skrýva čističe pacman a Snap na systémoch, ktoré ich nepoužívajú, a opravuje čistenie súborov staterc v KDE 6. Opravuje aj chybu, pri ktorej skartovanie súboru mohlo zničiť údaje, ktoré boli stále dostupné cez pevné odkazy na rovnaký obsah.

## Upozornenie k bete

Projekt jasne hovorí, že ide o testovací softvér. Podľa oznámenia bude beta obsahovať chyby a môže vymazať niečo, čo používateľ nežiadal, alebo nevymazať to, čo žiadal. Kto používa BleachBit na bežné čistenie, mal by počkať na stabilné vydanie 5.1.
Písali o tom aj: [BleachBit](https://www.bleachbit.org/news/bleachbit-510-beta)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/bleachbit-beta-cookie-manager-expert-mode), 20. februára 2026
