---
title: "ESP32 hajt egy órát, amelyen ábécérendben állnak a számok"
description: "Az átalakított IKEA-óra léptetőmotorokkal, Hall-szenzoros nullázással és NTP-időszinkronnal működik."
cover: "/images/library/lib-maker-arduino/cover.webp"
coverAlt: "Arduino lapra rakott bővítőpanelek"
coverCredit: "Fotó: Kushagra Keshari / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Multiple_shields_stacked_on_an_Arduino_board.jpg"
tags: [it-hírek, maker, elektronika]
date: 2026-12-07 03:15
---

Torsten Martinsen, a dániai Aalborgban működő Hal9k hackerspace tagja olyan faliórát készített, amelyen a számok nem 1-től 12-ig, hanem ábécérendben követik egymást. Az ötlet egy internetes mémből jött, a Hackaday december 6-án írt az építésről. A cikk szerint csak idő kérdése volt, hogy egy ilyen óra a digitális világból a fizikaiba is átkerüljön.

## Dán ábécé, nem angol

A számok az egytől tizenkettőig terjedő számnevek dán írásmódja szerint sorakoznak. Aki nem beszél dánul, annak a sorrend véletlenszerűnek tűnik. Az óramutató ezen az ábécésorrenden halad végig, a perc- és másodpercmutató viszont a szokásos módon kering a számlapon.

## IKEA-tokból ESP32-es óra

Az alap egy IKEA PLUTTIS óra, amelyet már nem árulnak. Martinsen hasonló modellként a TALLSPARV-ot ajánlja. Az eredetiből csak a tokot és a mutatókat tartotta meg. Az analóg szerkezetet egy ESP32 mikrovezérlővel irányított digitális hajtás váltotta.

Minden mutatónak saját léptetőmotorja van. Az első 10 mm-es motorok túl gyengék voltak, ezért 20 mm-esekre váltott. A gumiszíjak 3D nyomtatott tárcsákkal túl sokat csúsztak, ezért a végleges változat vásárolt műanyag fogaskerekeket és csigahajtást használ. Minden fogaskerék egy 3D nyomtatott kerékre van rögzítve, amely golyóscsapágyban forog, és úgynevezett crush ribs bordák biztosítják a szoros illeszkedést a csapágy és a mutató között. Minden tárcsában egy mágnes működtet egy SS49E Hall-szenzort, ezzel találja meg az óra a mutatók alaphelyzetét. Az órahajtás egy második fogaskereket használ, hogy az óra ne legyen túl mély.

## Szoftver

Az óra wifin, SNTP szerverről kapja a pontos időt. Egy kis weboldalon kézzel is vezérelhető, egy OLED kijelző pedig az IP-címét mutatja. Martinsen az alkatrészeket a build123d nevű Python CAD-könyvtárral tervezte.

A [Hal9k oldalán](https://www.hal9k.dk/alphaclock/) rövid videók is vannak az alaphelyzet megkereséséről és egy óraváltásról. A kód és a CAD fájlok a [GitHubon](https://github.com/bullestock/alphaclock/) érhetők el, így bárki megépítheti a saját változatát, akár más nyelv ábécéje szerint rendezett számokkal is.

Forrás: [Hackaday](https://hackaday.com/2026/12/06/running-a-clock-alphabetically/), 2026. december 6.
