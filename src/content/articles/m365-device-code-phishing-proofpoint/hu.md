---
title: "Eszközkódos adathalászat támadja a Microsoft 365 fiókokat"
description: "A Proofpoint szerint a támadók az OAuth eszközengedélyezést használják ki."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, adathalászat]
date: 2025-12-18 15:45
---

A támadók egyre gyakrabban használnak eszközkódos adathalászatot Microsoft 365-fiókok átvételére a Proofpoint biztonsági cég szerint. A Help Net Security 2025. december 18-án számolt be az eredményekről. A Proofpoint szerint állami hátterű és anyagi haszonra törő csoportok is alkalmazzák a módszert.

## Hogyan működik?

A támadás az OAuth 2.0 eszközengedélyezési folyamatot használja ki, amely billentyűzet nélküli eszközökhöz, például okostévékhez készült. A célpont egyszeri kódot kap, vagy kérnie kell egyet, majd a valódi Microsoft-oldalon, a microsoft.com/devicelogin címen beírja és bejelentkezik. Az utasítások egy támadói oldalról jönnek, amely a megtámadott cég arculatát mutatja. A bejelentkezés után a támadó hozzáférést kap a fiókhoz. Mivel a belépés valódi Microsoft-oldalon történik, a módszer megkerüli a többfaktoros hitelesítést.

## A csalik

A kampányok általában e-maillel indulnak, linkkel vagy QR-kóddal. Két kampány fizetéssel kapcsolatos értesítést használt, egy másik egy feltört zambiai kormányzati címről küldött ártalmatlan levéllel kezdődött egy amerikai egyetemen.

## Az eszközök

A SquarePhish és SquarePhishV2 red team eszközök segítenek az eszközkódok rövid élettartamának kezelésében. A hackerfórumokon ingyen terjesztett Graphish készlet Azure-alkalmazásregisztrációkat és fordított proxykat használ, és kevés szaktudást igényel. A kutatók szerint a technika nem új, de egyre több támadócsoport használja.

## Védekezés

A Proofpoint fő javaslata egy feltételes hozzáférési szabály, amely minden felhasználónál tiltja az eszközkódos folyamatot. Ha ez nem lehetséges, csak jóváhagyott felhasználóknak, rendszereknek vagy IP-tartományoknak érdemes engedélyezni, és a dolgozók képzése is segít.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2025/12/18/microsoft-365-device-code-phishing/), 2025. december 18.
