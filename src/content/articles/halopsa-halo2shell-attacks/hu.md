---
title: "Támadják az IT-szolgáltatók HaloPSA szervereit a Halo2Shell nevű hibán át"
description: "A Halo a saját felhőjét már javította, a saját szerveren futó HaloPSA-hoz viszont a 2.250.115 vagy a 2.264.9 kell. A frissítés a bent lévő támadót nem űzi ki."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, security, software]
date: 2026-12-30 07:37
image: /articles/halopsa-halo2shell-attacks/share-hu.jpg
---

Támadók használják ki a Halo2Shell nevű kritikus hibát a nem frissített HaloPSA szervereken. A szoftvert gyártó Halo ezt 2026. december 28-án erősítette meg. A HaloPSA-t informatikai szolgáltatók és vállalati IT-csapatok használják hibajegyekhez, számlázáshoz és ügyfél-kommunikációhoz. A hibával egy kívülálló belépés nélkül rendszergazda lehet, majd átveheti a Windows-szerver irányítását.

## Kiket érint

Azok az ügyfelek vannak veszélyben, akik saját szerveren futtatják a HaloPSA-t. A felhős változatról a Halo azt írja, hogy minden példányt kijavítottak, és feltörésnek nincs nyoma.

A Huntress biztonsági cég szerint december 28-ig legalább egy szervezetet ért támadás. Ott még nem telepítették a frissítést, de sikerült megállítani a támadókat, mielőtt továbbjutottak volna. A BleepingComputer úgy tudja, hogy a Huntress három IP-címről több mint 220 támadó kérést látott.

Sikeres támadásnál ügyféladatok, jelszavak és API-kulcsok kerülhetnek ki. A kapcsolt szolgáltatások, például a Microsoft 365 és a távfelügyeleti eszközök belépési adatai is veszélyben vannak. Emiatt egyetlen informatikai szolgáltató feltörése sok ügyfelet érinthet.

## Hogyan reagált a Halo

Sean Bales független kutató december 27-én tette közzé a részleteket és a működő támadókódot. A BleepingComputer szerint a Halo órákon belül lépett:

- December 27., világidő szerint 20.35: megjelenik a kód. Nagyjából egy órával később a Halo bekapcsolja az első szűrőket.
- 22.37: elővigyázatosságból hat régióban minden felhős ügyfelet lekapcsol.
- December 28., 6.25: az összes felhős példány javítva, újra működik.
- December 28. délután: a Halo megerősíti, hogy a saját üzemeltetésű szervereket támadják.

A hibának egyelőre nincs CVE-azonosítója, ezért az ilyen számokra építő ellenőrző eszközök nem biztos, hogy jelzik.

## Hogyan javítsd

A javított verzió a 2.250.115 (stabil) és a 2.264.9 (béta). A Halo nyomatékosan kéri, hogy a frissítésig vedd le a hálózatról a saját szerveredet. Előtte mentsd el a naplókat és az adatbázist, mert bizonyítékként szükséged lehet rájuk.

A cég arra is figyelmeztet, hogy a frissítés nem távolítja el azt, aki már bejutott. Az ellopott API-kulcsok, a megváltoztatott jelszavak és a hátrahagyott Windows-fiókok utána is működhetnek. Ezért minden saját szervert át kell nézni, bármikor kapta is meg a javítást. December 27-től ezeket keresd:

- API-kulcsok és rendszergazdai fiókok, amelyeket nem a csapatod hozott létre
- új Windows-fiókok, szolgáltatások vagy ütemezett feladatok
- web.config fájl egy SentItems mappában
- a webszerver által indított szokatlan programok

A Halo azt is javasolja, hogy ellenőrizd a HaloPSA SQL Server-fiókját. Ennek nem szabad a legmagasabb, sysadmin szerepkörben lennie. Ha betörésre gyanakszol, válaszd le a gépet, őrizd meg a naplókat, és keresd a Halo ügyfélszolgálatát.

## Mit jelent ez a vállalkozásodnak

Lehet, hogy sosem hallottál a HaloPSA-ról, de az informatikai szolgáltatód használhatja. Írj neki egy rövid levelet, és kérj írásos választ három dologra: saját szerveren futtatja-e, mikor frissítette, és kereste-e a betörés jeleit.

Ha a válasz nem megnyugtató, cseréld le a szolgáltatónál tárolt jelszavaidat és API-kulcsaidat. Kezdd a Microsoft 365 rendszergazdai fiókjaival és a távoli eléréssel. Vedd el azokat a hozzáféréseket, amelyekre a szolgáltatónak már nincs szüksége, a többinél kapcsold be a többlépcsős belépést.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/halo-confirms-hackers-are-exploiting.html), [BleepingComputer](https://www.bleepingcomputer.com/news/security/halopsa-urges-self-hosted-users-to-go-offline-amid-zero-day-attacks/)
