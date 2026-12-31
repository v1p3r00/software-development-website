---
title: "Nem hivatalos PC-portot kapott a Killzone 3, 4K-ban 120 fps-sel is fut"
description: "A K3XPC natív windowsos programmá fordítja a PS3-as lövöldözőst. Saját lemezes példány kell hozzá, online többjátékos mód pedig nincs benne."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, gaming, modding]
date: 2026-12-31 07:17
image: /articles/killzone-3-unofficial-pc-port/share-hu.jpg
---

Windowsos PC-n is játszható a Killzone 3, amelyet a Sony csak PlayStation 3-ra adott ki. A K3XPC nevű nem hivatalos rajongói projektről a DSOGaming 2026. december 29-én számolt be. A port egy dodoflump nevű fejlesztőtől származik, aki december folyamán a [Killzone 2 hasonló változatát](/hu/articles/killzone-2-unofficial-pc-port/) is kiadta.

A DSOGaming szerint ebben a hónapban az első Killzone is kapott nem hivatalos PC-s változatot, így a sorozat mindhárom számozott része PS3-emulátor nélkül játszható számítógépen.

## Lefordítva, eredeti külsővel

A projekt oldala szerint a K3XPC nem emulátor. A PS3-as kódot a hagyományos PC-s processzorok utasításaira fordítja, a képet pedig a Vulkan grafikus felületen át rajzolja ki. A játék saját shadereit használja, tehát nem felújított kiadás. Az árnyékok, a látótávolság és a látószög alapból a PS3-as értékeken állnak.

Innen lehet feljebb lépni:

- **Kép:** legfeljebb 4K felbontás, ultraszéles formátumok 32:9-ig, HDR és a játék 3D-s módja
- **Sebesség:** 30 és 120 fps közötti korlát, a monitorhoz igazítás vagy korlátlan mód
- **Irányítás:** egér és billentyűzet szabadon kiosztható gombokkal, továbbá Xbox-, DualShock 4- és DualSense-kontroller rezgéssel
- **Effektek:** a mozgási elmosódás, a filmszemcse, a mélységélesség és más hatások egyenként kikapcsolhatók

Az átvezetők 30 fps-sel vagy a játék sebességével futhatnak. A portban a PC-n tárolt trófeák, osztott képernyős kooperatív mód és 20 nyelv is van.

## Teljesítmény három gépen

A DSOGaming által közölt számok mérsékelt gépigényre utalnak. Egy GeForce RTX 3080-nal és Core i7-13700KF-fel szerelt PC 4K-ban tartotta a 120 fps-t. Ugyanezt tudta egy Radeon RX 6700 XT-re és Ryzen 7 5800X3D-re épülő gép, amely 1440p-ben, korlát nélkül 150-180 fps-ig jutott.

A ROG Ally kézi gép 25 watton 1080p-ben, 15 watton pedig 900p-ben ért el 60-70 fps-t. A projekt oldala szerint a portot eddig csak ezen a három gépen tesztelték, Intel grafikával még nem próbálták.

## Ami hiányzik

Online többjátékos mód nincs. A gépi ellenfelek elleni BOTZONE működik, a térképcsomagokkal együtt is, ha a játékosnak megvannak. A PS3-as kontrollereket és a PlayStation Move-ot nem támogatja, és Linuxra vagy Steam Deckre sincs belőle kiadás.

A letölthető csomag a játék egyetlen részét sem tartalmazza. Saját Killzone 3 lemez kell hozzá amerikai, európai vagy ázsiai kiadásban, valamint az 1.14-es frissítés, amelynek két fájlját külön eszközökkel kell visszafejteni. Az európai és az ázsiai kiadást kevesebbet tesztelték.

Az oldal rögzíti, hogy a Killzone a Sony Interactive Entertainment védjegye, a projektet pedig nem a Sony vagy a Guerrilla Games készítette, és nem is támogatják. A Sony reakciójáról egyik forrás sem ír. A rajongói portok gyorsan eltűnhetnek: decemberben a Take-Two levetette a GitHubról a [GTA VI nem hivatalos PC-s változatát](/hu/articles/take-two-gta-6-pc-port-takedown/).

## Mit jelent ez neked

64 bites Windows 10 vagy 11, friss Vulkan-meghajtóval működő videokártya és AVX2-t ismerő, nagyjából 2013-as vagy újabb processzor kell hozzá. A játékfájlokon felül számolj körülbelül 1,5 GB hellyel. A Windows indításkor figyelmeztethet, mert a programnak nincs fizetős aláírása. Emiatt is csak a projekt saját oldaláról tölts le, és az első indítás előtt ellenőrizd a fájlokat víruskeresővel.

Forrás: [DSOGaming](https://www.dsogaming.com/pc-ports/ps3-exclusive-killzone-3-gets-unofficial-pc-port/), [K3XPC a GitHubon](https://github.com/dodoflump/K3XPC)
