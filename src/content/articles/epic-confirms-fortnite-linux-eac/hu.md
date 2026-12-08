---
title: "Megerősítette az Epic: Linuxra jön a Fortnite"
description: "Az átírt Easy Anti-Cheat v2 aláírt kernelt és TPM 2.0-t kér."
cover: "/images/library/lib-gaming-controller/cover.webp"
coverAlt: "Fekete vezeték nélküli játékvezérlő"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Xbox-360-Controller-Black.jpg"
tags: [it-hírek, játékok, linux]
date: 2026-10-23 02:15
---

Az Epic Games megerősítette, hogy a Fortnite Linuxra is megérkezik. A cég az új Epic Games Launcher előzetes változatáról szóló [hírében](https://store.epicgames.com/news/epic-games-launcher-preview) jelentette be, amely már Linuxon is fut. Megjelenési dátumot az Epic nem adott. Az OMG! Ubuntu 2026. október 22-én számolt be a hírről.

## A csalásvédelem volt az akadály

A Fortnite régóta az egyik legkeresettebb játék Linuxra és Steam Deckre. A fő akadály a csalásvédelem volt. Az Epic saját Easy Anti-Cheat rendszere évek óta támogatja a Linuxot és a Protont, de az Epic a Fortnite-hoz soha nem kapcsolta be, arra hivatkozva, hogy Linuxon túl nehéz ellenőrizni a csalást.

A launcherrel együtt az Epic bejelentette a [linuxos Easy Anti-Cheat v2-t](https://onlineservices.epicgames.com/news/introducing-easy-anti-cheat-linux-v2), amelyet a Fortnite megkövetel majd. Szigorú feltételeket szab a rendszernek:

- ismert kulccsal aláírt kernel, ennek az Ubuntu kernele megfelel
- megbízható fél által aláírt kernelmodulok, például Nvidia-driverek
- bekapcsolt Secure Boot
- a BIOS-ban engedélyezett IOMMU
- TPM 2.0 chip
- betöltött BPF LSM kernelbiztonsági modulok
- kikapcsolt kexec

Az Epic azt javasolja, hogy a játékosok tartsanak egy külön rendszerindítási bejegyzést ezekkel a beállításokkal, és csak a védett játékokhoz indítsák el. A cég szerint felveszi a kapcsolatot a Linux-disztribúciókkal a követelmények támogatásáról.

## Natív vagy Proton?

Az Epic nem mondta meg, hogy a Fortnite natívan vagy a Protonon keresztül fut-e majd. A Proton az a kompatibilitási réteg, amely Windowsos játékokat futtat Linuxon. A Kotaku a Protont valószínűsítette, de az Epic ezt nem erősítette meg.

## Steam Decken még nem

A Steam Deck jelenleg nem támogatja a szükséges biztonsági funkciókat. Az OMG! Ubuntu szerint az Epic dolgozik ezen a Valve-val, de nincs ütemterv.

## A launcher előzetese

Az új launcher AppImage formában érhető el Ubuntu 22.04 LTS-re vagy újabbra. Kevés funkciót tud, bár bevásárlókosár van benne. Néhány linuxos felhasználó hibákról számolt be, például arról, hogy a launcherből nem tudják letölteni az Unreal Engine-t, a launchert pedig olyan oldalak is erősen bírálták, mint a Techdirt és a Kotaku.

## Mit jelent ez

A követelmények messze túlmennek azon, amit a legtöbb linuxos játékos ma használ. Sokan kikapcsolják a Secure Bootot, hogy Nvidia-drivert vagy saját kernelt telepítsenek. A Fortnite ezért a fő disztribúciókon működik majd legjobban, aláírt kernellel és driverekkel, és ennek ára egy kettős rendszerindításhoz hasonló beállítás lehet.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/epic-confirm-fortnite-linux), 2026. október 23.
