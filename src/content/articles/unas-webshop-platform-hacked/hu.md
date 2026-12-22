---
title: "Feltörték az Unas webáruház-szolgáltatót, vásárlói nevek, címek és hashelt jelszavak lehetnek érintettek"
description: "December 14-én egy ismeretlen sérülékenységen át jutottak be az Unas rendszerébe. A webáruházak nem álltak le, bankkártyaadatot a rendszer nem tárol."
cover: "/images/library/lib-payment-terminal/cover.webp"
coverAlt: "Bankkártyás fizetési terminál PIN-billentyűzettel"
coverCredit: "Fotó: Santeri Viinamäki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:IZettle_PIN_payment_terminal.jpg"
tags: [it-hírek, security, data-breach, e-commerce]
date: 2026-12-22 07:34
image: /articles/unas-webshop-platform-hacked/share-hu.jpg
---

December 14-én feltörték az Unast, a Telex szerint a legnagyobb magyar webáruház-szolgáltatót. Egy ismeretlen személy addig nem ismert sérülékenységen át jutott be a rendszerbe. A Telex december 17-én számolt be az esetről, majd a cikket kiegészítette a cég december 18-án, pénteken kiadott közleményével. A platformon működő boltok vásárlóinak adatai lehetnek érintettek.

## Mi történt

Az Unas Online Kft. szoftvere számos magyar webáruházat működtet. Az eset éppen ezeken a boltokon keresztül derült ki, amelyek mintaszöveg alapján készült ügyfél-tájékoztatót tettek ki az oldalukra. Ebben az áll, hogy „az Unas Online Kft.-nél biztonsági incidens történt”.

Az Unas közlése szerint a sérülékenységet néhány órán belül megszüntették. A cég december 15-én tájékoztatta az ügyfeleit, vagyis a boltok üzemeltetőit. Azt állítja, hogy sem a saját weboldala, sem a rendszerén futó webáruházak nem álltak le, és az incidens nem okozott szolgáltatáskiesést vagy káros működést. A vizsgálat még tart.

## Mely adatok lehetnek érintettek

A tájékoztató ezeket az adatokat sorolja fel:

- név, e-mail-cím és telefonszám
- számlázási és szállítási cím
- a megrendelt termékek, valamint a regisztráció és a megrendelések időpontja
- IP-cím
- a jelszó titkosított, hashelt formája

A bankkártya- és bankszámlaadatok nem érintettek, mert ezeket a rendszer nem tárolja.

Az Unas eddig nem talált arra utaló jelet, hogy az adatokat valóban megtekintették, lemásolták vagy felhasználták volna. Hozzáteszi viszont, hogy ezt teljesen kizárni nem lehet. Az érintett boltok és vásárlók száma nem szerepel a Telex cikkében.

## Mire kérik a vásárlókat

A jelszavakat egyirányú titkosítással tárolták, ezért közvetlenül nem olvashatók. Elővigyázatosságból mégis arra kérik a vásárlókat, hogy változtassák meg őket. A gyenge jelszót néha a hashelt formából is ki lehet találni, ezért ha máshol is ugyanazt használod, ott is cseréld le.

A tájékoztató óvatosságot kér a váratlan e-mailekkel, SMS-ekkel és telefonhívásokkal szemben is, főleg ha webáruház vagy futárszolgálat nevében érkeznek. Karácsony előtt sokan várnak csomagot, így egy valódi rendelésre hivatkozó üzenet könnyen hihetőnek tűnhet. Ilyenkor ne kattints ismeretlen linkre, ne nyiss meg mellékletet, ne fizess, és ne adj meg személyes vagy pénzügyi adatot.

Az incidenst bejelentették a Nemzeti Adatvédelmi és Információszabadság Hatóságnak (NAIH).

## Mit jelent ez a vállalkozásodnak

Ha a boltod az Unas rendszerén fut, olvasd el figyelmesen a cég tájékoztatóját, és ellenőrizd, hogy a saját vásárlóid is megkapták-e az értesítést. A vásárlói adatokat a bolt gyűjti, a platform pedig jellemzően a bolt megbízásából kezeli őket, ezért a GDPR alapján neked is lehetnek teljesítendő kötelezettségeid. Ha nem vagy biztos abban, hogy be kell-e jelentened az esetet, mielőbb kérdezz meg egy adatvédelmi szakértőt, mert az általános határidő a tudomásszerzéstől számított 72 óra.

Cseréld le az adminisztrátori jelszavadat, kapcsold be a kétlépcsős belépést, ha elérhető, és nézd át a munkatársi fiókokat és az API-kulcsokat. Más platformon is érdemes most elvégezned ugyanezt. Az is segít, ha van előre megírt, rövid ügyfél-tájékoztatód, mert akkor nem a szezon legrosszabb napján kell megfogalmaznod.

Forrás: [Telex](https://telex.hu/techtud/2026/12/17/feltortek-az-unas-hu-webaruhaz-szolgaltatot-hekkerek)
