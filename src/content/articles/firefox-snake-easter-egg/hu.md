---
title: "Snake játék rejtőzik a Firefox címsorában"
description: "Ha egy 150-et kiadó számítást írsz be, megjelenik egy Firefox-ikon, amely elindítja a játékot."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt forráskód, web]
date: 2026-11-06 06:15
---

A Firefoxban egy rejtett Snake játék lapul, és egy kis matek kell hozzá a címsorban. A meglepetésről Joey Sneddon írt az OMG! Ubuntun 2026. november 6-án, a felfedezést pedig Soeren Hentzschel Firefox-bloggernek tulajdonította, aki szerint a játék a Firefox 151-ben érhető el.

## Hogyan indul a játék

A játék a Firefox címsorába épített számológéphez kapcsolódik. Ha valaki egy műveletet ír be oda, a Firefox a legördülő listában megmutatja az eredményt egy másolás gombbal együtt. A játék csak akkor jelenik meg, ha az eredmény pontosan 150.

A lépések egyszerűek:

1. Kattints a címsorba.
2. Írj be egy 150-et adó műveletet, például `100+50`, `75*2` vagy `15^2-75`.
3. Az eredmény mellett, a másolás gomb mellett megjelenik egy kis Firefox-ikon.
4. Az ikonra kattintva a játék megnyílik a legördülő listában.

Minden más eredménynél csak a szokásos számológépes válasz látszik, ikon nélkül.

## Milyen a játék

A játék a klasszikus Snake receptet követi. A kígyónak Firefox-feje van, és a nyílbillentyűkkel irányítható. A pályán pontok jelennek meg, minden megevett pont hosszabbítja a farkat és növeli a pontszámot. A játéknak vége, ha a kígyó a pálya szélének vagy a saját farkának ütközik. Az OMG! Ubuntu rövid képernyőfelvételt is közölt a játékról.

Egyik cikk sem nevezi meg, mely Mozilla-fejlesztők készítették, és a Mozilla a kiadási jegyzékben sem hirdeti, ami egy rejtett meglepetésnél megszokott.

## Böngészős hagyomány

A böngészőgyártók korábban is rejtettek el kis játékokat. A Chrome a jól ismert dinoszauruszos futós játékot mutatja, ha a gép offline, a Vivaldi pedig egyszer retró árkádjátékot tett a böngészőbe. Az OMG! Ubuntu mindkettőt korábbi példaként hozza. A Firefox kígyója kevésbé feltűnő, mint a Chrome dinoszaurusza, mert csak az látja, aki véletlenül 150-et adó műveletet ír be.

## Miért érdekes

A játék semmit nem változtat a Firefox működésén, és nem ok a böngészőváltásra. Azt viszont jól mutatja, hogy a címsorba épített számológép, ez a viszonylag új és kevéssé ismert Firefox-funkció már a stabil kiadásban van, és a rejtett játék játékos módon csábít a kipróbálására. Aki Firefox 151-et vagy újabbat használ, néhány másodperc alatt kipróbálhatja: írja be, hogy 75*2, és keresse az ikont.

Erről írt még [Soeren Hentzschel](https://www.soeren-hentzschel.at/firefox/easter-egg-snake-spiel-in-firefox/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/firefox-snake-game-easter-egg), 2026. november 6.
