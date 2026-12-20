---
title: "72 százalékkal csökkenti a macOS képmegjelenítési várakozását Vulkan-játékokban a nyílt forrású HedgehogWSI"
description: "Az MIT-licences eszköz megkerüli a CAMetalLayer szűk keresztmetszetét. M4-es Mac minin a Quake3e 120-ról 2094 FPS-re gyorsult a fejlesztő mérésein."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Gamer monitor tesztábrával"
coverCredit: "Fotó: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-hírek, gaming, macos, nyílt forráskód]
date: 2026-12-20 07:30
image: /articles/hedgehogwsi-macos-input-lag/share-hu.jpg
---

Egy új, nyílt forrású projekt, a HedgehogWSI a Maces játék egyik kevésbé látható gondját célozza: azt a késést, amely egy elkészült képkocka és a képernyőn való megjelenése között telik el. Aleksandr Oreshkin, a CYBERFRACTURE.COM fejlesztője MIT-licenccel tette közzé a kódot a GitHubon. A Wccftech december 19-én arról írt, hogy az eszköz állítása szerint 72 százalékkal csökkenti a macOS-es játékok bemeneti késleltetését. Egy alap M4-es Mac minin a fejlesztő mérése szerint a Quake3e 120-ról 2094 képkocka/másodpercre gyorsult.

## A szűk keresztmetszet

Az eszközt a SHADOWFRAG nevű kompetitív aréna-lövöldözős játék motorjából emelték ki. A projekt leírása szerint a Vulkan-játékok macOS-en fordítórétegeken, például a MoltenVK-n vagy a Mesa KosmicKrisp nevű megoldásán keresztül futnak, amelyek egy CAMetalLayer nextDrawable hívásával kérnek rajzolási felületet. Ebből nagyjából csak három áll rendelkezésre, és a renderelési ciklus képkockánként 6 és 8 ezredmásodperc közötti időt várakozhat, még kikapcsolt VSync mellett is. Ez a tesztgépen 120 FPS körül korlátozza a teljesítményt, akkor is, ha a GPU egy ezredmásodperc alatt elkészítene egy képkockát.

## Hogyan működik a HedgehogWSI

Kikapcsolt VSync esetén a játék saját, képernyőn kívüli textúrák gyűrűjébe renderel. Egy külön, magas prioritású szálon futó Metal 3 megjelenítő mindig a legfrissebb kész képkockát mutatja, amikor a macOS rajzolási felületet ad. Bekapcsolt VSync esetén egy időzítő megtanulja a kijelző ütemét, és a bemenet beolvasása előtt várakozik, így a játék a lehető legkésőbb olvassa be a mozdulatokat. A Wccftech az NVIDIA Reflexhez hasonlítja az elvet. A projekt nyers egérbemenet-kezelést is hoz.

A csomagban van egy C11-es SDK, egy Vulkan-réteg és egy mérőeszköz, valamint javítások a MoltenVK, a KosmicKrisp és az SDL3 fejlesztőinek. Egy későbbi frissítés a CrossOver támogatását is hozzáadta, ez a kereskedelmi eszköz Windows-játékok futtatására szolgál macOS-en. Ha a környezeti változók nincsenek beállítva, minden a gyári módon működik.

## Mit jelent a 72 százalék

A fő számhoz magyarázat kell. A leírás szerint a MoltenVK-n a bemenet utáni várakozás 72,2 százalékkal csökkent, 6,50-ről 1,81 ezredmásodpercre, 120 FPS-re rögzített képfrissítés mellett. A KosmicKrisp esetében a csökkenés 66,8 százalék. Ezek az adatok Vulkan-réteg időméréseiből és képkockánkénti naplókból származnak, nem a teljes egértől a képernyőig tartó késleltetés hardveres méréséből. A fejlesztő a fotodiódás ellenőrzést a későbbi feladatok közé sorolja.

A képfrissítésben a könnyebb játékoknál nagy a nyereség. Az M4-es Mac minin, macOS 27.2.1 alatt a Quake3e 720p-ben 120,0-ról 2093,7 FPS-re gyorsult a MoltenVK-n. A vkQuake a MoltenVK-n 120-ról 507,5, a KosmicKrispen 945,6 FPS-re ugrott. Egy Reddit-felhasználó a DOOM-Recomp projekttel futtatott Doom 2016-ban is javulást jelzett egy M1 Max gépen.

## Korlátok

A HedgehogWSI nem váltja ki a MoltenVK-t, és nem fordít shadereket. A GPU által korlátozott játékok nem gyorsulnak, a leírás pedig arra figyelmeztet, hogy a korlátlan renderelés növeli a fogyasztást és a hőtermelést, ezért akkumulátoros használatnál érdemes képkockakorlátot beállítani. A MoltenVK-t közvetlenül linkelő, Hardened Runtime alatt futó alkalmazásokhoz a külön bekapcsolható javítások kellenek. Minden teljesítményadat a fejlesztő saját mérése.

## Mit jelent ez neked

Ha gyors lövöldözős vagy régebbi Vulkan-játékokat futtatsz Apple Silicon Macen, főleg magas frissítésű kijelzővel, a HedgehogWSI érezhetően reszponzívabbá teheti a játékot. A beállításhoz egyelőre javított könyvtárakat kell fordítani és környezeti változókat beállítani, ezért ez inkább a technikailag jártas felhasználóknak szól. A nagy AAA-játékok, amelyek amúgy is küzdenek a 60 FPS-ért, alig profitálnak belőle. A szélesebb hatás azon múlik, hogy a MoltenVK és a KosmicKrisp átveszi-e a javításokat.

Forrás: [Wccftech](https://wccftech.com/hedgehogwsi-reduces-macos-gaming-input-lag-72-percent/), [GitHub](https://github.com/masterhej/HedgehogWSI)
