---
title: "Kritikus hiba a Node.js 26-ban: hibás JSON-nal leállítható a szerver, a javítás a 26.15.1-ben van"
description: "A CVE-2026-143945 a V8 motor JSON.parse() hibája, CVSS-pontszáma 9,8. A Node.js 26 felhasználóinak frissíteniük kell, és minden folyamatot újra kell indítaniuk."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, biztonság, nodejs, sérülékenység]
date: 2026-12-18 07:39
image: /articles/nodejs-26-json-parse-rce/share-hu.jpg
---

A Node.js projekt kritikus memóriakezelési hibát hozott nyilvánosságra a `JSON.parse()` függvényben. A hiba a Node.js 26 minden 26.15.1 előtti kiadását érinti. Az azonosítója CVE-2026-143945, a CVSS-skálán 9,8 pontot kapott a 10-ből. Egy távoli, bejelentkezés nélküli támadó, aki JSON-adatot küldhet egy Node.js 26 alkalmazásnak, le tudja állítani a folyamatot, bizonyos feltételek mellett pedig kódot is futtathat a szerveren. A Node.js 22 és 24 nem érintett.

## Mi a hiba

A hiba a V8-ban, a Node.js-be épített JavaScript-motorban van, tehát nem egy npm-csomagban vagy az alkalmazás kódjában. A The Hacker News leírása szerint bizonyos mélyen egymásba ágyazott, hibás JSON-bemenetre a `JSON.parse()` a várt SyntaxError hibát dobja, a hibakezelő ág viszont felszabadít egy még használatban lévő memóriaterületet. Ezt a területet később újra felhasználja a program. Ez az úgynevezett use-after-free hiba.

A folyamat sérült memóriával fut tovább. A hivatalos közlemény szerint a hiba elkapása nem segít. A keretrendszerek szokásos JSON-feldolgozója sem szűri ki a kiváltó bemenetet. Egy november 6-i nyilvános GitHub-hibajegy már leírt egy összeomlást nagyjából 10 000 szint mélyen egymásba ágyazott tömbök után.

## Érintett és javított verziók

- Node.js 26 (LTS): a 26.15.0-val bezárólag minden kiadás érintett, a javítás a 26.15.1-ben van.
- Node.js 27 alfa: a 27.0.0-alpha.0.3.0-ig érintett, a javítás a 27.0.0-alpha.0.4.0-ban van.
- Node.js 22 és 24: nem érintett.

A V8 csapata október 1-jén véglegesítette a javítást, a 26.15.1 ezt veszi át. A közlemény szerint a javítás december 12-én jelent meg a 26.15.1 rendes kiadásban. A The Hacker News megjegyzi, hogy a kiadási jegyzetek egy kicsit más dátumot mutatnak. A 26.15.0 maga csak egy héttel korábban jelent meg, egy olyan biztonsági kiadásban, amely 17 másik hibát javított.

## Mennyire veszélyes a gyakorlatban

A folyamat leállításához elég, ha a támadó JSON-t küldhet az alkalmazásnak, bejelentkezni nem kell. A Node.js biztonsági csapatának bemutatott kódfuttatási támadáshoz három feltétel kellett: egy végpont, amely visszaküldi az adatot, pontosan a 26.15.0-s bináris, és közvetlen elérés fordított proxy nélkül. A csapat tesztjében az alkalmazás elé tett nginx megállította a támadást.

A közlemény szerint ebből nem szabad messzemenő következtetést levonni. Az ezeknek a feltételeknek nem megfelelő alkalmazások, az nginx mögöttiek is, ugyanúgy leállíthatók, és a memóriasérülést más módon is ki lehet használni. Az egyetlen megoldás a frissítés. A jelentés idején nem volt nyilvános jele támadásoknak, és a hiba nem szerepelt a CISA aktívan kihasznált sérülékenységeket tartalmazó katalógusában.

## MI segítségével találták meg

A közlemény Tyler Nighswandernek köszöni a bejelentést, aki a Claude-dal és az Anthropic Researchcsel együttműködve dolgozott, a javításért pedig a V8 csapatának. Azt nem részletezi, hogy a munka mely részét végezte a kutató és melyiket az MI-modell. A Node.js biztonsági csapata saját maga is reprodukálta a támadást. Novemberben a Node.js már öt másik, MI segítségével talált hibát javított, ezeket Chris Rohlf jelentette ugyanezekkel a partnerekkel.

## Mit jelent ez a vállalkozásodnak

- Minden internetről elérhető, JSON-t fogadó Node.js 26-os API vagy webszolgáltatás legalább szolgáltatásmegtagadásos támadásnak van kitéve.
- Futtasd a `node --version` parancsot mindenhol, ahol szolgáltatás fut, a CI-gépeken, a serverless függvényekben és a konténerképekben is.
- Frissíts a 26.15.1-re vagy újabbra, majd indíts újra minden Node.js folyamatot. A régóta futó szolgáltatások és a régebbi alapképből épült konténerek a sérülékeny binárist használják, amíg újra nem építed és nem indítod őket.
- A projekt nem ad hivatalos átmeneti megoldást. Egy közösségi kerülőút a beágyazási mélységet ellenőrzi a `JSON.parse()` hívása előtt, de ez csak az ismert kiváltó esetet fogja meg, és a projekt nem hagyta jóvá.
- Akik a Node.js 22-n vagy 24-en maradtak, ezzel a hibával nem kell foglalkozniuk, a rendes biztonsági kiadásokat viszont nekik is követniük kell.

## Mi várható

A projekt azt várja a felhasználóktól, hogy most álljanak át a javított kiadásra. Az ősszel ugyanettől a kutatócsoporttól érkezett bejelentések alapján újabb, MI segítségével talált hibák is várhatók, ezért érdemes gyakoribb frissítési ciklusokkal számolni a futtatókörnyezetnél is.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/critical-nodejs-26-jsonparse-flaw-could.html), [Node.js biztonsági közlemény](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability)
