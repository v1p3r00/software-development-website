---
title: "Több mint 130 hibát javít a VLC 3.0.24"
description: "A VideoLAN szerint ez a legnagyobb biztonsági kiadásuk, és ATRAC3 meg ATRAC9 dekódolást is hoz."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, nyílt forráskód, sérülékenységek]
date: 2026-09-30 02:15
---

A VideoLAN kiadta a VLC 3.0.24-et, amelyet a lejátszó eddigi legnagyobb biztonsági kiadásának nevez: több mint 130 biztonsági javítást tartalmaz a VLC-ben és a hozzá csomagolt könyvtárakban. A frissítés nagy FFmpeg-ugrást és új formátumtámogatást is hoz. Az OMG! Ubuntu 2026. szeptember 29-én számolt be a kiadásról.

## Biztonsági javítások

A Betanews szerint a hibákat külső biztonsági kutatók és a Google automatikus OSS-Fuzz tesztelőprojektje találták. Jean-Baptiste Kempf, a VideoLAN elnöke szerint a hibák többsége a gyakorlatban nehezen használható ki, de nem mind ártalmatlan, ezért mindenkit frissítésre biztat. A VLC sokféle, nem megbízható forrásból származó fájlt nyit meg, így a dekóderek és demuxerek hibái veszélyesek lehetnek, ha a felhasználó egy szándékosan elkészített fájlt játszik le.

## Új funkciók

A VLC 3.0.24 a beépített FFmpeg-et a 4.4-es verzióról 8.1.2-re frissíti, ezzel a Samsung APV videoformátumát is támogatja. Mostantól ATRAC3 és ATRAC9 hangot is dekódol, és MP4 fájlokban megjeleníti a CEA-708 feliratokat. A streamelés SRT listener módot, valamint a librist révén RIST be- és kimenetet kap Main és Simple profilban. Az SFTP nyilvános kulcsos hitelesítési beállításokat kap, a WebVTT feliratok javultak, és a VLC a fájlnevekből és metaadatokból felismeri a feliratok nyelvét.

További változás, hogy a Chromecast modellneve megjelenik a lejátszóeszközök listájában, az eredeti Chromecaston kikapcsolták a HEVC-t, a Moore Threads GPU-kon elérhető a Super Resolution skálázás, és javították a nyári időszámítás váltása utáni lassú első indulást. A régi NPAPI böngészőbővítményt eltávolították, a frissítések ellenőrzése pedig RSA-4096 kulccsal történik.

## Hogyan frissíts

Windowsra és macOS-re hivatalos telepítők érhetők el. Linuxon a hivatalos snap csomag a legújabb build, ez az App Centerből vagy a `sudo snap install vlc` paranccsal telepíthető. A VLC nem hivatalos listázásként a Flathubon is megtalálható, és ez a kiadás Flatpak build támogatást is hoz. Az Ubuntu 26.10 Debian csomagként tartalmazza a 3.0.24-et. A Launchpadon lévő VLC PPA-k többnyire elavultak.

## Miért fontos

A VLC továbbra is az egyik legtöbbet használt asztali médialejátszó, és a 3.0-s ág a stabil változat, amíg a VLC 4 fejlesztés alatt áll. Ennyi javítás jó ok arra, hogy minden telepítést ellenőrizzünk, a közös vagy régebbi gépeken lévő példányokat is.

Erről írt még: [Betanews](https://betanews.com/article/vlc-3-0-24-fixes-130-security-flaws/)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/vlc-major-security-update), 2026. szeptember 30.
