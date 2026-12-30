---
title: "A Blackboard megerősítette: betörés miatt állt le világszerte a tanulási platformja"
description: "December 26-án kapcsolták le a rendszert, miután támadók egy belépési beállítás hibáján át több ügyfélhez bejutottak. A szolgáltatást fokozatosan állítják vissza."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, security, education]
date: 2026-12-30 07:38
image: /articles/blackboard-breach-global-outage/share-hu.jpg
---

A Blackboard megerősítette, hogy biztonsági incidens miatt kapcsolta le világszerte az online tanulási platformját. A leállítás 2026. december 26-án, az Egyesült Államok keleti parti ideje szerint hajnali fél 3-kor kezdődött. A visszaállítás december 27-én este indult, a cég onnantól számítva 24-36 órán belül ígért teljes működést.

A Blackboardot egyetemek, főiskolák és iskolák használják tananyagokhoz, beadandókhoz, online vizsgákhoz, valamint a tanárok és diákok közötti üzenetekhez. A SecurityWeek szerint több mint 70 országban közel 1000 intézmény dolgozik vele.

## Hogyan jutottak be a támadók

A cég szerint az egyszeri bejelentkezés (SSO) egyik beállítási hibája tette lehetővé az illetéktelen hozzáférést. Az egyszeri bejelentkezéssel egyetlen fiókkal, például az egyetemi azonosítóval több szolgáltatásba is be lehet lépni. Ha a két rendszer összekapcsolását rosszul állítják be, olyan is bejuthat, akinek nincs joga hozzá. Bővebb részleteket a Blackboard nem közölt.

A támadók korlátozott számú ügyfél rendszeréhez fértek hozzá. Matthew Pittinsky vezérigazgató azzal indokolta a teljes leállítást, hogy így tudták megakadályozni a további hozzáférést, és időt nyertek a vizsgálatra.

## Kiknek az adatai érintettek

Korlátozott számú intézmény adataihoz fértek hozzá, őket a Blackboard közvetlenül értesítette. Azt nem árulta el, hány intézményről és milyen adatokról van szó. Pittinsky levélben azt írta, hogy rajtuk kívül máshol nem fértek hozzá illetéktelenül adatokhoz.

Maga a leállás jóval több helyen okozott gondot. Az amerikai kontinensen, Európában, a Közel-Keleten, Afrikában, valamint az ázsiai és csendes-óceáni térségben is érintette az ügyfeleket, sőt az amerikai kormányzati felhőt is. A SecurityWeek a leállásról beszámoló intézmények között említi a Bostoni Egyetemet, a Syracuse Egyetemet, a KU Leuvent és az Antwerpeni Egyetemet. A közleményeikből nem derül ki, hogy sérültek-e adatok.

A támadást eddig senki sem vállalta magára, az elkövető ismeretlen.

## Mi változik az újraindulás után

A Blackboard azt közölte, hogy lecserélte a kompromittálódott belépési adatokat, biztonságosabbá tette a belépést, szorosabban figyeli a gyanús tevékenységet, és szigorította a hozzáféréseket. Néhány ügyfélnek módosítania kell a belépési beállításait, mielőtt újra használhatja a rendszert.

A cég azt kéri az intézményektől, hogy tegyék kötelezővé a többlépcsős azonosítást, amelynél a jelszó mellé egy második igazolás is kell. Azt is kéri, hogy a belépést kezelő rendszer digitálisan írja alá a SAML-válaszokat és a bennük lévő állításokat is. A SAML egy elterjedt szabvány, amely átadja, hogy ki jelentkezett be. Az aláírás mutatja, hogy út közben senki sem módosította.

Néhány hónapon belül ez a második nagy eset ezen a területen. A rivális Canvas platformot fejlesztő Instructure-t is érték támadások, amelyek szolgáltatáskieséssel és személyes adatok ellopásával jártak.

## Mit jelent ez neked

Diákként vagy tanárként számíts olyan hamis levelekre, amelyek a leállásra hivatkozva új belépést kérnek. A platformot az iskolád honlapjáról nyisd meg, ne egy üzenetben kapott linkről. Ha az intézményed azt írja, hogy az adataid érintettek, cseréld le az ott használt jelszót, és mindenhol máshol is, ahol ugyanazt adtad meg.

Ha a cégedben van egyszeri bejelentkezés, a csendesebb napokban nézd át a hozzá kapcsolt szolgáltatások listáját. Töröld, amit senki sem használ, ellenőrizd, hogy be van-e kapcsolva az aláírások vizsgálata, és írd össze, ki módosíthatja ezeket a beállításokat. Oktatóként a tananyagokról és a jegyekről tarts saját másolatot is, hogy egy vizsga előtti leállás ne akassza meg a munkádat.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/blackboard-confirms-security-breach-behind-global-lms-outage/), [SecurityWeek](https://www.securityweek.com/blackboard-breach-triggers-global-learning-platform-outage/)
