---
title: "Keveset árul el az SAP a GitHub-környezetét ért betörésről"
description: "Az SAP szerint nincs jele annak, hogy az ügyfelek üzleti adataihoz hozzáfértek volna."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, adatszivárgás]
date: 2026-11-30 15:15
---

Az SAP megerősítette, hogy biztonsági incidens érintette a GitHub környezetét, de szinte semmilyen részletet nem közölt. Német lapok szerint a támadók munkatársak hitelesítési tokenjeit lopták el, és ezekkel hozzáfértek a forráskódhoz, lemásolták és módosították. Az SAP válaszáról Zeljka Zorz írt a Help Net Securityn 2026. november 30-án.

## Mit mond az SAP

Az SAP a Help Net Securitynek küldött nyilatkozatában azt írta, hogy gyanús tevékenységet azonosított, és azonnal megtette a szükséges intézkedéseket ügyfelei védelmében. Hozzátette, hogy az eddigi vizsgálat alapján nem talált bizonyítékot arra, hogy illetéktelenek hozzáfértek volna az ügyfelek üzleti adataihoz. A GitHub incidensről azt mondta, hogy ügyfelei rá bízzák adataik védelmét, és ez marad a legfőbb prioritása. A nyilatkozat megismétli azt a választ, amelyet az SAP az előző napokban más lapoknak adott.

## Amit eddig tudni

A Der Spiegel november 26-án hozta nyilvánosságra a hírt. A lap látott egy belső feljegyzést, amely arra utasította a munkatársakat, hogy a cégen kívül ne beszéljenek a behatolásról. A Der Spiegel forrásai szerint a támadók az SAP GitHub környezetét vették célba, talán MI-ügynökök segítségével. A beszámoló szerint SAP munkatársak hitelesítési tokenjeit lopták el, és ezekkel hozzáfértek az SAP által a GitHubon tárolt forráskódhoz, lemásolták és módosították. Az SAP ezeket a részleteket nem erősítette meg, és támadót sem neveztek meg.

A Handelsblatt szerint az SAP ideiglenesen korlátozta a hozzáférést GitHub környezetéhez, leállította a szoftverfejlesztés automatizált folyamatait, és lecserélte kódaláíró kulcsait. A fejlesztőket arra kérték, hogy saját programarchívumaikban keressenek gyanús mintázatokat.

## Nyitott kérdések

A Help Net Security felsorolja, mire nem válaszolt az SAP. Nem világos, hogy az incidenst teljesen megfékezték-e, hogy módosított forráskód bekerült-e kiadott változatokba, és hogy a betörés összefügg-e egy korábbi támadással.

## Miért fontos

Az SAP szoftverei a világ sok legnagyobb vállalatánál futtatnak kulcsfontosságú üzleti folyamatokat, például pénzügyet, logisztikát és HR-t. Ha a támadók módosíthatták a forráskódot, a fő kockázat egy ellátási láncot érintő támadás, amelyben rosszindulatú kód normál frissítéseken keresztül jut el az ügyfelekhez. A kódaláíró kulcsok cseréje arra utal, hogy az SAP komolyan veszi ezt a kockázatot, mert ellopott kulcsokkal a manipulált szoftver is hitelesnek tűnhet.

Az ügyfelek teljesebb tájékoztatásra várnak. A Handelsblatt szerint már most teljes körű felderítést követelnek.

Erről írt még a [Der Spiegel](https://www.spiegel.de/netzwelt/sap-wird-opfer-von-hackerangriff-a-6648b5ce-5d74-48dc-86ea-9469705bb91d).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/11/30/sap-breach-github/), 2026. november 30.
