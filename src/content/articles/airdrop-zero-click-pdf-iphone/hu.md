---
title: "AirDrop-hiba: koppintás nélkül fogadott fájlt az iPhone egy közeli támadótól, az iOS 27.3.1 javítja"
description: "A Calif szerint egy tanúsítványhiba miatt a támadó a telefon tulajdonosának adhatta ki magát az AirDropban. Az Apple december 21-én javította. Frissítsd az eszközeidet."
cover: "/images/library/lib-network-router-2/cover.webp"
coverAlt: "Vezeték nélküli router belső alkatrészei"
coverCredit: "Fotó: Mk2010 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wireless_router,_internal_components_(LevelOne_WBR-6002).jpg"
tags: [it-hírek, security, apple]
date: 2026-12-26 07:46
image: /articles/airdrop-zero-click-pdf-iphone/share-hu.jpg
---

Az Apple-eszközök tanúsítványkezelésének hibája miatt egy közeli támadó az iPhone tulajdonosának adhatta ki magát az AirDropban, közölte december 24-én a Calif biztonsági cég. A telefon ilyenkor magától elfogadta a fájlt, a tulajdonosnak semmire sem kellett koppintania. Az Apple december 21-én, az iOS 27.3.1-ben javította a hibát.

A hiba azonosítója CVE-2026-114015. Az Apple saját biztonsági leírása csak annyit említ, hogy a hálózati forgalom lehallgatható lehetett. Az AirDropról a The Hacker News szerint nem ír.

## Hogyan működött nagy vonalakban

Az AirDrop nem kér engedélyt, ha két olyan eszköz között küldesz fájlt, amely ugyanabba az Apple-fiókba van bejelentkezve. A támadás ezt használta ki. A tanúsítványhiba miatt a telefon azt hitte, hogy a küldő a tulajdonos egyik saját eszköze.

A Calif, ahol Stefan Esser vezette a kutatást, egy iOS 27.3-at futtató iPhone 18 Prót és egy iOS 27.2.1-es iPhone 15 Prót vizsgált. Az a beállítás sem állította meg a támadást, amelynél az AirDrop csak a névjegyektől fogad fájlt.

A hiba a BoringSSL titkosítási könyvtár Apple által módosított változatában van. Az eredeti könyvtár a karbantartói szerint nem érintett. A Calif a tanúsítványhiba felfedezését a Substrate, az OpenAI, az Anthropic és Katherine Joan Leaver nevéhez köti, az AirDrop elleni támadást pedig saját munkájaként mutatja be.

## Ami nincs bizonyítva

A Calif azt állítja, hogy tovább is jutott. További három hibával, köztük a PDF-megjelenítőével, teljesen átvette az irányítást egy teszttelefon felett. Ezeket a lépéseket nem hozta nyilvánosságra, a részleteket későbbre ígéri. A teljes átvételt független fél nem erősítette meg.

Valódi felhasználók elleni támadásról nem érkezett jelentés. A 10-ből 8,1-es súlyossági pontszám csak a tanúsítványhibára vonatkozik, a ráépített AirDrop-támadásra nem.

## A frissítés nem old meg mindent

A kutatók szerint két gond megmaradt:

- Ha a támadó már feltörte az Apple-fiókod egyik eszközét, lemásolhatja annak AirDrop-kulcsát. Ezzel a kulccsal a telefon iOS 27.3.1-en is automatikusan elfogadta a fájlt.
- Esser szerint egy másik hiba iOS 27.3.1-en is lehetővé teszi a koppintás nélküli küldést. Ezt jelezték az Apple-nek, részleteket nem közöltek.

Az Apple a The Hacker News december 25-i cikkének megjelenéséig nem reagált nyilvánosan az AirDroppal kapcsolatos eredményekre.

Az Apple szigorú védelmi beállítása, a Zárolási mód segített a teszteken. A telefon ilyenkor a szokásos kérdést jelenítette meg, és nem fogadta el magától a fájlt. A hamis küldő viszont így is megbízhatónak látszott.

## Mit jelent ez neked

Nyisd meg a Beállítások, Általános, Szoftverfrissítés menüt, és telepítsd az iOS 27.3.1-et vagy újabbat. Tedd meg ezt minden eszközön, amely az Apple-fiókodat használja, mert egyetlen elavult készülék a többit is veszélybe sodorhatja. A régebbi iPhone-ok, például az XS és az XR az iOS 18.7.13-ban kapják meg a javítást, és iPadre, Macre, Apple Watchra is van frissítés.

Ha egy eszköz már nem frissíthető, kapcsold ki rajta az AirDrop-fogadást. Utasíts el minden váratlan AirDrop-kérést, akkor is, ha ismerős név szerepel rajta.

A cégeknek érdemes ellenőrizniük, hogy a munkahelyi iPhone-okra tényleg felkerült-e a frissítés. Akit nagyobb eséllyel ér célzott támadás, például újságírók és vezetők, a Zárolási módot is bekapcsolhatja.

Források: [Calif](https://calif.io/research/airdrop), [The Hacker News](https://thehackernews.com/2026/12/researchers-exploit-ios-certificate.html)
