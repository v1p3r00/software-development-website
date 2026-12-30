---
title: "Megjelent a Lightpanda 1.0, az AI-ügynököknek és automatizálásnak szánt, Zigben írt böngésző"
description: "Két év béta után kész a nyílt forráskódú motor. A készítői jóval kisebb memóriaigényt mértek, mint a Chrome-nál, de a kompatibilitás hiányos."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, open-source, web-development]
date: 2026-12-30 07:34
image: /articles/lightpanda-1-0-headless-browser/share-hu.jpg
---

Két év béta után elérte az 1.0-s verziót a Lightpanda, egy nyílt forráskódú, felület nélküli böngésző. A kiadásról az InfoQ számolt be 2026. december 29-én. A böngészőt a nulláról írták meg Zig nyelven, és a felület nélküli Chrome alternatívájának szánják AI-ügynökökhöz, adatgyűjtéshez és automatizált feladatokhoz.

A felület nélküli (headless) böngésző úgy nyit meg weboldalakat, hogy közben nem jelenik meg ablak. Programok használják webalkalmazások tesztelésére, oldalak kiolvasására vagy űrlapok kitöltésére.

## Miért lehet kisebb a Chrome-nál

A Lightpanda lefuttatja az oldal JavaScript-kódját, és a memóriában tartja az oldal szerkezetét, az elrendezést viszont csak részben számolja ki. Nem az a célja, hogy a Chrome-hoz hasonlóan kirajzolja az oldalakat, hiszen programok használják, nem emberek.

A fejlesztő cég neve is Lightpanda. Alapítói korábban a BlueBoard nevű webáruház-elemző platformot építették, amely felület nélküli Chrome-mal járt be több millió oldalt. Innen jött a saját motor ötlete.

## A számok a gyártótól származnak

Az alábbi eredményeket a Lightpanda vagy a partnere közölte, nem független labor:

- Egy 933 oldalas bemutató webhely bejárása 25 párhuzamos feladattal 4,81 másodpercig tartott, és legfeljebb 123 MB memóriát használt. A Chrome-nak 46,70 másodperc és 2,0 GB kellett.
- Egy Selenium-mérésben 43 támogatott dokumentációs teszt akár 4,4-szer gyorsabban futott, mint Chrome-ban, nagyjából hetedannyi memóriával.
- A partner DeveloperHub.io szerint az oldalakat előállító szolgáltatásuk terhelése a tizedére esett a váltás után.

Az InfoQ megjegyzi, hogy a bejárási tesztben mért sebesség- és memóriakülönbség nem érvényes minden feladatra.

## A kompatibilitás a gyenge pont

Ugyanez a Selenium-összehasonlítás a korlátokat is megmutatja. A 66 vizsgált tesztből a Lightpanda 43-at teljesített, a Chrome 65-öt.

A projekt 1 739 845 sikeres ellenőrzést jelent a Web Platform Testsben, a böngészők közös tesztgyűjteményében. 2024 novemberében ez a szám még 2645 volt. A mostani sikeres tesztekből körülbelül 1,15 millió a szövegkódolási részből jön, többségük generált karaktertábla. Az összesítés ezért keveset árul el arról, hány valódi weboldal működik.

## Így csatlakozhatsz hozzá

A meglévő szkriptek gyakran megtarthatók. A Puppeteer, a Playwright és a ChromeDP a Chrome DevTools Protocolon át kapcsolódik, a Selenium pedig a WebDriver Classic vagy a WebDriver BiDi szabványt használhatja. Ezeknek a protokolloknak a támogatása még nem teljes.

Az 1.0-s verzió alapból betartatja a CORS-t. Ez az a böngészőszabály, amely korlátozza, hogy egy oldal melyik másik webhelyről kérhet le adatot. Az oldalon belülről ilyen kérést indító szkriptek ezért leállhatnak. A csapat azt javasolja, hogy hagyd bekapcsolva a szabályt. Átmeneti megoldásként ki lehet kapcsolni.

## Mit jelent ez a vállalkozásodnak

Ha sok automatizált böngészőt futtatsz, például árfigyeléshez vagy webes teszteléshez, a kisebb memóriaigény kevesebb szervert jelenthet. Döntés előtt mérd le a saját oldalaidon:

- Válassz ki néhány jellemző feladatot, és futtasd le mindkét böngészőben.
- Az eredményt is hasonlítsd össze, ne csak a sebességet. A gyors futás semmit sem ér, ha hiányoznak az adatok.
- A vizuális ellenőrzéshez, a képernyőképekhez és tartaléknak tartsd meg a Chrome-ot.
- Olvasd el a licencet. A Lightpanda az AGPL-3.0-t használja, amely feltételeket szab, ha módosítod a kódot, és hálózati szolgáltatásként kínálod.

Forrás: [InfoQ](https://www.infoq.com/news/2026/12/lightpanda-1-zig-browser/)
