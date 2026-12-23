---
title: "8,5 millió ember adatait vitték el a brit adóhivataltól egy 2017-es, befoltozatlan hibán át"
description: "A HMRC hónapokig tudott a WebLogic hibájáról, és elfogadhatónak ítélte a kockázatot. Az érintetteket azóta sem értesítették a lopásról."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, security, data-breach]
date: 2026-12-23 07:45
image: /articles/hmrc-breach-8-5-million-reprimand/share-hu.jpg
---

Megrovást kapott a brit adóhivatal, a HMRC egy 2023-as adatlopás miatt, amelyben egy támadó 8,5 millió ember kapcsolattartási adatait másolta le. A brit adatvédelmi hatóság, az Information Commission (korábbi rövidítésén ICO) december 18-án, pénteken tette közzé a döntést. A HMRC a betörés előtt már körülbelül öt hónapja tudott a sebezhető szerverről, mégsem javította ki.

## Hatéves hiba, nyitva hagyva

A támadó a CVE-2017-10271 jelű hibát használta ki az Oracle WebLogic szerverszoftverében. A javítás 2017 októbere óta elérhető. A The Record szerint egy külső fél 2023 márciusában szólt a HMRC-nek a hibáról.

A hivatal saját, 2023 januári szabályzata 30 napot adott a magas kockázatú hibák javítására. A brit kormány Cyber Essentials szabványa 14 napot ír elő. A HMRC azért tartotta elfogadhatónak a kockázatot, mert el akart költözni a szervert tároló adatközpontból. A költözésnek 2023 decemberére kellett volna befejeződnie, de csúszott.

A HMRC azzal érvelt, hogy a régi rendszer frissítése komoly tervezést igényelt, és fennakadást okozhatott volna az ügyfeleknek nyújtott szolgáltatásokban. A hatóság szerint a személyes adatok kockázata többet nyomott a latban a költségeknél, és az incidens elkerülhető lett volna.

## Közel két hónap a rendszerben

A támadó 2023. szeptember 1-jén jutott be, legalább október 25-ig aktív volt, és többször is töltött le adatokat. A HMRC ebből semmit sem vett észre. A hatóság szerint a támadás előtt nem kerestek sebezhetőségeket az érintett rendszeren, és behatolási tesztet sem végeztek.

A figyelmeztetés kívülről jött. A brit nemzeti kiberbiztonsági központ (NCSC) 2024 januárjában szólt, a hivatal pedig február 5-én állapította meg biztosan a lopást. A támadó egy másik hibával, a CVE-2020-2555-tel is próbálkozott, hogy mélyebbre jusson a hálózatban, de ez nem sikerült.

## Mit vittek el

Az adatok a HMRC telefonos ügyfélszolgálatától származnak:

- nevek és címek
- a hivatallal való kapcsolatfelvétel napja és időpontja
- legalább egy esetben a társadalombiztosítási szám

A HMRC azt állítja, hogy a támadó nem fért hozzá sem magánszemélyek, sem cégek adószámlájához. Az esethez köthető csalásnak vagy anyagi kárnak sem találták nyomát.

## Miért nem szóltak senkinek

A HMRC nem értesítette a 8,5 millió embert, és most sem tervezi. A hatóság elfogadta, hogy a brit jog ezt nem tette kötelezővé, mert az adatok kevéssé érzékenyek.

Hozzátette viszont, hogy értesítés nélkül az emberek nem tudhatták, ha egy őket ért kár ehhez az incidenshez kötődött. A HMRC a hatóságnak küldött saját jelentésében arra is figyelmeztetett, hogy az érintettek később adathalász támadások célpontjai lehetnek.

## Mit mond most a HMRC

A hivatalt vezető John-Paul Marks teljes egészében elfogadta a megállapításokat. A HMRC közlése szerint 2024-ben megszüntették a régi adatközpont sebezhetőségeiből eredő kockázatot, és szigorították a felügyeletet. A többi elavult adatközpontot 2028 végéig zárnák be.

A hivatal nem árulta el, ki hagyta jóvá, hogy a hiba nyitva maradjon, és azt sem, hogy van-e még befoltozatlan rés más régi rendszerekben. A támadó kiléte nem ismert.

## Mit jelent ez a vállalkozásodnak

A közelgő rendszercsere gyakori ok a frissítés halogatására, és ez az eset megmutatja, mi történik, ha a csere késik. Ha vállalsz egy ilyen kockázatot, írd le, ki hagyta jóvá, adj neki lejárati dátumot, és gondoskodj átmeneti védelemről, például vedd le a szervert a nyilvános internetről.

Nézesd át rendszeresen a régi szervereidet is. A HMRC-nek papíron volt frissítési szabálya, a sebezhető gépet mégsem vizsgálta és tesztelte senki. Az adóhivatal nevében érkező hívásokkal és e-mailekkel is légy óvatos: attól, hogy a feladó tudja a nevedet és a címedet, még nem biztos, hogy hivatalos.

Források: [The Record](https://therecord.media/british-tax-agency-hacked-and-never-told-victims), [SecurityWeek](https://www.securityweek.com/british-tax-agency-data-breach-impacts-8-5-million/), [HMRC-közlemény](https://www.gov.uk/government/publications/hmrcs-response-to-the-information-commission-report/hmrcs-response-to-the-information-commission-report-on-a-2023-data-incident)
