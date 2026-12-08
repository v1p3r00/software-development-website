---
title: "Prostredie Cinnamon dostane vlastný nástroj na snímky obrazovky"
description: "Linux Mint nahrádza gnome-screenshot, ktorý v Cinnamone nevykresľuje tiene okien."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, desktop]
date: 2026-05-25 02:45
---

Vývojári Linux Mint vytvárajú natívny nástroj na snímky obrazovky pre prostredie Cinnamon. OMG! Ubuntu 24. mája 2026 informoval, že nový nástroj nahradí gnome-screenshot, ktorý Cinnamon v súčasnosti používa. Kód sa už objavil v repozitári Cinnamon na GitHube.

## Prečo nový nástroj

gnome-screenshot pochádza z projektu GNOME a do Cinnamonu úplne nezapadá. Podľa OMG! Ubuntu pri snímke jedného okna v Cinnamone nevykresľuje tiene okien aplikácií a v rohoch môže nechávať chybné pixely. Nový nástroj má podľa Linux Mint zohľadňovať rozdiely medzi oknami CSD (dekorácia na strane klienta) a SSD (dekorácia na strane servera). Okná CSD si samy kreslia záhlavie a okraje, okná SSD to nechávajú na správcu okien a nástroje na snímky obrazovky musia správne zvládať oboje.

## Funkcie

Nástroj Cinnamonu zachytí okná aplikácií s tieňmi aj bez nich. Keď sú tiene vypnuté, vyčistí pixely v rohoch, aby zaoblené okná nemali chybné body. Zachytí aj celú plochu, konkrétny monitor alebo vybranú oblasť a podporuje viac monitorov naraz.

Vstavaný orezávací nástroj s možnosťou vrátenia krokov umožňuje upraviť snímku pred uložením. Prepínač kurzora myši a časovač oneskorenia ostávajú zo starého nástroja. Nové nastavenie po uložení otvorí správcu súborov s už označenou novou snímkou. Pre skripty a klávesové skratky funguje príkazový riadok podľa OMG! Ubuntu prevažne rovnako ako gnome-screenshot, takže existujúce nastavenia by mali fungovať ďalej.

## Kedy príde

Nástroj by mal prísť s ďalším veľkým vydaním Cinnamonu, ktoré sa načasuje k ďalšej veľkej verzii Linux Mint. Tá je plánovaná na koniec roka 2026 a bude postavená na Ubuntu 26.04 LTS. Linux Mint 22.3 vyšiel v januári 2026.

## Súčasť širšieho trendu

Linux Mint postupne nahrádza komponenty GNOME vlastnými verziami, aby Cinnamon fungoval jednotnejšie a menej závisel od rozhodnutí v nadradených projektoch. Nástroj na snímky obrazovky je malý kúsok, no mnohí ho používajú denne. Pre ľudí, ktorí zdieľajú snímky aplikácií, bude najviditeľnejším zlepšením čisté spracovanie tieňov a rohov okien.

Písali o tom aj: [Cinnamon na GitHube](https://github.com/linuxmint/cinnamon)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/linux-mint-new-cinnamon-screenshot-tool), 25. mája 2026
