---
title: "Hálózati késésből becsüli meg, hol vagy, a Roughly Here GPS és IP-keresés nélkül működik"
description: "A weboldal azt méri, milyen gyorsan válaszolnak nyilvános szerverek a böngésződnek, és 3D-s földgömbön mutatja az eredményt. VPN ellenőrzésére is jó lehet."
cover: "/images/library/lib-network-router-2/cover.webp"
coverAlt: "Vezeték nélküli router belső alkatrészei"
coverCredit: "Fotó: Mk2010 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wireless_router,_internal_components_(LevelOne_WBR-6002).jpg"
tags: [it-hírek, web, privacy]
date: 2026-12-28 07:21
image: /articles/roughly-here-latency-location/share-hu.jpg
---

A Roughly Here nevű weboldal pusztán a hálózati késésből becsüli meg a tartózkodási helyedet. Nem kér GPS-hozzáférést, és azt írja, hogy az IP-címedet sem keresi ki. Az oldal Gage Berghoffot tünteti fel szerzőként, a Tom's Hardware pedig azért írt róla, mert a VPN-ek helyét is lehet vele ellenőrizni.

Az oldal azt méri, mennyi idő alatt válaszolnak a böngésződnek a világ különböző pontjain lévő nyilvános szerverek. Az időkből távolságot számol, és az eredményt egy forgatható 3D-s földgömbön mutatja, körökkel és tenger alatti kábelekkel.

## Hogyan lesz a késésből távolság

A fény az üvegszálban másodpercenként körülbelül 200 000 kilométert tesz meg, ez a légüres térben mért sebességének nagyjából kétharmada. A jelnek el kell jutnia a szerverig, és vissza is kell érnie. Egy ezredmásodperc mért késés ezért azt jelenti, hogy a szerver legfeljebb 100 kilométerre lehet tőled.

Ha egy bécsi szerver 5 ezredmásodperc alatt válaszol, akkor legfeljebb nagyjából 500 kilométerre vagy tőle. Egy második és egy harmadik szerverrel a körök egyre kisebb területen fedik egymást. Ez a közös terület a becslés.

A módszer felső határt ad, pontos helyet nem. A kábelek nem egyenesen futnak, a routerek, a wifi és a terhelt hálózat pedig mind időt ad hozzá. A plusz késés miatt távolabbinak látszol a valóságosnál. Közelebbinek sosem, mert a fénynél semmi sem gyorsabb.

## Mennyire pontos

Az oldal csak hozzávetőleges eredményt ígér, hibahatárt nem közöl. Egy hasonló kísérletből látszik, mire számíthatsz. A több mint 3000 mérőpontból álló Globalping egyik fejlesztője 2025 decemberében készített olyan eszközt, amely késés alapján keresi meg egy IP-cím helyét.

A fejlesztő szerint a kontinenst nagyon pontosan eltalálta. A városoknál gyenge volt az eredmény, csak a legközelebbi nagy hálózati csomópontot jelezte. Ahol kevés a mérőpont, ott a módszer teljesen csődöt mondhat.

## Miért érdekes ez VPN-nel

A VPN lecseréli az IP-címedet, ezért a szokásos helymeghatározók annak az országnak hisznek, amelyikhez a cím tartozik. A késést nehezebb meghamisítani. Az adataidnak továbbra is el kell jutniuk a VPN-szerverig és vissza, és ez időbe telik.

Bekapcsolt VPN-nél a mérés a kilépő szervertől indul, a becslésnek tehát a hirdetett ország közelébe kell esnie. Ha nem oda esik, lehet, hogy a szerver máshol áll. A Globalping tesztjében egy Bahamákra hirdetett NordVPN-cím Miamiban volt. Egyes szolgáltatók nyíltan kínálnak ilyen virtuális helyszíneket.

Arról viszont semmit sem mond az eredmény, hogy a VPN biztonságos-e, vagy hogy naplózza-e a forgalmadat. Csak a távolságról tájékoztat.

## Mit jelent ez neked

Az oldal jól mutatja, hogy ha a böngészőben elutasítod a helymeghatározást, azzal még nem rejtettél el mindent. Bármelyik weboldal mérhet így késést, ha több szerverrel is kapcsolatba tudja léptetni a böngésződet. A lakásodat ez alapján nem találják meg, az országodat vagy a régiódat viszont kitalálhatják.

A kipróbáláshoz JavaScript és WebGL kell. Akkor kapod a legjobb eredményt, ha vezetékes kapcsolatot használsz, leállítod a nagy letöltéseket, és többször is mérsz. Futtasd le egyszer VPN-nel, egyszer anélkül, és hasonlítsd össze a két kört.

Ha weboldalt üzemeltetsz, tekintsd ezt érdekességnek. Az árakhoz, az adóhoz vagy a tartalmakhoz kötött országellenőrzéshez megbízhatóbb módszer kell, a látogatók helyadataira pedig az EU-ban adatvédelmi szabályok vonatkoznak.

Források: [Roughly Here](https://roughlyhere.com/), [Globalping a DEV Communityn](https://dev.to/globalping/geolocate-any-ip-using-latency-28b9), [Tom's Hardware](https://www.tomshardware.com/software/maps/roughly-here-website-estimates-your-location-using-network-latency-and-the-speed-of-light-in-fiber-optic-cables-latency-between-browser-and-public-servers-provides-an-approximate-area-helps-with-vpn-location-testing)
