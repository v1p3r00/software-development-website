---
title: "Újraírt hátsó ajtóval tért vissza a Lazarus, a Chrome és az Edge mentett jelszavai is célpontok"
description: "A Gen Digital novemberben egy japán gépen találta meg a BLINDINGCAN új változatát. Azt a kulcsot is megszerzi, amely a mentett jelszavakat védi."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, security, malware, browsers]
date: 2026-12-27 07:18
image: /articles/lazarus-blindingcan-browser-passwords/share-hu.jpg
---

Az Észak-Koreához kötött Lazarus csoport újraírta a BLINDINGCAN nevű hátsó ajtaját, és olyan eszközökkel együtt vetette be, amelyek segítenek visszafejteni a Chrome-ban és az Edge-ben mentett jelszavakat. Az új változatot Alexandru-Cristian Bardaș, a Gen Digital kutatója elemezte, miután 2026 novemberében egy japán számítógép ellen használták. Az eredményekről december 25-én írt a The Hacker News.

A BLINDINGCAN, más néven AIRDRY vagy ZetaNile, távoli irányítást ad a támadóknak a gép felett. Az amerikai CISA 2020 augusztusában írta le először. Az Operation Dream Job nevű, évek óta tartó kampányhoz kötik, amely állásajánlatnak álcázott dokumentumokkal csalja lépre az embereket.

## Régi parancsok, új burok

Az új változat ugyanazokat a parancsokat ismeri, mint a 2025 októberében látott elődje. Körülöttük viszont szinte mindent lecseréltek: a titkosítást, az adatátvitelt, a beállítások tárolását és a rejtőzködést is.

A kártevő két részből áll. Egy kis betöltő egy szokásos Windows-folyamaton belül fut, felveszi a kapcsolatot a támadók szerverével, és letölti a fő programot. A forgalmat a HTTPS-kapcsolaton belül még egyszer titkosítja. Ha a szerver tíz próbálkozásra sem válaszol, a rendszer proxybeállításain keresztül próbálkozik újra.

## Hogy jönnek ide a böngészős jelszavak

A Chrome és az Edge a böngészőhöz kötött kulccsal védi a mentett jelszavakat és sütiket. Ennek App-Bound Encryption a neve. A kutató két megkerülő módszert talált:

- a memóriában ott volt a ChromElevator, egy nyilvánosan elérhető eszköz, amely kijátssza ezt a védelmet
- egy másik összetevő a böngésző védett kulcsát gyűjtötte be, így a támadók később, a saját gépükön is visszafejthetik a jelszavakat és a sütiket

Az ellopott süti legalább akkora gond, mint a jelszó. Egy érvényes munkamenet-sütivel új bejelentkezés nélkül is be lehet jutni egy fiókba. A támadók egy olyan összetevőt is telepítettek, amely a billentyűleütéseket és a vágólapot rögzíti.

## Hol bukkant fel

Az eszközkészlet legkorábbi nyoma 2026. szeptember 2-áról, egy Fülöp-szigeteki gépről származik. December közepén egy második japán gépen is megtalálták ugyanezeket a betöltőket.

Két ország három gépe kevés, ez inkább célzott műveletre vall, mint tömeges támadásra. A cikk nem nevezi meg az áldozatokat.

## Amit nem sikerült kideríteni

Nem tudni, hogyan jutottak be a támadók először a gépre. Néhány titkosított fájl nem került elő, és az egyik betöltőből csak hiányos másolat maradt. Az sem világos, hogy a ChromElevator minden esetben megérkezik-e.

## Mit jelent ez neked

Az otthoni felhasználók többsége nem célpontja ennek a csoportnak. Ha viszont olyan cégnél dolgozol, amely állami hátterű hackereket is érdekelhet, légy óvatosabb, főleg az állásajánlatokkal.

- Ne nyiss meg ismeretlentől kapott állásleírást vagy próbafeladatot a céges gépen. Előbb nézd meg az ajánlatot a cég saját oldalán.
- A fontos jelszavakat külön jelszókezelőben tartsd, a fiókokat pedig védd passkey-jel vagy hardverkulccsal.
- Fertőzés után nem elég jelszót cserélni. Jelentkezz ki minden munkamenetből is, hogy a lopott sütik ne működjenek, és ezt egy tiszta eszközről tedd meg.
- A rendszergazdák keressenek ismeretlen Windows-szolgáltatásokat és szokatlan mappákból betöltött programkönyvtárakat.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/lazarus-deploys-rewritten-blindingcan.html)
