---
title: "Közelebb kerülhet a Doom 3 path tracing modja"
description: "A modderek új eredményeket mutattak a 2004-es lövölde teljes sugárkövetéses fényeiből."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Két monitor, billentyűzet és egér egy gamer szoba asztalán"
coverCredit: "Fotó: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-hírek, játékok, modding]
date: 2026-04-29 14:15
---

A Doom 3 útkövetéses (path tracing) változata egy lépéssel közelebb kerülhetett. Justin Marshall modder DirectX 12 és DirectX Raytracing (DXR) támogatást adott a Doom 3 hivatalos pályaszerkesztőjéhez. A DSOGaming 2026. április 29-én számolt be a munkáról.

## Miért nehéz eset a Doom 3

A Doom 3 2004-ben jelent meg, és az OpenGL-re épülő id Tech 4 motoron fut. Emiatt nehéz használni az Nvidia RTX Remix eszközével, amellyel a modderek útkövetést adnak régebbi PC-s játékokhoz. Az RTX Remix a rögzített funkciós megjelenítést használó játékok DirectX 8 és DirectX 9 hívásait fogja el, egy OpenGL-es játékba, mint a Doom 3, nem tud egyszerűen bekapcsolódni.

Egy Doom 3-hoz készülő útkövetéses modnak ezért más utat kell választania: magát a renderelőt kell bővíteni vagy olyanra cserélni, amely támogatja a sugárkövetést.

## Mit csinált Marshall

Marshall első lépése az id Software által a játékkal kiadott pályaszerkesztő volt. Azzal, hogy DX12 és DXR renderelőt adott a szerkesztőhöz, Marshall már sugárkövetésre képes megjelenítési úttal rendelkezik a Doom 3 eszközláncán belül. A DSOGaming ezt lépésnek tekinti afelé, hogy ugyanez a technológia magába a játékba is bekerüljön.

Az id Tech 4 forráskódja 2011 óta nyilvános a GPL licenc alatt, ami lehetővé teszi az ilyen mély motorszintű munkát.

## Mi következik

Megjelenési dátum és játszható változat még nincs. Egy teljes modnak az új renderelőt a játékba is be kell vinnie, és kezelnie kell a Doom 3 dinamikus fényeit és árnyékait, amelyek a horrorhangulat alapját adják. Az útkövetés valósághű fényvisszaverődéssel és lágy árnyékokkal egészen másképp mutathatná a sötét folyosókat.

A Doom 3-nak hosszú moddertörténete van, köztük olyan közösségi forrásportokkal, mint a dhewm3 és az RBDOOM-3-BFG, amelyek modern rendszereken is futtathatóvá teszik a játékot.

Forrás: [DSOGaming](https://www.dsogaming.com/news/we-may-be-one-step-closer-to-a-doom-3-path-tracing-mod/), 2026. április 29.
