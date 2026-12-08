---
title: "AirPodsot és Galaxy Budsot kezel Linuxon a BudsLink"
description: "A GTK4-es app akkumulátorszintet mutat, és zajszűrést kapcsol Apple, Sony, Samsung és Nothing fülhallgatókon."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, nyílt forráskód, hang]
date: 2026-06-22 22:45
---

Egy új nyílt forrású alkalmazással a Linux-felhasználók a gyártók telefonos appjai nélkül vezérelhetik az Apple, a Sony, a Samsung és a Nothing Bluetooth-fülhallgatóit. Az OMG! Ubuntu 2026. június 22-én a BudsLinkről írt, amely az asztalról mutatja az akkumulátorszintet, és kapcsolja az olyan funkciókat, mint a zajszűrés.

## Mit tud

A legtöbb vezeték nélküli fülhallgató az alapvető lejátszáson túl mindenhez Androidos vagy iOS-es kísérőalkalmazást igényel. Linuxos gépen egyszerű Bluetooth-hangeszközként csatlakoznak, a beállításaik pedig elérhetetlenek maradnak. A BudsLink ezt a hiányt pótolja. Eszköztől függően a következőket tudja:

- Akkumulátorszint fülhallgatónként és a töltőtokhoz, ha a fülhallgató jelenti
- Aktív zajszűrés és környezeti hang vezérlése
- A Sony DSEE felskálázása
- Conversation Awareness, opcionális automatikus hangerőcsökkentéssel, amikor a felhasználó beszélni kezd
- Szüneteltetés és folytatás fülbe helyezés-érzékeléssel vagy gesztusokkal
- Gombok beállítása és hangszínszabályzó-előbeállítások

A funkciók modellenként eltérnek, mert minden márka más beállításokat tesz elérhetővé.

## Támogatott fülhallgatók

A BudsLink támogatja a legtöbb Apple AirPods és Beats modellt, sok Sony hangeszközt, a Samsung Galaxy Budsot, valamint a Nothing és CMF márkájú fülhallgatókat és fejhallgatókat. A Sony WH-XB900N támogatása nemrég érkezett, a Google Pixel Buds a következő kiadásban várható. Az alkalmazást egyik gyártó sem hagyta jóvá és nem is támogatja.

## Hogyan működik

A BudsLink GTK4 és libadwaita alapú alkalmazás, amelyet a maniacx felhasználónév alatt tettek közzé. Közvetlenül a BlueZ, az Ubuntu és a legtöbb disztribúció Bluetooth-kezelője által biztosított L2CAP és RFCOMM socketeken kommunikál a fülhallgatókkal. Így nincs szükség külön driverre.

Háttérben futó D-Bus szolgáltatásként is működhet. Egy külön projekt, a BudsLink Companion GNOME Shell kiterjesztést, KDE Plasma kisalkalmazást és widgetet, valamint Cinnamon kisalkalmazást ad hozzá, így az akkumulátorszint és a vezérlők a panelen lehetnek. A kísérőprogram még béta, és a GitHubról egy szkripttel telepíthető.

## Beszerzés

A BudsLink a Flathubon érhető el `io.github.maniacx.BudsLink` azonosítóval. Ubuntu 26.04 LTS-en a Bazaar alkalmazásboltból is telepíthető. Az OMG! Ubuntu szerint sokoldalúbb a LibrePodsnál, egy korábbi, AirPodshoz készült linuxos projektnél, mert több hardvert fed le, és több asztali integrációt kínál.

A projekt weboldala: [maniacx.github.io/BudsLink](https://maniacx.github.io/BudsLink).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/budslink-airpods-galaxy-buds-linux), 2026. június 22.
