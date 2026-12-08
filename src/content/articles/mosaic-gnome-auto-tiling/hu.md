---
title: "Automatikus ablakcsempézést ad a GNOME Shellhez a Mosaic"
description: "A bővítmény a GNOME 45-tel és újabbakkal működik, és gyorsbeállítás-kapcsolója is van."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, asztali környezet, nyílt forráskód]
date: 2026-07-30 02:15
---

A Mosaic nevű GNOME Shell bővítmény automatikus ablakcsempézést ad a GNOME asztalhoz, amely igény szerint be- és kikapcsolható. Az OMG! Ubuntu 2026. július 29-én mutatta be. A GNOME 45-ös és újabb verzióival működik, és a hivatalos GNOME bővítményoldalról telepíthető.

## Mit csinál

Ha az automatikus csempézés be van kapcsolva, az ablakok átfedés nélkül rendeződnek el a képernyőn. Minden új ablak helyet kap, amikor megnyílik, a többi pedig összehúzódik, hogy helyet adjon neki. Kikapcsolt állapotban visszatér a GNOME szokásos lebegő módja, bár néhány csempézési funkció ekkor is elérhető. A két mód között a Gyorsbeállításokban lévő kapcsolóval lehet váltani.

A Mosaic a GitHub-oldala szerint fa alapú, i3-stílusú megközelítést használ. Ebben az i3 csempéző ablakkezelőből ismert modellben a képernyő tárolókra oszlik, amelyek vízszintesen vagy függőlegesen tovább oszthatók, mint egy fa ágai.

## Eredet

A Mosaic a Pop Shell elágazásaként indult, amelyet a System76 készített a Pop!_OS disztribúciójához. A projekt szerint Tobias Bernard GNOME-tervező „Rethinking Window Management” című blogbejegyzése ihlette, amely arról szól, hogyan illeszkedhetne a csempézés a GNOME-ba. A fejlesztő célja egyszerű és intuitív ablakkezelés, minimális beállítással és ésszerű alapértékekkel. A kód a GitHubon, a jardon fiók alatt érhető el.

## Billentyűparancsok

- Super + Enter: belépés az ablakkezelő módba.
- O: a felosztás irányának váltása.
- Nyílbillentyűk vagy vim-billentyűk: az aktív ablak mozgatása.
- Ctrl + nyilak, majd Enter: az ablak cseréje egy másikkal.
- Super + G: váltás lebegő és csempézett mód között.
- Super + R: átméretező mód.

Az OMG! Ubuntu tapasztalata szerint néhány billentyűparancs nem mindig reagált, vagy az aktív alkalmazás elkapta, és az átméretezés megbízhatóbb volt, ha az ablakok közötti réseket egérrel húzták.

## Telepítés

A legegyszerűbb az extensions.gnome.org oldalon a 8502-es számú bővítmény telepítése, lehetőleg az Extension Manager alkalmazással. A forrásból fordítás több billentyűparancsot engedélyez, de megváltoztat néhány GNOME Shell-parancsot. Az Ubuntu felhasználóinak előbb ki kell kapcsolniuk az Ubuntu beépített csempézési segédjét a Beállítások, Asztal menüben, hogy ne legyen ütközés.

## Összehasonlítás

Az OMG! Ubuntu szerint a Mosaic egyszerűbb, mint a Tiling Shell, egy másik népszerű bővítmény, amely egyéni elrendezéseket és több beállítást kínál. Azoknak, akik csak néha szeretnének csempézni anélkül, hogy egy teljes csempéző ablakkezelőt megtanulnának, az igény szerinti kapcsoló praktikus középút.

Erről írt még a [GNOME Extensions](https://extensions.gnome.org/extension/8502/mosaic).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/mosaic-automatic-window-tiling-gnome-shell), 2026. július 30.
