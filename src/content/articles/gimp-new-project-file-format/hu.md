---
title: "Az XCF utódján dolgoznak a GIMP fejlesztői"
description: "Az 1997 óta használt bináris formátum egyre több korlátba ütközik."
cover: "/images/library/lib-creative-drawing-tablet-2/cover.webp"
coverAlt: "Rajztábla a tollával"
coverCredit: "Fotó: Joe Ravi / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wacom_Intuos4_Pen_Tablet.jpg"
tags: [it-hírek, kreatív eszközök, nyílt forráskód, grafika]
date: 2026-08-21 00:15
---

A GIMP csapata új projektfájl-formátumot fejleszt az XCF utódjaként, amelyet az ingyenes képszerkesztő 1997 óta használ. A tervet a projekt 2026. augusztusi fejlesztési beszámolója jelentette be augusztus 16-án, az OMG! Ubuntu augusztus 20-án írt róla.

## Miért kell változnia az XCF-nek

Az XCF mindent tárol, ami egy GIMP projekthez kell: rétegeket, maszkokat, csatornákat, útvonalakat és beállításokat. Közel három évtizede elég jól végzi a dolgát, és a tartóssága figyelemre méltó: egy 1998-ban XCF-be mentett Google-logó ma is megnyílik a GIMP-ben. A fejlesztők szerint azonban egyre több korlátba ütköznek a bináris szerkezettel. A nagyon nagy vagy összetett projekteket nehéz kezelni, a GIMP 3.6-ra tervezett többoldalas dokumentumok és az animáció pedig túlnőne azon, amire a régi formátumot tervezték.

## Tömörített XML

A beszámoló szerint az új formátum tömörített XML szerkezetű lesz. Ugyanezt az alapelvet használják a LibreOffice OpenDocument fájljai és sok más program: egy tömörített archívum, benne a dokumentum XML leírása és a képadatok. Gyakorlati előny, hogy a GIMP-nek csak a fájl megváltozott részeit kell kiírnia. A mentés gyorsabb lesz, ami nagy képeknél reálisabbá teszi az automatikus mentést is.

A részletek még nyitottak. Az OMG! Ubuntu szerint túl korai még a pontos műszaki részletekről vagy a fájlkiterjesztésről beszélni. A GIMP csapata nem adott meg verziót vagy dátumot a formátum megjelenésére.

## Mi lesz a meglévő fájlokkal

Az XCF nem tűnik el. A GIMP minden jövőbeli verziója betölti az XCF fájlokat, így a régi projektek használhatók maradnak. Ha az új formátum elkészül, a legújabb funkciókat használó projektek alapból abba mentődnek. A GIMP már most is olvas és ír más rétegezett formátumokat, például a Photoshop PSD-t és az OpenRastert (ORA), ezek továbbra is használhatók a más programokkal való cseréhez.

## A beszámoló többi része

Ugyanez a fejlesztési beszámoló más, a következő nagy verzióba szánt munkákat is felsorol. Egy új közreműködő spektrális keverést adott a MyPaint ecseteszközhöz, így a színek inkább valódi festékként keverednek. A szűrők már roncsolásmentesen alkalmazhatók rétegmaszkokra, a Színátmenet eszköz pedig szerkeszthető, roncsolásmentes módot kapott. A PSD-importálás több szöveg- és korrekciós réteget kezel, a GIMP az egyes platformok saját fájlválasztójára tér át, és 78 kurzorikont rajzoltak újra SVG-ben. A következő stabil kiadás, a GIMP 3.2.6 a következő hetekre várható, de hibajavító kiadás lesz, ezen újdonságok többsége nélkül.

Erről írt még a [GIMP](https://www.gimp.org/news/2026/08/16/dev-update-august-2026/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/gimp-new-project-file-format), 2026. augusztus 20.
