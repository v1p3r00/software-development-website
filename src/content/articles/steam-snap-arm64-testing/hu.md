---
title: "ARM64-es Ubuntura készült Steam snapet tesztel a Canonical"
description: "Az x86-os játékokat FEX emulációval futtatja."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, játékok, linux, ARM]
date: 2026-01-09 06:15
---

A Canonical tesztelésre kiadta a Steam snap csomag ARM64-es változatát. Az OMG! Ubuntu 2026. január 9-én azt írta, hogy a csomaggal ARM-alapú gépeken is telepíthető a Steam Ubuntun, pedig a Valve nem kínál hivatalos ARM-változatot a kliensből.

## Hogyan működik

A snap a szokásos x86-64 (amd64) Steam-klienst a FEX nevű emulátorral együtt csomagolja, amely az x86-os kódot ARM processzorokon futtathatóvá fordítja. A Valve a Snapdragon chipre épülő, hamarosan megjelenő Steam Frame VR headsetje miatt finanszírozza a FEX fejlesztését.

A Steam snap mellett a Canonical a gaming-graphics-core24 ARM64-es változatát is teszteli, amely hozzá illő Mesa grafikai réteget ad. A tesztelési felhívást Mitchell Augustin, a Canonical disztribúciós mérnöke tette közzé az Ubuntu Discourse fórumán.

A leírás szerint a snap kísérleti, garancia és hivatalos támogatás nélkül, legjobb szándék szerint biztosított. A hibákat a Canonicalnak kell jelezni, nem a Valve-nak.

## Első eredmények

A tesztek egy NVIDIA DGX Sparkon futottak, egy kompakt MI-munkaállomáson, amelynek alapváltozata nagyjából 3000 dollár. Ezen a gépen a Cyberpunk 2077 Protonon keresztül, bekapcsolt DLSS mellett több mint 200 képkocka/másodperccel futott. A Counter-Strike 2 több órás játékot is gond nélkül bírt, a Portal 2 és a DOTA 2 pedig nagyobb hibák nélkül futott. Az OMG! Ubuntu megjegyezte, hogy szerényebb ARM-hardveren gyengébbek lesznek az eredmények.

## Hogyan próbálható ki

Akik korábban a fex_autoinstall módszerrel telepítették a Steamet, előbb távolítsák el a `sudo apt remove steam-launcher` paranccsal. A snap a `sudo snap install --candidate steam` paranccsal telepíthető. Asahi Linuxot futtató Apple Silicon Maceken nem működik, mert azok 16K-s memórialapmérettel dolgoznak.

## A tágabb kép

Az Ubuntu egyre többet fektet a fogyasztói ARM laptopok és asztali gépek támogatásába. A Valve a The Verge-nek adott interjúban azt mondta, reméli, hogy idővel ARM-alapú kézi konzolokra is elhozza a SteamOS-t.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/steam-snap-arm64-ubuntu-gaming-performance), 2026. január 9.
