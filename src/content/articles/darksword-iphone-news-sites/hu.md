---
title: "Kilenc híroldal terjesztett iPhone-okat támadó kódot az iVerify szerint"
description: "A DarkSword üzeneteket, jelszavakat és kriptotárcák adatait lopja a régebbi iOS 18-at futtató telefonokról. Az iOS 26 és az újabb verziók nem voltak célpontok."
cover: "/images/library/lib-mobile-smartphones-2/cover.webp"
coverAlt: "Különböző operációs rendszereket futtató okostelefonok"
coverCredit: "Fotó: Carlos Varela / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Various_smartphones_-_Android,_Blackberry,_Windows_Phone,_and_iOS.jpg"
tags: [it-hírek, security, apple]
date: 2026-12-24 07:42
image: /articles/darksword-iphone-news-sites/share-hu.jpg
---

Hat ország kilenc híroldala juttatott iPhone-ok elleni támadó kódot a látogatóihoz, állítja az iVerify mobilbiztonsági cég. Az oldalak az Egyesült Arab Emírségekben, Törökországban, Argentínában, Venezuelában, Nigériában és Grúziában működnek. A támadók két ismert eszközkészletet, a DarkSwordöt és a Corunát vetették be a nem frissített telefonok ellen.

## Hogyan működött a támadás

A látogatóknak semmit sem kellett letölteniük. A támadók egy láthatatlan, egy képpontos keretet rejtettek a híroldalak kódjába. Ez betöltött egy oldalt, amely megnézte a telefon iOS-verzióját, és az alapján döntötte el, mit küld. Aki iPhone-on Chrome-ot használt, azt felszólította, hogy nyissa meg az oldalt Safariban.

A legtovább az emírségekbeli Khaleej Times volt érintett. A tartalomkiszolgáló hálózatán lévő mind a 37 JavaScript-fájlban ott volt a rejtett keret november 28. és december 10. között. A másik nyolc oldalon december 2. és 7. között észlelték először a kódot. A SABIS nemzetközi iskolahálózat kezdőlapja is érintett volt.

December 11-re egy híroldal kivételével az összes ellenőrzött oldalról eltűnt a kód. A megfertőzött telefonok számáról nincs adat.

## Mely iPhone-ok voltak veszélyben

- A DarkSword az iOS 18.1.1, a 18.4.0-18.6.2 és a 18.7.0-18.7.2 verziókat támadta.
- Az iOS 13.0-17.2.1 verziókat a Corunához irányították, de ott a kutatók csak egy csalioldalt láttak.
- Az iOS 26 és az újabbak, valamint az összes többi verzió semmit sem kapott.

Az iVerify hangsúlyozza, hogy a támadók nem használtak új iOS-sebezhetőséget. A frissített telefon tehát nem volt célpont.

## Mit visznek el

A DarkSword sokféle adatot gyűjt. Keresi a kulcskarikában tárolt jelszavakat, az SMS- és iMessage-beszélgetéseket, a WhatsApp- és Telegram-üzeneteket, az e-maileket, a jegyzeteket, a névjegyeket, a híváslistát és a helyelőzményeket. Elviszi a Safari adatait, a wifijelszavakat, az iCloud Drive fájljait, a rejtett fotókat és a kriptotárcák adatait is.

Az iVerify közepes bizonyossággal egy többnyire kínai nyelvű, pénzre utazó bűnözői körnek tulajdonítja a kampányt, amelynek tagjai közös készletet használnak. Ez a cég saját értékelése, és az iVerify maga is mobilvédelmet árul.

## Egy nagyobb hullám része

Novemberben az Optimizely nevű szolgáltatást törték fel, amelyet sok weboldal tesztelésre használ. Az az eset 188 weboldalt érintett, köztük a CNN-ét és a BBC-ét. Ezzel együtt az iVerify legalább 19 érintett hírportált számol. A cég szerint valószínűleg ugyanazokat az eszközöket használták, de arra nincs bizonyíték, hogy ugyanazok álltak mindkét támadás mögött.

Más kutatók is hasonlót látnak. A The Hacker News szerint a Kaspersky egy külön kampányt írt le, amely Instagram- és Telegram-fiókokat vesz át, és olyan tárcákat céloz, mint a Coinbase és a MetaMask. Az ESET egy csaló alkalmazást talált, amely több mint 150 kriptotárca-app adataira vadászik.

Az iVerify szerint a támadók minden lépéssel több emberhez jutnak el, és ehhez új sebezhetőségre sincs szükségük.

## Mit jelent ez neked

Nyisd meg az iPhone-odon a Beállítások, Általános, Szoftverfrissítés menüt, és telepítsd a legújabb verziót. Az iVerify az iOS 26-ot ajánlja, vagy legalább az iOS 18.7.7-et, ha a telefonodon az újabb nem fut. Ha a munkád vagy más ok miatt nagyobb veszélyben vagy, kapcsold be a Zárolt módot is.

Ha régebbi verzióval jártál valamelyik érintett oldalon, először frissíts. A támadás nyomai napokon belül eltűnhetnek, ezért egy későbbi tiszta ellenőrzés keveset bizonyít. Ha az ellenőrzés mégis talál valamit, cseréld le a telefonon mentett jelszavakat, a kriptovalutádat pedig vidd át új tárcába.

Ha weboldalt üzemeltetsz, nézd át a külső szkripteket, és töröld, amelyikre már nincs szükség. Hasonlítsd össze a látogatóknak kiküldött JavaScript-fájlokat az eredetivel, és tartalombiztonsági szabállyal (CSP) korlátozd, milyen keretek tölthetők be. Frissítsd a tartalomkezelőt és a bővítményeit, és töröld az ismeretlen rendszergazdai fiókokat.

Források: [iVerify](https://www.iverify.com/blog/ios-exploit-kits-global-news-sites), [The Hacker News](https://thehackernews.com/2026/12/hackers-deploy-darksword-on-news-sites.html)
