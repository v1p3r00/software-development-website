---
title: "Ubuntu prechádza na takmer týždenné bezpečnostné aktualizácie jadra"
description: "Canonical tvrdí, že rýchlejšie tempo potrebuje, lebo AI nástroje nachádzajú oveľa viac chýb v jadre."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, jadro, zraniteľnosti]
date: 2026-09-24 04:15
---

Canonical mení spôsob, akým dodáva aktualizácie jadra Linux pre Ubuntu, a prechádza na dvojtýždňový cyklus, ktorý v praxi prináša opravy jadra približne raz týždenne. Podľa firmy ide o reakciu na prudký nárast hlásených chýb a zraniteľností, za ktorým stoja najmä výskumníci využívajúci AI. OMG! Ubuntu o zmene informoval 24. septembra 2026.

## Starý harmonogram

Doteraz sa tím jadra Ubuntu riadil harmonogramom 4/2: úplná aktualizácia jadra každé štyri týždne a v prípade potreby naliehavá aktualizácia o dva týždne neskôr. Canonical tento harmonogram zaviedol v roku 2023 po kritike, ako dlho trvalo vydanie opráv zraniteľnosti procesorov Zenbleed.

## Nový cyklus

Nový model je jednotný dvojtýždňový cyklus aktualizácií stabilných vydaní (SRU), ktorý sa neustále opakuje, takže opravy jadra prichádzajú zhruba každý týždeň. V prvom týždni sa pripravia záplaty a zostavy a sprístupnia sa na testovanie. V druhom sa dokončí testovanie a certifikácia a stabilné aktualizácie sa rozošlú do systémov. Keďže sa cykly prekrývajú, v procese je vždy ďalšia dávka opráv.

Kto potrebuje opravy ešte rýchlejšie, môže zapnúť aktualizačný kanál `-proposed`, no podľa OMG! Ubuntu to nesie riziko, pretože tieto balíky ešte nemajú testovanie za sebou.

## Obchádzky do 48 hodín

Canonical chce tiež do 24 až 48 hodín od identifikácie zraniteľnosti poskytnúť alebo zdokumentovať obchádzky, aby sa prostredia ešte pred vydaním záplaty dostali do bezpečnejšieho stavu. Ak bezpečná obchádzka neexistuje, odkáže používateľov na všeobecné kroky na sprísnenie zabezpečenia.

## Prečo zmena

Canonical poukazuje na prudký nárast chýb a CVE, hlavne preto, že výskumníci dnes hľadajú zraniteľnosti v kóde pomocou modelov a agentov AI. Pri jadre Linux pribúda pridelených CVE odkedy sa projekt jadra v roku 2024 stal vlastnou autoritou na prideľovanie CVE a výskum s pomocou AI tento prúd ešte zväčšuje. Štvortýždňový cyklus nechá systémy dlhšie zraniteľné, keď je oprava hotová, ale ešte nevydaná.

## Čo to znamená pre používateľov

Pre väčšinu používateľov sa v praxi zmení len to, že aktualizácie jadra budú prichádzať častejšie, čo môže znamenať častejšie reštarty, ak nepoužívajú Livepatch. Správcovia serverov a väčších flotíl by mali overiť, či ich okná údržby a pravidlá aktualizácií zvládnu týždenný rytmus.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-kernel-security-updates-faster), 24. septembra 2026
