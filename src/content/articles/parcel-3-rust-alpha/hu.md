---
title: "Rustban írták újra a Parcel webes csomagolót, de egy külső sebességteszt vegyes képet mutat"
description: "A projekt akár 108-szoros gyorsulást mért a Parcel 2-höz képest. Egy külső tesztben gyors a build, az élő frissítés viszont lassabb az Rspacknél."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, programming, web]
date: 2026-12-31 07:22
image: /articles/parcel-3-rust-alpha/share-hu.jpg
---

Az alapoktól újraírták Rustban a Parcelt, azt a nyílt forráskódú eszközt, amely a weboldalak kódját készíti elő a böngészőnek. A Parcel 3 első alfája 2026. november 4-én jelent meg, az InfoQ december 30-án tekintette át, hol tart a projekt. A fejlesztők a 2-es verziónál akár 100-szor gyorsabb buildet ígérnek. Egy külső mérés ennél vegyesebb képet ad.

A csomagoló, angolul bundler, összegyűjti egy oldal szkriptjeit, stílusait és képeit, átalakítja őket, majd olyan fájlokba rendezi, amelyeket a böngésző gyorsan be tud tölteni. A Parcel arról lett ismert, hogy ehhez szinte semmit sem kell beállítani.

## Miért kezdték elölről

A Parcel 2 egyes részei már Rustban készültek, a magja azonban JavaScript maradt. A bejelentés szerint ez fogta vissza a sebességet, mert a szálak nem használhattak közös memóriát, az adatokat pedig újra és újra át kellett alakítani a munkafolyamatok és a nyelvek között.

A 3-as verzió egyetlen, 30 MB-nál kisebb program, amelyhez sem Node.js, sem npm-csomag nem kell. A Parcel 2 a függőségeivel együtt nagyjából 120 MB-ot foglalt.

Bővítményt már Rustban, Góban, Swiftben és C-ben is lehet írni. A JavaScriptes bővítmények továbbra is működnek, de a kis méretű QuickJS motoron futnak, amely teljes terhelésen lassabb a Node.js motorjánál. A csapat csak ritkán futó bővítményekhez ajánlja.

## A projekt saját számai

A bejelentés hideg fejlesztői buildeket hasonlít össze, vagyis olyanokat, amelyek nem használnak korábbról elmentett eredményt:

- **Dokumentációs oldal, nagyjából 340 lap:** 87,59 másodperc helyett 0,81, ez 108-szoros gyorsulás
- **Könyvtár, nagyjából 160 csomag:** 131,47 másodperc helyett 2,71, ez 49-szeres
- **Storybook, nagyjából 100 elem:** 16,62 másodperc helyett 0,57, ez 29-szeres

A dokumentációs oldalnál a memóriahasználat 13,9 GB-ról 2,1 GB-ra esett. A sokat idézett százszoros szám tehát a három eset közül a legjobbat írja le. Az összehasonlítás ráadásul csak a Parcel saját előző verziójára vonatkozik, és az oldal nem közli, milyen gépen mértek.

## Mit mutat egy külső teszt

Az InfoQ egy nyilvános mérést is idéz, amelyet az rstackjs, a versenytárs Rspack fejlesztőcsapata tart karban. A december 23-i eredmények szerint egy Reactos tesztprojekten a Parcel 3 ötödik alfája készítette el a leggyorsabban a gyorsítótár nélküli éles buildet, és fejlesztés közben neki volt a legalacsonyabb a memóriacsúcsa.

A futó oldal kódmódosítás utáni frissítésében viszont lemaradt, márpedig ezt a fejlesztők egész nap érzik. A Parcelnek 193, az Rspacknek 71, az Rsbuildnek 66 ezredmásodperc kellett. A mérés készítői maguk figyelmeztetnek arra, hogy változó GitHub-gépeken futtatják, ezért az eredmények ingadozhatnak.

## Ami még hiányzik

Az alfa egyelőre nem tud TypeScript-deklarációs fájlokat előállítani. Hiányoznak a tömörítő bővítmények, az egyedi csomagoló-bővítmények és az a felület is, amellyel JavaScriptből lehetne vezérelni a Parcelt. A Babel és a PostCSS már nem indul el magától, ha a program megtalálja a beállításfájljukat, így akinek kell, annak kézzel kell felvennie.

A fejlesztők kivették a scope hoistingot is, azt a technikát, amely közös hatókörbe vonja össze a modulokat. Szerintük így kevesebb helyen keletkezhet hiba.

## Mit jelent ez a vállalkozásodnak

A rövidebb build fejlesztői időt és szerverköltséget takarít meg. Egy alfa verzió ettől még nem való élesben futó webshop vagy ügyfélportál alá.

- **Mérj a saját projekteden.** A Parcel 3 a 2-es mellé is telepíthető, így ugyanazon a kódon mindkettőt lemérheted.
- **Nézd meg az élő frissítést is.** A gyors teljes build keveset árul el arról, mennyit vársz minden mentés után.
- **Először írd össze a bővítményeidet.** Ha a Babelre, a PostCSS-re vagy típusdeklarációkra támaszkodsz, tervezés előtt olvasd el az átállási útmutatót.
- **Ne válts csak a sebesség miatt.** Ha a mostani build pár másodperc, az átállás valószínűleg többe kerül, mint amennyit megspórolsz vele.

Forrás: [InfoQ](https://www.infoq.com/news/2026/12/parcel-3-alpha-rust/), [Parcel](https://v3.parceljs.org/blog/v3-alpha/)
