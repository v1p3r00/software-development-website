---
title: "Servo 0.9: 585 commit, már a Google Docs is betölt, és JavaScript nélküli popoverek érkeztek"
description: "A Rustban írt Servo böngészőmotor 0.9-es kiadása JavaScript nélküli popovereket hoz, kísérleti kapcsolóval betölti a Google Docsot, Speedometer 3.1 eredménye 55 százalékkal nőtt."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, open-source, servo, rust]
date: 2026-12-12 07:24
image: /articles/servo-0-9-google-docs/share-hu.jpg
---

A Servo projekt december 11-én, pénteken kiadta Rustban írt böngészőmotorja 0.9.0-s verzióját. A kiadás 585 commitot tartalmaz 67 közreműködőtől az egy hónappal korábban megjelent 0.8.0 óta. A leglátványosabb mérföldkő, hogy a Google Docs mostantól betölt a Servóban, ha be vannak kapcsolva a kísérleti webplatform-funkciók. A Phoronix ezt úgy jellemezte, hogy „nagy előrelépés a Servo használhatóságában” (a big step forward in usability for Servo).

A Servo a Mozillánál indult Rustban írt kutatási motorként, ma már független nyílt forráskódú projekt. Havonta ad ki új verziót, és beágyazási API-t kínál, hogy más alkalmazások is használhassák webes tartalmak megjelenítésére.

## Popoverek, párbeszédablakok és űrlapok

A kiadási bejegyzés fő újdonsága a HTML popover attribútum támogatása. „A Servo mostantól támogatja a popover attribútumot, így JavaScript nélkül készíthetsz például menüket vagy tooltipeket” (Servo now supports the popover attribute, so you can build things like menus or tooltips without JavaScript), írta a projekt. A popoverek bezáródnak, ha a felhasználó mellékattint vagy megnyomja az Esc-et. A modális párbeszédablakok mostantól blokkolják az oldal többi részét, és mindkettő a legfelső rétegben jelenik meg, a ::backdrop pszeudoelem támogatásával.

Az űrlapkezelés is fejlődött. A Servo megkapta a :user-valid, :user-invalid, :required, :optional, :in-range, :out-of-range és :default pszeudoosztályokat, valamint a :focus-visible és :focus-within támogatást. Működik a showPicker() metódus, a legördülő menük pedig a többi böngészőhöz hasonlóan már egérlenyomásra nyílnak.

CSS-oldalon a kiadás hozza az align-content tulajdonságot blokkonténerekhez és táblázatcellákhoz, a text-underline-offsetet, az új random() függvényt, a dominant-baseline részleges támogatását és az animált @property értékeket. A jobbról balra író elrendezésekben javult a görgetés kezdőpozíciója és a listák behúzása.

## Valódi oldalak és sebesség

A Google Docs mellett ugyanazzal a kísérleti kapcsolóval a WebGPU-demók is működnek. A Cookiebot hozzájárulási ablakai gyorsabbak lettek, és megjelenik a Cloudflare ellenőrző widgetje is, bár az ellenőrzés még nem megy át.

A teljesítményadatok a kiadás legerősebb részei. A Servo Speedometer 3.1 pontszáma a 0.6.0-s verzió 7,66-os értékéről 11,84-re nőtt, ez 55 százalékos javulás. Az átlagos memóriahasználat 2833 MB-ról 1063 MB-ra, a csúcs pedig 4883 MB-ról 1255 MB-ra csökkent. A szövegformázás alapértelmezetten a HarfRustot használja, a matches(), closest() és querySelector() DOM-metódusok pedig gyorsítótárazott, előre feldolgozott szelektorokból dolgoznak.

## Beágyazás és folyamatban lévő munka

A Servót beágyazó fejlesztők számára az androidos buildek mostantól kezelik a képernyő-billentyűzetet, és oldalbetöltési visszahívásokat adnak. A C API-val az alkalmazások vezérelhetik a képkockák időzítését, a WebDriver megvárja az oldalbetöltéseket és az új ablakokat, a beágyazók pedig saját TLS kriptoszolgáltatót adhatnak meg.

Több funkció még kapcsoló mögött van, köztük a függőleges írásmódok, a WebGL 2 fejlesztései, a képernyőolvasós navigáció, a mappafeltöltés, a HTTP-gyorsítótár megőrzése és a WebXR Windowson OpenXR headsetekkel, például a Meta Quest 3-mal.

## Finanszírozás

A projekt 11 új közreműködőt sorol fel ebben a kiadásban. Az ismétlődő adományok havi 7854 dollárt tesznek ki, 3 százalékkal kevesebbet, mint októberben, és 39 olyan GitHub-felhasználó, amely a Servóra épít, a thanks.dev-en keresztül támogatja a projektet.

## Mi jön ezután

A Servo még nem váltja ki a mindennapi böngészőt, a Google Docs és a WebGPU támogatása pedig továbbra is kísérleti kapcsoló mögött van. A jobb oldalkompatibilitás, az alacsonyabb memóriahasználat és a bővülő beágyazási API együtt mégis egyre használhatóbbá teszi azoknak a projekteknek, amelyek kicsi, memóriabiztos megjelenítőmotort keresnek. A havi ütemezés miatt a most kapcsoló mögött lévő funkciókat érdemes figyelni a következő kiadásokban.

Forrás: [Servo blog](https://servo.org/blog/2026/12/11/servo-0.9.0-release/), [Phoronix](https://www.phoronix.com/news/Servo-0.9-Released)
