---
title: "Markdown-támogatást kapott a LibreOffice 26.2"
description: "Többfelhasználós Base-t és jobb Excel-beillesztést is hoz."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Grafikus rajzol egy tollas kijelzőn"
coverCredit: "Fotó: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-hírek, kreatív eszközök, irodai programok, nyílt forráskód]
date: 2026-02-04 13:15
---

Megjelent a LibreOffice 26.2, és az egyik legfontosabb újdonsága a Markdown-fájlok támogatása. Az OMG! Ubuntu 2026. február 4-én számolt be a kiadásról. A The Document Foundation ingyenes irodai csomagja mostantól Markdownt is be tud olvasni és exportálni, több helyen gyorsabb lett, és a Writer, a Calc, a Base és az Impress is változott.

## Markdown és Base

A Writer mostantól meg tudja nyitni és el tudja menteni a .md fájlokat, és a vágólapról is be tud illeszteni Markdownt. Az importált tartalom formázásához ODT- és DOCX-sablonok is használhatók. A Base adatbázis-kezelőben mostantól többen is szerkeszthetik egyszerre ugyanazt az adatbázist. Az OMG! Ubuntu szerint a Base így valóban többfelhasználós lett, és a fájlzárolás miatt már nem kell egymásra várni.

## Calc, Writer és Impress

A Calc a BIFF12 vágólaptámogatásnak köszönhetően nagy adathalmazokat is be tud illeszteni az Excelből, és XLSX-be mentéskor mostantól az „Excel 2010–365 Spreadsheet” az alapértelmezett formátum. A rendezés párbeszédablakban megjelent a természetes rendezés, így az „elem 2” az „elem 10” elé kerül. Összekötő alakzatok mostantól a Calcban is elérhetők.

A Writer jobban kezeli az egymásra épülő követett változtatások ütközéseit. Bekerült a bekezdések Kezdet és Vég igazítása, valamint a szövegirány opcionális automatikus felismerése. Ha az automatikus feliratozás be van kapcsolva, egyetlen beillesztett kép automatikusan feliratot kap. Windowson az Impress a GStreamer helyett a Microsoft Media Foundationnel játssza le a médiát.

## Sebesség és egyéb változások

Gyorsabb lett a görgetés a rejtett oszlopokat tartalmazó Calc-táblázatokban, és a 3D diagramok mozgatása is. Az ePub-export gyorsabb, és folyamatjelzőt is mutat, Linuxon pedig gyorsabban jelennek meg az SVG-minták. A BASIC szerkesztő kísérleti kódkiegészítést kapott. A párbeszédablakokban vízszintes fülek is lehetnek, és megjelent a kísérleti „ODF Wholesome Encryption”, amely a teljes dokumentumfájlt titkosítja. A beépített Python a 3.12-es verzió.

Egy változás a régebbi gépeket érinti. A hivatalos linuxos buildekhez mostantól x86-64-v2 utasításkészletet támogató processzor kell, így a nagyjából 2009 előtti processzorral szerelt gépeken disztribúciós csomag vagy régebbi build szükséges.

## Beszerzés

A windowsos, macOS-es és linuxos letöltések, köztük az Ubuntuhoz való DEB-csomagok, a LibreOffice weboldalán érhetők el. A Snap és a Flathub változat általában egy napon belül követi. Az Ubuntu nem viszi át az új LibreOffice-kiadásokat a régebbi LTS verziókra, így a 24.04 és a 22.04 felhasználói a Snapet, a Flatpaket vagy egy PPA-t használhatják. A LibreOffice 26.2 az áprilisi Ubuntu 26.04 LTS része lesz.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/libreoffice-26-2-new-features), 2026. február 4.
