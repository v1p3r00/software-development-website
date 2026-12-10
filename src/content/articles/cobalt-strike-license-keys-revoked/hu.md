---
title: "A Fortra minden Cobalt Strike licenckulcsot visszavont egy MI-vezérelt biztonsági incidens után"
description: "A Fortra új licenceket ad ki a Cobalt Strike 4.13.1-hez egy MI-vezérelt kiberbiztonsági esemény után. Szerinte az ügyféladatokat és a letöltőcsomagokat valószínűleg nem érintette."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Zárnyitó szerszámok készlete"
coverCredit: "Fotó: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-hírek, biztonság]
date: 2026-12-10 07:41
---

A Fortra visszavonta a Cobalt Strike, a cég kereskedelmi behatolástesztelő és red team eszköze összes jelenlegi licenckulcsát, miután saját megfogalmazása szerint "AI-driven cybersecurity event", vagyis MI-vezérelt kiberbiztonsági esemény történt. A cég minden ügyfelének új licencet ad ki egy új verzióval, a Cobalt Strike 4.13.1-gyel együtt, amely csak az új kulcsokat fogadja el. A The Hacker News szerint a Fortra december 7-én, hétfőn tette közzé a frissítést, miután egy héttel korábban óvintézkedésként leállította a termék letöltőszerverét.

## Mit közölt a Fortra

Az incidens részletei egyelőre szűkösek. A Cobalt Strike blogján megjelent bejegyzés szerint a Fortra "recently identified an AI-driven cybersecurity event", és a vizsgálat még tart. Azt nem árulta el, hogyan jutott be a támadó, mely rendszereket érte el, és milyen szerepe volt az MI-nek.

A cég jelenlegi értékelése szerint a Cobalt Strike ügyféladatait és a szoftver letöltőcsomagjait nem érintette az eset, de hozzáteszi, hogy ez a vizsgálat előrehaladtával változhat. A The Hacker News szerint a Fortra a Cobalt Strike letöltőszerverén kívül óvintézkedésként ideiglenesen több más termék külső szolgáltatásait is leállította, köztük a Brand Protectiont, a Suspicious Email Analysist és a Cloud Email Protectiont.

## Új verzió, új kulcsok

A 4.13.1-es verzió működésében megegyezik a 4.13-assal. Az egyetlen változás a licencelésben van: minden 4.13-as licencet elutasít, és csak új 4.13.1-es kulccsal működik. A Fortra arra kéri az ügyfeleket, hogy "at your earliest convenience", vagyis amint lehet, térjenek át rá, és közölte, hogy ügyfélszolgálati csapata megkezdte az új fájlok kiküldését. "Our goal is that all customers have received their new 4.13.1 license keys by the end of this week", írta a cég, vagyis a cél az, hogy a hét végéig minden ügyfél megkapja az új kulcsot.

A folyamatban lévő megbízásokon dolgozó csapatok kapnak némi haladékot. A Fortra szerint a meglévő 4.13-as telepítések a 4.13-as licenc lejártáig működnek, így a futó teszteket nem kell azonnal leállítani. A letöltőszolgáltatás "a number of days", azaz napok óta nem érhető el, a cég szerint dolgoznak a mielőbbi helyreállításán.

Az összes kulcs visszavonása durva lépés, és a Fortra nem magyarázta meg az okát. Általánosságban, ha licencadatok szivárognak ki, érvényes kulcsokkal illetéktelenek is letölthetik vagy futtathatják az eszköz eredeti példányait. Azzal, hogy új verziót párosít új kulcsokkal, a Fortra minden régi licencet használhatatlanná tesz az aktuális kiadáshoz, akár kiszivárgott, akár nem.

## Miért fontos a Cobalt Strike

A Cobalt Strike-ot a biztonsági csapatok széles körben használják valódi támadók szimulálására. Feltört és kiszivárgott példányai ugyanakkor évek óta a zsarolóvírusos bandák és más bűnözői csoportok kedvelt eszközei. A Fortra a Microsofttal és a bűnüldöző szervekkel együtt lépett fel az illegális példányok ellen, és a The Record szerint a cég közlése alapján az eszköz rosszindulatú használata 80 százalékkal csökkent ezt követően. A licencadatok vagy a szoftver bármilyen kiszivárgása veszélyeztetné ennek az eredménynek egy részét, ez magyarázza az óvatos reakciót.

Az eset egy szélesebb trendbe illeszkedik. A The Hacker News a GreyNoise adatait idézte, amelyek szerint az elmúlt 90 napban nagyjából 2238 támadás érte a cég csapdarendszereit MI-alapú támadó keretrendszerekből, például az ARTEX-ből és a CyberStrikeAI-ból. A támadások 207 IP-címről érkeztek, és a SonicWall, a Cisco, a Juniper, a Check Point és a Palo Alto Networks termékeit célozták.

## Mit jelent ez a vállalkozásodnak

Ha a céged vagy egy veled dolgozó biztonsági szolgáltató Cobalt Strike-ot használ, ellenőrizd, hogy megérkezett-e az új 4.13.1-es licenc, és tervezd meg a frissítést, mielőtt a jelenlegi 4.13-as licencek lejárnak. A letöltéseket csak a Fortra hivatalos szolgáltatásából végezd, amint az újra elérhető.

Mindenki más számára az eset arra emlékeztet, hogy a biztonsági cégek is célpontok. Kérdezd meg a biztonsági eszközeid szállítóit, hogyan védik a licencrendszereiket és a fejlesztési infrastruktúrájukat, és kövesd a Fortra végső megállapításait, amelyekből kiderülhet, hogyan változtatta meg az MI a támadás módját.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/fortra-revokes-all-current-cobalt.html), [Cobalt Strike blog](https://www.cobaltstrike.com/blog/cobalt-strike-4131-and-license-reissuance), [The Record](https://therecord.media/malicious-cobalt-strike-use-down)
