---
title: "Fizikai alapú csillagfényt ad a Blackmagic Fusionhöz a td_Glare"
description: "A GPU-s Fuse a rekesz alakjából számolja a diffrakciós csillagot, 400 és 700 nm között 16 hullámhosszon."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Vágószoba egy rádióállomáson"
coverCredit: "Fotó: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-hírek, kreatív eszközök, videókészítés, VFX]
date: 2026-12-05 00:45
---

A td_Glare egy új GPU-s Fuse a Blackmagic Design Fusion kompozitáló szoftveréhez, amely egy virtuális objektív rekeszének alakjából számít ki diffrakciós fénytörést és csillagfényt. A tida néven ismert fejlesztő készítette. Manuel Kotulla a Digital Production Fridays for Fusion rovatában mutatta be 2026. december 4-én, olyan Fuse-ként, amely a rekesz geometriájából GPU-n számolt diffrakciós csillagokat készít a Fusionben.

## Fizika rajzolt fények helyett

A valódi objektívek azért adnak csillagszerű sugarakat az erős fények körül, mert a fény a rekeszlamellák szélén elhajlik. A sugarak száma a lamellák számától függ. Kotulla példája szerint három lamella hat sugarat ad, négy pedig négyet. A td_Glare ezt a folyamatot szimulálja ahelyett, hogy kézzel rajzolná a sugarakat.

A felhasználó beállítja a lamellák számát, a nulla kerek rekeszt jelent, valamint a lamellák elforgatását, kerekségét és a rekesz méretét. A rekeszre por és karcolások is tehetők a valószerűbb, rendezetlenebb mintáért. A fénytörést a látható fény 16 hullámhosszán, 400 és 700 nanométer között számolja, és szabványos színillesztő függvényekkel kombinálja, így a csillagokon megjelenik a valódi objektívekre jellemző enyhe színes szegély. Egy diszperziós szabályzó erősíti vagy gyengíti ezt a hatást.

## Vezérlők és kimenetek

Egy küszöbérték választja ki, mely csúcsfények adnak fénytörést, az erősítés és intenzitás pedig az erősségét állítja. Az alapértelmezett erősítés magas, Kotulla HDR- vagy scene-linear anyaghoz jóval kisebb értéket javasol. A magelnyomás megakadályozza, hogy az erős fényforrások közepe kiégjen. Egy alapból kikapcsolt anamorf csík az anamorf objektívekre jellemző vízszintes kék csíkokat adja hozzá. Kotulla megjegyzi, hogy ez a rész Keijiro Takahashi KinoStreak munkáját említi forrásként. Lágyabb fátyolhoz szórási beállítások is vannak.

A Fuse kimenete lehet a kész kép, csak a fénytörés, a diffrakciós minta, a rekesz alakja, a szórás vagy a csík, ami segít a rétegenkénti kompozitálásban.

## Sebesség

Egy Apple M-sorozatú Macen egy HD-képkocka fél felbontáson 0,14, teljes felbontáson 0,20 másodpercig tartott, betöltéssel és mentéssel együtt. UHD-nál ez 0,50 és 1,50 másodperc volt. A csíkszámítás HD-képkockánként körülbelül 5 ezredmásodpercet adott hozzá. Kotulla tréfásan úgy fogalmazott, hogy a GPU vállalja az éjszakai műszakot a sok apró sugár megfestésével.

## Beszerzés

A td_Glare a We Suck Less fórumon érhető el, amely a Fusion-eszközök fő közössége, a letöltéshez be kell jelentkezni. A fájl a Fusion Fuses mappájába kerül. A Digital Production árat vagy licencet nem említett. Azoknak a grafikusoknak, akik valódi objektívként viselkedő fénytörést szeretnének, alternatívát kínál az általános ragyogási effektusokkal szemben.

Forrás: [Digital Production](https://digitalproduction.com/2026/12/04/fridays-for-fusion-td-glare/), 2026. december 4.
