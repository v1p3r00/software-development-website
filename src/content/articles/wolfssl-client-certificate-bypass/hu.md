---
title: "Három wolfSSL-hiba engedte át a klienseket a tanúsítvány-ellenőrzésen, CVE-számot egyik sem kapott"
description: "Abhinav Agarwal kutató nginxszel mutatta be a megkerüléseket. Az 5.9.6-os verzió mindhármat javítja, de a hibakeresők hallgathatnak róluk."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, security, encryption, web]
date: 2026-12-27 07:09
image: /articles/wolfssl-client-certificate-bypass/share-hu.jpg
---

Abhinav Agarwal biztonsági kutató három módszert írt le, amellyel meg lehet kerülni a kliensoldali tanúsítványok ellenőrzését a wolfSSL-ben, egy hálózati kapcsolatokat titkosító programkönyvtárban. Mindhárom hibát kijavították, és az 5.9.6-os verzió az összes javítást tartalmazza. CVE-számot viszont egyik sem kapott, írja a The Hacker News, ezért a szám alapján kereső eszközök nem feltétlenül jeleznek.

## Mire való a klienstanúsítvány

A legtöbb webhelyen csak a szerver igazolja magát. Egyes rendszerek a látogatótól is igazolást kérnek, egy, az eszközre telepített digitális tanúsítvánnyal. A cégek belső szolgáltatásoknál, szerverek közötti kapcsolatoknál és programozási felületeknél használják.

Ha ez az ellenőrzés hibázik, egy idegen megbízható eszköznek látszhat. Ezért fontosak ezek a hibák akkor is, ha a hétköznapi webhelyek nem használják ezt a funkciót.

## A három hiba

- **Az elutasított kibocsátó megbízható maradt.** A kliens elküldhette a saját hitelesítésszolgáltatóját. A kapcsolat meghiúsult, a szerverfolyamat mégis megbízott benne, így a következő kérés már átment. A 4.2.0 és 5.9.4 közötti verziók érintettek, a javítás az 5.9.6-ban van.
- **A szerver saját lánca túl sokat ért.** A szerver saját tanúsítványláncának elemeit klienstanúsítványok kibocsátójaként is elfogadta. A 3.11.0 és 5.9.2 közötti verziók érintettek, a javítás az 5.9.4-ben van.
- **A folytatott munkamenetnél kimaradt egy bizonyítás.** Egy TLS 1.3-kapcsolat folytatásakor a szerver úgy is elfogadta a kliens személyazonosságát, hogy az nem igazolta a hozzá tartozó kulcsot. Az 5.2.0 és 5.9.2 közötti verziók érintettek, a javítás az 5.9.4-ben van.

Az 5.9.4-es verzió tehát az első hibával szemben még védtelen.

## Mennyire súlyos

Agarwal mindhárom hibára 9,1-es súlyosságot javasolt a 10-es skálán. A The Hacker News az átnézett iratokban nem talált értékelést a wolfSSL-től.

A vizsgálatnak korlátai is vannak. Egyetlen környezetben készült, kötelező klienstanúsítványt kérő nginx 1.28.1-gyel. A lap nem talált független megerősítést, sem támadásról szóló jelentést. Az OpenSSL-lel fordított nginxről az eredmények semmit sem mondanak.

## Miért nincs CVE

A CVE-szám az a közös azonosító, amelyről a biztonsági eszközök, a beszállítók és az ügyfelek ugyanarra a hibára ismernek. A wolfSSL szabályzata szerint az érdemi biztonsági hatású hibák kapnak ilyet, de utólag, a már nyilvános javítások után nem adnak ki számot.

A felhasználónak ez gyakorlati gond. A javítás szerepel a kiadási jegyzetekben, egy csak CVE-számokat felsoroló automatikus jelentésből viszont nem biztos, hogy kiderül a frissítés szükségessége.

## Mit jelent ez a vállalkozásodnak

Kérdezd meg a fejlesztődet vagy a beszállítódat, hogy használja-e valamelyik szolgáltatásotok vagy eszközötök a wolfSSL-t klienstanúsítványok ellenőrzésére. Ha nem, ez a három hiba nem érint.

Ha igen, ezek a lépések következnek:

- Derítsd ki a pontos verziót. Ne elégedj meg egy tiszta sebezhetőségi jelentéssel.
- Válts az 5.9.6-ra, vagy olyan változatra, amelyben mindhárom javítás benne van.
- Fordíttasd újra azokat a programokat, amelyekbe a könyvtárat beépítették. A rendszercsomag frissítése ezeken nem változtat.
- Indíttasd újra a szolgáltatásokat, hogy a régi folyamatok leálljanak.

A klienstanúsítvány ne legyen az egyetlen védelem. Az alkalmazáson belüli második ellenőrzés csökkenti a kárt, ha az egyik réteg hibázik.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/researcher-finds-3-wolfssl-client.html)
