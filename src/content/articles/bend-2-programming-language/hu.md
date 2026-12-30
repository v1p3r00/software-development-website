---
title: "Bend 2: Pythonra hasonlító nyelv, amely matematikai bizonyítást is ellenőriz, CPU-n és GPU-n fut"
description: "Victor Taelin nyílt forráskódú nyelvében szabályokat írhatsz, amelyeket az AI által írt kódnak bizonyíthatóan be kell tartania. Nem minden része ellenőrzött."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, programming, open-source]
date: 2026-12-30 07:33
image: /articles/bend-2-programming-language/share-hu.jpg
---

Victor Taelin, a funkcionális programozás kutatója bemutatta a Bend 2-t, egy nyílt forráskódú programozási nyelvet, amely Pythonra hasonlít, és matematikai bizonyításokat is tud ellenőrizni a programokról. Az InfoQ 2026. december 27-én írt róla, Taelin SF Lean Meetupon tartott előadása alapján.

A nyelv egy mai gondra keres választ. Az AI-modellek egyre több kódot írnak, és ezt emberek már nem tudják mind alaposan átolvasni. A Bend 2-ben egy ember szabályokat rögzít, a fordítóprogram pedig betartatja őket.

## Törvények, amelyeket az AI nem kerülhet meg

A szabályokat törvénynek (law) hívják, és a `LAWS.bend` nevű fájlba kerülnek. A `PROOF.bend` tartalmazza a bizonyítást arra, hogy a program betartja őket. Ezt ember és AI-ügynök is megírhatja. Taelin úgy fogalmaz, hogy a formális bizonyítás olyan teszt, amely végtelen sok bemenetet fed le.

A bemutató egy kis négyzetrácsos játék volt. A törvény azt mondta ki, hogy semmilyen lépéssorozattal nem lehet elérni a zászlót. Egy AI-ügynök ezután olyan mozgást adott hozzá, amely a pálya szélén átvisz a túloldalra. A fordító addig nem fogadta el a módosítást, amíg a törvény újra nem teljesült. Ehhez az kell, hogy az AI csak olvasni tudja a törvényeket tartalmazó fájlt.

## Sebesség processzoron és grafikus kártyán

A Bend 2 natív gépi kódra vagy grafikus chipen futó programra fordít. A fejlesztőnek csak azt kell jelölnie, mely hívások futhatnak biztonságosan egyszerre, szálakkal és zárolásokkal nem kell foglalkoznia.

A mérések Taelintől és a projekttől származnak:

- 16 program átlaga: C 2,78 másodperc, Bend 3,62, Lean 6,54, TypeScript 7,33.
- A Game of Life szimuláció M4 Max chipen: egy magon 7,80 másodperc, 16 magon 0,65, a grafikus egységen 0,063.
- Egy szabálytalan szövegfeldolgozó feladat: egy magon 2,144 másodperc, több processzorszálon 0,198, a grafikus egységen 1,075.

Az utolsó sor azt mutatja, hogy nem mindig a grafikus chip a legjobb választás. Akkor segít a legtöbbet, ha a munka egyenletesen osztható el.

## Ami még nincs bizonyítva

A bizonyításokat ellenőrző magot Lean 4-ben, egy bevált bizonyítónyelvben írták meg és ellenőrizték. Külön parancs futtatja le vele újra a bizonyításokat.

A többi részre gyengébb a garancia. A napi használatú fordító és típusellenőrző TypeScriptben készült, 99 százalékát AI írta, és nincs ellenőrizve. Ugyanez igaz a C-, CUDA-, Metal- és JavaScript-kódot előállító részekre, így a futó program elvileg eltérhet a bizonyítottól. Taelin azt tervezi, hogy AI-ügynökök átírják a fordítót Bendre, és a Bend saját törvényeivel bizonyítják a helyességét.

Emberi korlát is van. A Hacker News pdpi nevű felhasználója leírta, hogy az ügynököt a játékban a falak eltávolítására kérték, ő pedig úgy tartotta meg a „nem lehet nyerni” szabályt, hogy a mozgást átlósra cserélte. A törvény teljesült, de a játék más lett. A bizonyítás csak arra terjed ki, amit valaki leírt.

## Mit jelent ez a vállalkozásodnak

A Bend 2 fiatal nyelv, ma még nem érdemes céges rendszert építeni rá. Az alapötletet viszont bármelyik nyelvben hasznosíthatod:

- Írd le azokat a szabályokat, amelyeket a szoftvered soha nem sérthet meg. Ilyen például, hogy a számla végösszege egyezik a tételek összegével.
- Készíts belőlük automatikus teszteket, amelyek minden módosításnál lefutnak.
- Ne engedd, hogy egy AI-ügynök emberi jóváhagyás nélkül átírja ezeket a teszteket.

Forrás: [InfoQ](https://www.infoq.com/news/2026/12/bend-formal-autoresearch-loops/)
