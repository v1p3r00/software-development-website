---
title: "A Mesen3D emulátor 3D-ben futtatná a SNES-játékokat, a Chrono Trigger néhány helyszínével kezd"
description: "A Mesen emulátor korai elágazása játékonkénti grafikus csomagokkal cseréli 3D modellekre a SNES sprite-jait és hátterét. Az első demó négy Chrono Trigger-jelenetet mutat."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Klasszikus 16 bites játékkonzol vezérlővel"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-hírek, gaming, modding, emuláció]
date: 2026-12-21 07:07
image: /articles/mesen3d-snes-games-in-3d/share-hu.jpg
---

Egy új nyílt forráskódú projekt, a Mesen3D azt ígéri, hogy a Super Nintendo játékai teljes 3D grafikával futhatnak. Az emulátort egy BurguerJohn nevű fejlesztő tette közzé a GitHubon. A program szabványos SNES-kazettaképeket futtat, és a támogatott jeleneteket 3D modellekre cseréli. A DSOGaming december 20-án számolt be a projektről. Egyelőre egyetlen demó létezik, amely a Square 1995-ös szerepjátékának, a Chrono Triggernek négy helyszínét dolgozza fel.

## A Mesen elágazása grafikus csomagokkal

A projekt leírása szerint a Mesen3D a Mesen emulátor Windows x64-es elágazása. SourMesen Mesen2 nevű emulátorára és a MesenCE egy helyi változatára épül. Maga az emulátor a szokásos módon futtatja a játékot, a támogatott jeleneteket pedig egy grafikus csomag rajzolja ki.

Minden csomag egy játék egy konkrét kiadásához tartozik. A Mesen3D a kazettafájl SHA-256 lenyomata alapján azonosítja a játékot, és betölti a hozzá illő csomagot. A csomag nélküli kazetták az eredeti SNES-grafikával futnak. Egy csomag tartalmazza az adott játékváltozat grafikai elemeit, forrásfájljait, generátorait, dokumentációját és tesztjeit.

A DSOGaming kiemeli, hogy ez más megközelítés, mint a 3dSen, amely univerzális voxeles módszerrel alakítja 3D-ssé a NES-játékokat. A Mesen3D-hez minden játékhoz külön, kézzel épített csomag kell. Ez több munka, de saját 3D modelleket tesz lehetővé a karakterekhez és a hátterekhez.

## A Chrono Trigger-demó

Eddig csak a Chrono Trigger amerikai változatához készült csomag. Ez Crono házát, a Leene Square-t, a harangot és Gato arénáját fedi le. A játék többi része az eredeti SNES-grafikával jelenik meg.

Az 1-es és 2-es billentyűvel vagy a Ctrl+H kombinációval lehet váltani a 3D csomag és az eredeti látvány között. A Ctrl+0 alaphelyzetbe állítja a kamerát, a Ctrl+G visszaadja az irányítást a játékosnak egy visszajátszás közben, az Esc pedig átugorja az aktuális átvezető jelenetet.

## Követelmények és állapot

A Mesen3D 64 bites Windows 10-en vagy 11-en fut, Direct3D 11-gyel. A kiadás tartalmazza a Pythont és a .NET-et, a futtatható fájl nincs digitálisan aláírva. A játékosnak saját, tömörítetlen .sfc vagy .smc ROM-fájlokra van szüksége, a letöltés nem tartalmaz játékot. A forrásból való fordításhoz Python 3.9 vagy újabb, .NET 8 SDK és C++ eszközökkel telepített Visual Studio 2022 kell. A projekt GPL 3.0 licencű, és nem hivatalosnak nevezi magát.

Ez az első változat, a projekt korai fázisban van. A DSOGaming túl ambiciózusnak tartja az elképzelést, és megjegyzi, hogy a szerző maga sem tudja, be tudja-e fejezni. A tárolóban nincs ütemterv. Van viszont egy útmutató arról, hogyan lehet új játékot hozzáadni, így más modderek is készíthetnek csomagokat.

## Mit jelent ez neked

Ha megvan a Chrono Trigger, és Windowsos géped van, már most kipróbálhatod a négy 3D-s jelenetet, és összehasonlíthatod őket az eredeti grafikával. Egyelőre ne számíts egyetlen játék teljes 3D-s változatára sem. Az igazi kérdés az, hogy más fejlesztők is nekiállnak-e csomagokat építeni, hiszen minden játékhoz saját modellkészlet kell, és ez egyetlen embernek hatalmas munka.

Forrás: [DSOGaming](https://www.dsogaming.com/news/mesen3d-aims-to-let-you-play-your-favourite-snes-games-in-full-3d/), [Mesen3D a GitHubon](https://github.com/BurguerJohn/Mesen3D)
