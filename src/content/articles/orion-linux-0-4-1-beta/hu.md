---
title: "Privát ablakokat kapott a Kagi Orion böngészőjének linuxos bétája"
description: "A 0.4.1-es verzió letöltéskezelőt és hivatkozás-előnézetet is hoz."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, web, alkalmazások]
date: 2026-08-09 06:15
---

A Kagi kiadta az Orion for Linux 0.4.1-et, webböngészője új bétáját, amely több hiányosságot is pótol a korábbi változatokhoz képest. Az OMG! Ubuntu 2026. augusztus 9-én számolt be róla. A Kagi szerint a frissítéssel az Orion sokkal közelebb került ahhoz, hogy mindennapi böngészőként lehessen használni, bár még egyértelműen nincs kész.

## WebKit-alapú böngésző Linuxon

Az Orion a Kagi böngészője, amely a fizetős, reklámmentes Kagi keresőt is készíti. macOS-en és iOS-en indult, és a Safari motorjára, a WebKitre épül, nem a Chromiumra vagy a Firefox Gecko motorjára. A linuxos változat WebKitGTK-t és GTK4-es, libadwaitás felületet használ, így illeszkedik a GNOME asztalhoz. A Kagi 2026 januárjában adta ki az első linuxos alfát, márciusban egy korai bétát, májusban pedig a 0.3.0-t nyilvános bétaként.

## Mi új a 0.4.1-ben

Az új béta több alapfunkciót hoz. Működnek a privát ablakok, és van egy egyszerű letöltéskezelő. Az eszköztár túlcsorduló menüjébe kerülnek a nem férő gombok. A linkelőnézet, amely a macOS Quick Lookjához hasonló, megnyitás nélkül mutat meg egy oldalt a jobb gombos menüből, bár billentyűparancs még nincs hozzá. A Mac-változatból ismert Programmable Buttons funkcióval saját eszköztár-műveletek adhatók hozzá. A kiadás helyi szinkronizálást, az Internet Archive-ba mentés lehetőségét, egyedi keresőket és számos kisebb változást is hoz.

## Ami még hiányzik

Az Orion for Linux nincs kész. Az oldalelemek törlésére szolgáló eszköz, amely macOS-en népszerű, még nincs átültetve, vagy erősen fejlesztés alatt áll. Az eszköztár ikonjai nem rendezhetők át, a Chrome-bővítmények támogatása nem kész, a felhős szinkronizálás pedig tervben van, de még nem elérhető. A tesztelőknek számolniuk kell a kidolgozatlanságokkal.

## Hogyan telepíthető

Az Orion Flatpakként érhető el, de nem a Flathubon. A Kagi saját Flatpak-tárolót üzemeltet. A böngészőhöz a GNOME 50 futtatókörnyezet kell. Az Arch felhasználói tárolójában nem hivatalos orion-beta csomag is van.

## Miért fontos

A linuxos böngészőpiacot a Firefox és a Chromium-alapú böngészők uralják. Az Orion a GNOME Web mellett az asztali gépek nagyon kevés WebKit-alapú böngészőjének egyike, és olyan cég áll mögötte, amely nem a reklámokból él. Ha a Kagi befejezi az átültetést, a linuxosok valódi harmadik motort választhatnak, a linuxos webfejlesztők pedig könnyebben tesztelhetik, hogyan viselkednek az oldalaik WebKitben.

Erről írt még a [PiunikaWeb](https://piunikaweb.com/2026/08/11/orion-for-linux-0-4-1-beta/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/orion-for-linux-0-4-1-beta), 2026. augusztus 9.
