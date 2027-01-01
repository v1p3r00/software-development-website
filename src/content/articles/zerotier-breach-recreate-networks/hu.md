---
title: "Betörtek a ZeroTierhez, az ügyfeleknek új hálózatot kell létrehozniuk"
description: "A támadók december 18. és 22. között fértek hozzá a cég rendszereihez. A hálózatokat vezérlő kulcsok is veszélybe kerülhettek, de ezt nem erősítették meg."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, security]
date: 2027-01-01 07:28
image: /articles/zerotier-breach-recreate-networks/share-hu.jpg
---

A ZeroTier arra kéri az ügyfeleit, hogy hozzanak létre új hálózatot, és költöztessék át rá az eszközeiket. A cég szolgáltatása virtuális magánhálózatba köti össze a gépeket. Az előzetes vizsgálat szerint támadók 2026. december 18. és 22. között hozzáfértek a belső rendszereihez. A biztonsági közlemény december 25-én jelent meg.

A legnagyobb gondot azok a kulcsok jelentik, amelyekkel az ügyfelek hálózatait vezérlik. A ZeroTier nem tudja megerősíteni, hogy hozzáfértek-e ezekhez, és nincs is erre utaló bizonyítéka.

## Mi történt

A ZeroTier december 21-én észlelte a jogosulatlan tevékenységet. A gyanú szerint a támadók egy nulladik napi, vagyis a gyártó előtt ismeretlen hibát használtak ki a Legacy Central platformon. Ez a hálózatok kezelésére szolgáló régebbi webes felület. A hibáról a cég nem közölt részleteket.

A közlés szerint a támadók ezekhez fértek hozzá, vagy ezeket vették célba:

- a belső hálózat és az adatbázisok
- korlátozott mennyiségű számlázási adat
- esetleg a forráskódtárolók

Az érintett szolgáltatások listáján a Legacy Central Dashboard, a Controller Pool, az Identity Management és a New Central Dashboard szerepel. A ZeroTier nem közölte, hány ügyfélről van szó, és ki állhat a támadás mögött.

## Miért fontosak a vezérlőkulcsok

Egy ZeroTier-hálózatban a vezérlő dönti el, melyik eszköz csatlakozhat, és milyen beállításokat kap. Sok ügyfél a ZeroTier által üzemeltetett vezérlőt használja. Akinél ott van a kulcsa, módosíthatja a hálózat beállításait, és idegen eszközt is felvehet.

Egy ilyen eszköz már a magánhálózaton belül lenne, ahol fájlszervereket, kamerákat vagy távoli asztalokat érhetne el. A ZeroTier szerint nincs bizonyíték arra, hogy bárki jogosulatlanul módosított volna hálózatot.

A közlemény után létrehozott hálózatok már új vezérlőkulcsot kapnak. Ezért javasol a cég költözést, és nem csak jelszócserét.

## Ami nem érintett

A ZeroTier szerint ezeket a részeket nem érte el az incidens:

- az általa üzemeltetett gyökérszerverek, amelyek segítenek az eszközöknek megtalálni egymást
- az ügyfelek által működtetett saját vezérlők
- a ZeroTier One szoftver és a protokoll
- a ZeroTier Quantum termék
- a hálózatokon áthaladó titkosított forgalom

Az eszközök közötti forgalom végpontok között titkosított, ezért a cég szerint kívülállók nem tudják elolvasni. A kockázat tehát főleg az, hogy ki léphet be egy hálózatba.

## Hogyan reagált a cég

A ZeroTier lecserélte a hozzáférési adatait és a biztonsági kulcsait, kijavította a hibát, új szervereket állított be, és szigorította a megfigyelést. Külső szakértőket is bevon, és értesíti a hatóságokat. Azokat az ügyfeleket, akiknek az adatai érintettek lehetnek, közvetlenül keresi meg.

## Mit jelent ez a vállalkozásodnak

Kis cégek gyakran használnak ZeroTierhez hasonló eszközt arra, hogy otthonról elérjék az irodai szervert, vagy összekössék a telephelyeiket. Ha a hálózatodat a ZeroTier saját szolgáltatásán keresztül kezeled, ne várj személyes értesítésre.

1. **Készíts listát** a hálózatokról, tagokról, útvonalakról és hozzáférési szabályokról. Mentsd el a beállításokat, mielőtt bármihez hozzányúlsz.
2. **Hozz létre új hálózatot,** és csoportokban költöztesd az eszközöket. Olyannal kezdd, amelyhez fizikailag is hozzáférsz, nehogy kizárd magad egy távoli szerverről.
3. **Ellenőrizd a régi hálózat összes tagját.** Távolítsd el az ismeretlen eszközöket és rendszergazdákat, és keresd a módosult beállításokat.
4. **Állítsd be újra a többlépcsős azonosítást.** Ha eddig nem használtad, kapcsold be.
5. **Töröld a régi hálózatot,** amikor már semmi sem függ tőle.

Azt is nézd meg, mihez férne hozzá egy újonnan csatlakozó eszköz. A fájlmegosztásnak, a routernek és a távoli asztalnak a magánhálózaton belül is kell saját jelszó. A magánhálózat csak az egyik védelmi réteg, a fontos rendszereknek külön is ellenőrizniük kell, ki csatlakozik.

Óvatosan kezeld a ZeroTierre hivatkozó számlákat és üzeneteket. Számlázási adatok is érintettek, és ezekkel hitelesebbnek tűnhet egy csalás. A szolgáltatást a cím beírásával nyisd meg, ne egy e-mail linkjéről.

A ZeroTier szerint a saját vezérlőt működtető cégeket a kulcsok ügye nem érinti. A taglista átnézése nekik is csak néhány perc, és megéri.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/zerotier-discloses-breach-linked-to.html), [CyberInsider](https://cyberinsider.com/zerotier-data-breach-network-security/)
