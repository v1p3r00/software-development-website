---
title: "Vue-nak, jQuerynek és Bootstrapnek álcázott kártyaskimmerek a jsDelivren és a Lowe's CDN-jén, WebRTC-n lopnak"
description: "Kutatók nyolc oldalon találtak népszerű JavaScript-könyvtárnak álcázott skimmert. A Lowe's CDN-jén egy módosított fájl WebRTC-csatornán küldte ki a kártyaadatokat."
cover: "/images/library/lib-payment-terminal/cover.webp"
coverAlt: "Bankkártyás fizetési terminál PIN-billentyűzettel"
coverCredit: "Fotó: Santeri Viinamäki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:IZettle_PIN_payment_terminal.jpg"
tags: [it-hírek, biztonság, e-kereskedelem, magecart]
date: 2026-12-18 07:11
image: /articles/jsdelivr-webrtc-card-skimmers/share-hu.jpg
---

A támadók népszerű JavaScript-könyvtáraknak látszó fájlokba rejtenek bankkártyaadat-lopó kódokat (skimmereket), és megbízható tartalomszolgáltató hálózatokon (CDN) keresztül juttatják el őket a weboldalakra. Erről a The Hacker News 2026. december 17-én összefoglalt kutatásai számolnak be. A Reflectiz biztonsági cég nyolc weboldalon talált Vue-nak, jQuerynek és Bootstrapnek álcázott skimmert, amelyet a nyilvános jsDelivr CDN szolgált ki. Ettől függetlenül a Report URI azt találta, hogy a Lowe's amerikai barkácsáruház-lánc saját CDN-jén módosítottak egy fájlt, amely olyan skimmert töltött be, ami a lopott adatokat WebRTC-n küldi el, nem hagyományos webes kérésekkel.

## A jsDelivr-kampány

Or Sahar, a Reflectiz kutatója szerint a kód Vue-nak, jQuerynek és Bootstrapnek álcázza magát. A nyolc oldalból hatnál a szkriptet a platform HTML-kódjába injektálták. Az oldal láblécében lévő kapcsolati kép betöltése miatt a böngésző letöltötte a szkriptet, kattintásra sem volt szükség. Hat regionális oldal különböző képeket használt, de mindegyik ugyanarra a 12 099 bájtos, vue.global.prod.js nevű fájlra vezetett.

A jsDelivr saját statisztikája szerint a kampányhoz kötött kilenc fájlra 30 nap alatt 240 383 kérés érkezett. A kódokat tároló GitHub-fiókokat azóta eltávolították. A jsDelivr közvetlenül a GitHubról és az npm-ről szolgál ki fájlokat, így a támadók egy megbízható domainről juttathatják el a kódjukat.

A módszer hasonlít a Guardio által novemberben leírt PaperCut-kampányra. Akkor mintegy 80 amerikai hírportált, köztük a Boston Heraldot, a Denver Postot és a New York Daily Newst egy közös, a Payway fizetési szolgáltatótól származó pénztároldalon keresztül vettek célba. Egyetlen sornyi módosítás egy 12 KB-os, jQuery.1.3.1.js nevű fájlra mutató szkriptcímkét adott hozzá, amely a GitHubon volt, és a jsDelivren keresztül érkezett.

## A Lowe's elleni támadás

A Scott Helme által vezetett Report URI szerint a Lowe's saját CDN-jén lévő react@18.3.1.js fájlt 2026. december 15-én módosították. A megváltoztatott fájl egy második szkriptet tölt be a külső topadi[.]com domainről, amely aztán WebRTC-n keresztül tölti le a tényleges skimmert. A domain csak akkor adja vissza a szkriptet, ha a kérés egy Lowe's-oldalról érkezik, ami megnehezíti az elemzést.

A skimmer kártyaszámokat, lejárati dátumokat és CVV-kódokat gyűjtött, emellett neveket, címeket, telefonszámokat és e-mail-címeket is. A rosszindulatú fájl nagyjából kilenc és fél óráig volt élesben, mielőtt visszaállították, és egyes CDN-peremszerverek még órákig kiszolgálták. A The Hacker News nem írja, hogyan módosították a fájlt.

## Miért WebRTC

Mindkét kampányban a betöltő WebRTC-adatcsatornát nyit a 40000-es UDP-porton, és a távoli szervertől kapott kódot eval segítségével futtatja. A Lowe's esetében a lopott adatok is a titkosított WebRTC-csatornán távoznak, nem HTTP-kérésben. Sok megfigyelőeszköz és Content Security Policy szabály a HTTP-forgalomra figyel, így a WebRTC elkerülheti őket.

A Report URI december elején egy másik Magecart-készletről is beszámolt, amely több mint 60 Magento-áruházban fut. Ez módosítja az oldal Content Security Policy beállítását, hogy a skimmer szabálysértési jelentések nélkül fusson, lecseréli a pénztárűrlapot, és IP-címenként csak egyszer szolgálja ki a kódot.

## Mit jelent ez a vállalkozásodnak

- Ismerd a pénztároldalaidon futó összes külső szkriptet, a nyilvános CDN-ekről betöltötteket is, és ahol lehet, rögzítsd őket konkrét verzióhoz Subresource Integrity hash-sel.
- A saját CDN-eden lévő szkriptek változásait is figyeld. A Lowe's esete mutatja, hogy a saját fájlokat is meg lehet változtatni.
- A fizetési oldalakon Content Security Policy segítségével korlátozd a WebRTC-t és a kimenő kapcsolatokat, és figyeld a szabályzat váratlan módosításait is.
- Egy incidens után ellenőrizd, hogy a CDN gyorsítótár-ürítése valóban eljut-e minden peremszerverig.
- Kártyás fizetésnél érdemes a fizetési szolgáltató által hosztolt mezőket vagy átirányítást használni, így a kártyaadat nem a saját oldaladon megy át, ami a PCI DSS szkriptekre vonatkozó követelményeinél is segít.

## Mi jön ezután

A GitHubon lévő fiókok megszűntek, de a megbízható CDN-eken elhelyezett hamis könyvtárfájlok mintája újra és újra visszatér. A kutatások alapján a csak domain-engedélylistára épülő védekezés nem elég, ha a támadók ugyanarról a CDN-ről szolgálják ki a kódot, amelyet a legitim oldalak is használnak.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/hackers-abuse-jsdelivr-and-lowes-cdns.html)
