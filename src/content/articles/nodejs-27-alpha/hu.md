---
title: "Itt a Node.js 27 alfája: évente már csak egy főverzió jön, V8 15.6 motorral"
description: "Tesztelhetők a Node.js 27 első alfa kiadásai. A projekt évi egy főverzióra áll át, a 27-es pedig 2027 októberében kap hosszú távú támogatást."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, programming, javascript]
date: 2026-12-25 07:25
image: /articles/nodejs-27-alpha/share-hu.jpg
---

Megjelentek a Node.js 27 első alfa kiadásai, és velük új kiadási rend indul a JavaScript-futtatókörnyezetnél. Ettől a verziótól kezdve évente kettő helyett egy főverzió készül. Az InfoQ december 23-i cikke szerint a sort a 27.0.0-alpha.0.0.0 nyitotta, december 17-én pedig már a 27.0.0-alpha.0.4.0 is kijött.

## Évente egy verzió, mindig hosszú támogatással

Eddig csak a páros számú Node.js-verziók kaptak hosszú távú támogatást (LTS). A projekt szerint a páratlan kiadásokat alig használták, az újoncokat pedig összezavarta a kettős rendszer. Közben négy-öt aktív ágat kellett egyszerre karbantartani, ami egy főleg önkéntesekből álló csapatnak egyre nehezebben ment.

Az új szabályok szerint minden főverzióból LTS lesz, három szakaszon át:

- alfa, októbertől márciusig, amikor még jöhetnek kompatibilitást törő változások
- Current, áprilistól októberig, a stabilizálás ideje
- LTS, 30 hónapon át, biztonsági javításokkal

A Node.js 27.0.0 2027 áprilisában várható, 2027 októberében kap LTS státuszt, a támogatása pedig 2030 áprilisában ér véget. A verziószám mostantól az első stabil kiadás évéhez igazodik. A projekt jelzi, hogy a dátumok még módosulhatnak.

## Mi változik a kódban

A V8 motor 14.6-ról 15.6-ra lép. Alapból bekapcsolt JavaScript-újdonság többek között a `Math.sumPrecise()`, az `Iterator.zip()` és az `Iterator.prototype.join()`. Az `import defer` egyelőre kapcsoló mögött van: betölti a modult, de csak az első használatkor futtatja le.

A beépített OpenSSL 4.1.0-ra frissült, a későbbi alfák már a 4.1.1-et használják. Kikerült az OpenSSL engine-ek támogatása és a csomagolt FIPS-szolgáltató.

## Ami elronthat egy működő alkalmazást

- **Szerializálás:** a `v8.serialize()`, a `structuredClone()` és a `postMessage()` új adatformátumot használ. A 27-es olvassa a régi adatokat, a régebbi verziók viszont nem tudják beolvasni az újat.
- **Memória:** ha nem adod meg a `--max-old-space-size` értékét, az old generation alapértelmezett korlátja a fizikai memória vagy a konténerkorlát fele, 256 MB és 4 GB közé szorítva.
- **Régi modulok:** a `domain` modul futás közben már elavulási figyelmeztetést ad.
- **Véletlenszámok:** a `Math.random()` ugyanazzal a `--random-seed` értékkel más sorozatot ad.

Az indulás nem volt zökkenőmentes. Néhány verziókezelő eszköz az első alfát tekintette a `latest` kiadásnak, így a felhasználók tesztverziót kaphattak. A GitHubon nyitott hibajegy szerzője szerint november 18-ig több eszköz is javította ezt.

## Mit jelent ez a vállalkozásodnak

Az alfa nem éles használatra készült. Ha a céged Node.js-szervereket futtat, maradj egy támogatott LTS-verziónál. Ha ez a 26-os, legalább a 26.15.1 legyen fent, mert az javítja a [kritikus JSON.parse hibát](/hu/articles/nodejs-26-json-parse-rce/).

Ha könyvtárat tartasz karban, már most vedd fel az alfát az automatikus tesztek közé, hogy a hibák április előtt kiderüljenek. Ha szerializált adatot tárolsz gyorsítótárban vagy üzenetsorban, úgy tervezd a frissítést, hogy a régi és az új szerverek véletlenül se osztozzanak rajta.

Források: [InfoQ](https://www.infoq.com/news/2026/12/node-27-alpha/), [Node.js](https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule)
