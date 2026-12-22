---
title: "darktable 5.8: széles színterű és HDR megjelenítés Waylanden, szerver az MI-asszisztenseknek"
description: "A nyílt forráskódú RAW-képszerkesztő Linuxon már HDR-ben is megjeleníti a képet, filmszimulációs tónusleképezőt kap, és MCP-szervert is ad."
cover: "/images/library/lib-creative-photographer/cover.webp"
coverAlt: "Fotós állványra szerelt fényképezőgéppel"
coverCredit: "Fotó: ShenandoahNPS / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Photographer_with_Camera_and_Tripod_(51832409816).jpg"
tags: [it-hírek, creative-tools, open-source, fotózás]
date: 2026-12-22 07:20
image: /articles/darktable-5-8-released/share-hu.jpg
---

Megjelent a darktable 5.8, a nyílt forráskódú RAW-képszerkesztő új, funkciókat is hozó verziója. A legfontosabb újdonság a széles színterű és HDR megjelenítés a Waylandet használó linuxos asztalokon. A kiadásról a Phoronix december 21-én számolt be. A frissítésben van egy analóg filmet utánzó új tónusleképező is, valamint egy szerverprogram, amelyen keresztül MI-asszisztensek dolgozhatnak az alkalmazással.

## HDR és széles színtér Waylanden

A széles színterű kijelzők telítettebb színeket mutatnak, mint a hagyományos sRGB monitorok, a HDR pedig nagyobb fényerő-tartományt ad hozzá. Ehhez az alkalmazásnak közölnie kell az asztali környezettel, milyen színtérben van a képe. Waylanden erre való a color-management-v1 protokoll, amelyet a darktable 5.8 közvetlenül támogat.

A munka során a program teljes megjelenítési láncát átdolgozták. A fejlesztők a beolvasztási kérésben azt írják: „Az első natív háttérmodul a Wayland color-management-v1, amely elhozza a széles színtér és a HDR egyeztetését.”

Egy másik eredményt ennél is fontosabbnak tartanak. Az előnézetnek, pontosabban a próbanézetnek „mostantól mindig egyeznie kell az exporttal”. A fotósoknak ez azt jelenti, hogy a képernyőn ellenőrzött kép és az exportált fájl elvileg nem tér el egymástól.

Három dolog kell hozzá: friss linuxos asztali környezet, a Wayland színkezelését támogató kompozitor és olyan kijelző, amely meg tudja jeleníteni a tágabb tartományt.

## Kerülőmegoldások a GTK4-ig

A darktable felülete még mindig a GTK3-ra, az eszközkészlet régebbi változatára épül. A fejlesztők nem rejtik véka alá a véleményüket, és „néhány csúnya kerülőmegoldást” említenek a kódban. Arra számítanak, hogy a GTK4-re való átállás után egyszerűbb lesz a helyzet. Ennek időpontját a Phoronix cikke nem közli.

## Filmes hangulat és MCP-szerver

Az új tónusleképező analóg filmet szimulál. A tónusleképezés az a lépés, amely a fényképezőgép érzékelője által rögzített nagy fényerő-tartományt beilleszti abba, amit egy kijelző vagy egy nyomat vissza tud adni, ezért erősen meghatározza a kép karakterét.

A másik új rész egy külön program, a darktable-mcp. Az MCP (Model Context Protocol) nyílt szabvány, amellyel az MI-modellek külső eszközöket és adatokat használhatnak. A szerverrel egy nyelvi modell is bekapcsolható a darktable munkafolyamataiba. Azt, hogy pontosan milyen műveletek érhetők el, a Phoronix nem részletezi.

A kiadás a meglévő modulokon és a felület több részén is javít. A teljes lista a GitHubon, a kiadási jegyzetekben olvasható.

## Mit jelent ez neked

Ha Linuxon, széles színterű vagy HDR monitoron szerkesztesz fotókat, érdemes kipróbálnod ezt a verziót. Mielőtt a napi munkát is átviszed rá, vess össze néhány exportált fájlt az előnézettel. Mint minden nagyobb frissítésnél, előbb itt is ments biztonsági másolatot a darktable könyvtáradról és a beállításaidról, mert egy régebbi verzió később esetleg nem tudja megnyitni őket. Ha nem használsz MI-eszközöket, az MCP-szerverrel nem kell foglalkoznod, hiszen külön program.

Forrás: [Phoronix](https://www.phoronix.com/news/Darktable-5.8-Released)
