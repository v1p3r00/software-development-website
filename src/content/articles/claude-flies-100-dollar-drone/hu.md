---
title: "Egy fejlesztő 100 dolláros drónra kötötte a Claude-ot"
description: "Oleksandr Gorpynich azt kérte a Claude-tól, hogy a drónnal keressen meg egy képet a falon."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-11 10:00
image: /articles/claude-flies-100-dollar-drone/share-hu.jpg
---

Egy fejlesztő az Anthropic Claude nevű AI-modelljét egy olcsó hobbidrónhoz kapcsolta, és megkérte, hogy repüljön körbe egy szobában, és keressen meg egy képet a falon. Oleksandr Gorpynich december 5-én egy blogbejegyzésben írta le a kísérletet, amelyet kezdetleges koncepcióbizonyításnak nevezett.

## A felállás

Gorpynich egy nagyjából 100 dolláros Ryze Tello drónt használt. Ennek van egy előre néző kamerája és alul egy magasságérzékelője, de akadályérzékelője nincs.

A Claude nem közvetlenül küldött parancsokat a drónnak. Ehelyett egy vezérlőrétegen keresztül hívott meg eszközöket, amely minden javasolt mozdulatot ellenőrzött:

- Egy mélységbecslő modell, a Depth Anything V2, minden kameraképet méterben megadott távolságokká alakított.
- Egy ütközésvédő elutasított minden olyan mozdulatot, amely 0,35 méternél közelebb vitt volna egy látható tárgyhoz.
- Egy képösszevető ellenőrizte, hogy kész-e a feladat.
- A vezérlőréteg minden lépést naplózott.

A drón Wi-Fin kapta a parancsokat, és 960×720 pixeles, másodpercenként 30 képkockás videót küldött.

## A feladat

A Claude-nak fel kellett szállnia, körül kellett néznie a szobában, és addig kellett mozognia, amíg egy referenciakép a kamerakép közepére került, majd a levegőben maradva jelentenie kellett, hogy megtalálta. Gorpynich szerint az utasítás szándékosan rövid volt, mert azt akarta látni, mire képes a Claude nagyrészt magától. A Claude nem látott áttekintő képet a szobáról.

## Lassú, de működik

Minden lépés nagyjából kilenc másodpercig tartott. Körülbelül fél másodperc ment el a kép elkészítésére, egy tized másodperc a mélységbecslésre és nagyjából 5,6 másodperc a Claude válaszára. A drónnak további két-három másodperc kellett a mozgáshoz. Gorpynich szerint az idő nagy részét a modell gondolkodása teszi ki. A késés csökkentésére egy erre szakosodott modellt, gyorsabb szolgáltatót vagy helyben futó modellt javasolt.

A blogján két videót is közzétett a repülésekről. Következtetése az, hogy a kísérlet szerint a mai élvonalbeli modellek valószínűleg képesek ilyesmire.

https://www.youtube.com/watch?v=37oPKedHoZQ

## Miért fontos

A projekt kicsi, de megmutatja, hogyan irányíthatnak az általános AI-modellek fizikai eszközöket, ha a modell és a hardver között biztonsági réteg van. Az ütközésvédő a kulcs: a modell javasol, egy egyszerű, kiszámítható kód pedig eldönti, mi megengedett.

Gorpynich eredeti beszámolója: [blogbejegyzés](https://oleksgorpynich.com/blog/claude-drone).

Forrás: [AI.info](https://ai.info/news/claude-100-dollar-drone-picture-finding-test), 2026. december 7.
