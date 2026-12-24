---
title: "A Chrome 157-ben már élő HTML-elemeket is lehet vászonra rajzolni"
description: "A HTML-in-Canvas API alapból bekapcsolt a Chrome-ban. A szöveg kijelölhető és felolvasható marad, a Firefox és a Safari viszont még nem támogatja."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, web-development, browsers]
date: 2026-12-24 07:21
image: /articles/chrome-157-html-in-canvas/share-hu.jpg
---

A Chrome 157 alapértelmezetten bekapcsolja a HTML-in-Canvas API-t, így a webfejlesztők működő HTML-elemeket rajzolhatnak a `<canvas>` elembe, vagyis a vászonra. Az InfoQ december 22-én mutatta be részletesen a funkciót. A Google Chrome-csapata október 26-án jelentette be a stabil változatot, nagyjából kétévnyi kísérletezés és egy nyilvános próbaidőszak után.

## Milyen gondot old meg

A canvas egy rajzfelület a weboldalon. Tervezőprogramok, térképek, játékok és 3D-s jelenetek használják, mert gyors, és minden képpont felett teljes ellenőrzést ad. A böngésző viszont csak egy képet lát belőle. A benne lévő szöveget nem lehet kijelölni, a képernyőolvasó nem tudja felolvasni, és az oldalon belüli keresés sem találja meg, hacsak a fejlesztő nem készít hozzá külön pótmegoldást.

Eddig sok csapat hagyományos HTML-t helyezett a vászon fölé, vagy olyan könyvtárat használt, mint a html2canvas. Az InfoQ szerint ez tömörítve körülbelül 45 kB, és egyszeri képet készít, nem élő elemet.

Az új API-val a vásznon lévő űrlapok, gombok és szövegek valódi elemek maradnak. A Chrome bejelentése szerint továbbra is működik a szövegkijelölés, a másolás, az automatikus kitöltés, a fordítás, a böngészőbővítmények és az akadálymentességi fa.

## Hogyan működik

Az alapváltozat két lépés. A fejlesztő a `content="drawable"` attribútumot adja a vászonhoz, a benne lévő elemeket pedig a `drawable` attribútummal jelöli meg. Ezután 2D-s vásznon a `drawElementImage()` hívás rajzolja ki az elemet a megadott helyre.

WebGL és WebGPU esetén az elemből textúra lesz, amely egy 3D-s tárgyra is rákerülhet. Ilyenkor a fejlesztő az `updateElementGeometry()` hívással azt is közölheti a böngészővel, hová került az elem, hogy a kattintás jó helyre érkezzen. 2D-ben ez magától megtörténik.

A próbaidőszak alatt változtak a nevek. Az eredeti `layoutsubtree` attribútumból `content="drawable"` lett, a Chrome 155 pedig a WebGL- és WebGPU-metódusokat módosította. A régebbi példák és leírások ezért lehet, hogy már nem működnek.

## A könyvtárak már alkalmazkodnak

A Three.js kísérleti támogatást ad. A PlayCanvas, a Babylon.js és a 8.19.0-s verzió óta a PixiJS is tud HTML-t textúraként használni. A Google jelzi, hogy ezeket a könyvtárakat nem maga fejleszti és nem is támogatja.

## A többi böngésző

Az Edge 157 a közös Chromium motoron keresztül kapja meg a funkciót. A Firefoxban és a Safariban nincs megvalósítva. Az InfoQ szerint a Safari motorja, a WebKit támogatónak jelölte az álláspontját. A Mozilla kompatibilitási aggályokat vetett fel, és tart az ujjlenyomatvételtől is, vagyis attól, hogy a látogatókat az oldal kirajzolásának apró eltéréseiből ismerik fel.

A javaslat a HTML-szabványt gondozó WHATWG folyamatában a 3. szakasznál tart. Az InfoQ egy Hacker News-beszélgetésből az akadálymentességgel és a lehetséges visszaélésekkel kapcsolatos aggodalmakat is említ.

## Mit jelent ez a vállalkozásodnak

Egy átlagos céges honlapnak erre nincs szüksége. Akkor érdekes, ha termékkonfigurátort, online szerkesztőt, térképet, adatokat mutató irányítópultot vagy böngészős játékot üzemeltetsz, amely vászonra rajzolja a felületét.

Ha ez rád illik, ezeket beszéld át a fejlesztőiddel:

- Egyelőre kiegészítésként kezeld. A Firefoxot és Safarit használó látogatóknak működő alternatíva kell, például a mostani HTML-réteg. A Chrome útmutatója szerint a támogatás úgy ellenőrizhető, hogy beállítod egy vászon `content` értékét, majd visszaolvasod.
- Ott kezdd, ahol ma gyenge az akadálymentesség, például a vászonra rajzolt űrlapoknál és feliratoknál.
- Tesztelj képernyőolvasóval és billentyűzettel. Az API lehetővé teszi az akadálymentes tartalmat, de az oldalt ehhez továbbra is jól kell megépíteni.
- Nagyobb átírás előtt kövesd a szabvány alakulását, mert a metódusok neve egyszer már változott.

Források: [InfoQ](https://www.infoq.com/news/2026/12/chrome-html-in-canvas/), [Chrome for Developers](https://developer.chrome.com/blog/html-in-canvas)
