---
title: "Hat hónapig volt elérhető egy olasz kémprogram az Apple App Store-ban"
description: "A 404 Media szerint az UltraMob megfigyelőcég kémprogramja fél évig volt a boltban."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, mobil]
date: 2026-12-01 20:45
---

Egy olasz megfigyelőcég kémprogramja nagyjából hat hónapig volt elérhető az Apple App Store-ban, mielőtt az Apple eltávolította. Az olasz Osservatorio Nessuno digitális jogvédő csoport kutatói UltraMobnak nevezték el a kémprogramot, és a Robco nevű céghez kötötték, amely kormányzati ügyfeleknek árul megfigyelőeszközöket. Az eredményekről Lorenzo Franceschi-Bicchierai írt a 404 Mediában, a 9to5Mac pedig 2026. november 30-án számolt be róla.

## Hogyan álcázták

Az alkalmazás neve MySupport volt, fejlesztőként az Mkv szerepelt. Hívásminőséget, mobillefedettséget és kapcsolati sebességet mérő diagnosztikai eszközöket hirdetett, valamint duplikált névjegyek és fotók törlését. Ezek a funkciók mind ürügyként szolgáltak engedélyek kérésére, köztük a mikrofonhoz.

A megfigyelő funkciókat egy frissítésnek látszó lépés mögé rejtették. Egy kód beváltása, amely Pro változat feloldásának tűnt, kapcsolta be őket. A kutatók a Robcót két másik olasz céghez, a Makrovisionhöz és az Mkv-hoz is kötötték.

## Mire volt képes

Bekapcsolás után az UltraMob rögzíthette a környezeti hangot, olvashatta a névjegyeket, folyamatosan követhette a helyzetet, másolhatta a fotókat és videókat, és olyan push értesítéseket fogadhatott, amelyekkel a kémprogram újra kikapcsolható volt. A kutatók szerint az alkalmazást úgy tervezték, hogy a kémprogramot vissza lehessen állítani, hatástalanítani, és le lehessen állítani a képességeit.

A legújabb iOS változat egy kihasználással a WhatsApp üzenetekhez, médiafájlokhoz és csoporttagságokhoz is hozzáfért, egy olyan sérülékenységen keresztül, amelyet az Apple augusztusban javított. A 404 Media szerint a kihasználás csak elavult, iOS 26.0 és 26.6.1 közötti, illetve iOS 27.0 beta 4 rendszert futtató iPhone-okon működött. Az Android változat, amelyet adathalász oldalakon terjesztettek, nem a Google Playen, még erősebb volt: hívásokat rögzíthetett, és megakadályozhatta saját eltávolítását.

## Méretek és az Apple válasza

A Sensor Tower becslése szerint az iOS változatot 5000-nél kevesebben töltötték le. A kutatók egyetlen áldozatot sem tudtak azonosítani. Az Apple a 404 Mediának azt mondta, hogy eltávolította az alkalmazást, miután rejtett kódot talált benne, amely tájékoztatás nélkül gyűjtött felhasználói adatokat, és hogy 2025-ben több mint 22 000 rejtett funkciót tartalmazó beküldést utasított el.

## Miért fontos

Az Apple az App Store ellenőrzését az iPhone nagyobb biztonságának egyik fő okaként mutatja be. Ez az eset megmutatja, hogy egy valódi célját rejtő alkalmazás átjuthat az ellenőrzésen, és hónapokig elérhető maradhat. A kormányzati kémprogramok, amelyek korábban drága, kattintás nélküli kihasználásokra épültek, hétköznapinak látszó alkalmazásokon keresztül is elérhetik célpontjaikat, főleg ha a célpontot rávették, hogy telepítsen egyet és beírjon egy kódot.

Az iOS frissen tartása megakadályozta volna a WhatsApp kihasználást. A felhasználóknak óvatosnak kell lenniük az olyan támogató vagy diagnosztikai alkalmazásokkal, amelyek telepítésére valaki más kéri őket.

Erről írt még a [404 Media](https://www.404media.co/government-malware-was-just-sitting-on-the-apple-app-store-for-months/).

Forrás: [404 Media](https://www.404media.co/who-asked-for-this/), 2026. december 1.
