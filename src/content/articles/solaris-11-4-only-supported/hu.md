---
title: "Januártól már csak a Solaris 11.4-hez ad frissítést az Oracle"
description: "2027 januárjában lejár a Solaris 10 és 11.3 kiterjesztett támogatása. Ezekhez nem jön több javítás, a 11.4-es verzió viszont 2037-ig támogatott."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "1980-as évekbeli 8 bites otthoni számítógépek gyűjteménye"
coverCredit: "Fotó: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-hírek, software, unix]
date: 2026-12-25 07:32
image: /articles/solaris-11-4-only-supported/share-hu.jpg
---

2027 januárjától a Solaris 11.4 lesz az Oracle Unix-rendszerének egyetlen olyan változata, amely még frissítéseket kap. A The Register december 24-i cikke szerint ekkor jár le a Solaris 10 és a Solaris 11.3 kiterjesztett támogatása. Aki ezeket használja, a meglévő javításokat továbbra is eléri, újakat viszont nem kap.

## Mi változik januárban

A kiterjesztett támogatás éjjel-nappali segítséget és szoftverfrissítéseket jelent. Eredetileg 2025-ben ért volna véget, a 2027. januári határidőt az Oracle 2023 októberében jelentette be. Ugyanez a dátum érvényes a Solaris Cluster 3.3.x kiterjesztett és a Solaris 10 Containers elsődleges támogatására is.

Ezután a régi verziók fenntartó támogatásba kerülnek. Az ügyfelek letölthetik, ami már megjelent, de az Oracle nem készít hozzájuk új szoftvert. A cég 2023-as bejegyzése szerint a határidő után felkínálhat egy Market Driven Support nevű konstrukciót. Hogy ez valóban elindul-e, és mennyibe kerül majd, a források nem írják.

## A 11.4 még egy évtizedig marad

A Solaris 11.4 jóval hosszabb időre számíthat. Az Oracle 2024-ben 2037-ig hosszabbította meg a támogatását, így aki frissít, nagyjából tíz évet nyer.

A frissítések üteme viszont lassult. A Support Repository Update nevű rendszeres csomagok korábban havonta jelentek meg, most negyedévente kettő érkezik. A 11.4 századik ilyen csomagját a The Register 2027 második felére várja.

## A Suntól az egyetlen verzióig

A Solaris a Sun Microsystems felvásárlásával került az Oracle-höz, a 7,4 milliárd dolláros üzletet 2009-ben jelentették be. A cég 2017-ben erősen megvágta a Solaris-csapatot, és úgy döntött, hogy a 11.4 lesz az utolsó nagy kiadás. Azóta folyamatos frissítésekben érkeznek a változások.

## A régi alkalmazások gyakran átvihetők

Az Oracle a bináris kompatibilitási garanciájára hivatkozik. Azoknak az alkalmazásoknak, amelyek a dokumentált Solaris-felületeket használják, az újabb verziókon és szervereken is futniuk kell. A cég példája egy Solaris 8-ra írt program, amely Solaris 11.4 alatt, SPARC T8 szerveren működik. A Solaris 11 egy elkülönített zónában Solaris 10-es környezetet is tud futtatni. Ez akkor segít, ha egy alkalmazást nem lehet közvetlenül átköltöztetni.

Alessandro Galimberti, a Gartner elemzője a The Registerben arra figyelmeztet, hogy ne a felhő legyen az automatikus választás, és senki ne építsen egyetlen szoftverszolgáltatóra. Szerinte a költözési kedvezmények visszatérő költségeket takarhatnak el.

## Mit jelent ez a vállalkozásodnak

Ha a cégedben még fut Solaris 10-es vagy 11.3-as szerver, például egy régi adatbázis vagy termelési rendszer alatt, január után már nem javítják benne az új biztonsági réseket. Három lépéssel kezdd:

1. Írd össze az összes Solaris-gépet, a verziójukat és a rajtuk futó alkalmazásokat.
2. Teszteld ezeket az alkalmazásokat Solaris 11.4-en, vagy azon belül egy Solaris 10-es zónában.
3. Az átállásig válaszd le a régi szervereket az internetről és az irodai hálózatról, és ellenőrizd, hogy a mentések visszaállíthatók.

Ha teljesen elhagynád a Solarist, több évre előre hasonlítsd össze az üzemeltetési költségeket, ne csak a költözés árát nézd.

Források: [The Register](https://www.theregister.com/os-platforms/2026/12/24/solaris-gets-closer-to-a-final-sunset-as-oracle-ends-support-for-all-but-one-version/5316873), [Oracle](https://blogs.oracle.com/solaris/post/new-end-date-of-extended-support-for-oracle-solaris-10-and-113)
