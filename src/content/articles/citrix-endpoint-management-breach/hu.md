---
title: "Feltörték a Citrix felhős eszközkezelőjét, minden ügyfélnek cserélnie kell a kulcsait"
description: "December 24-én ügyféladatokat másoltak le a Citrix Endpoint Managementből. A cég minden ügyféltől a jelszavak, tokenek és tanúsítványok cseréjét kéri."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade szerverek egy rackben"
coverCredit: "Fotó: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-hírek, security, cloud]
date: 2026-12-30 07:47
image: /articles/citrix-endpoint-management-breach/share-hu.jpg
---

Egy támadó 2026. december 24-én betört a Citrix Endpoint Management felhőszolgáltatásba, és ügyféladatokat másolt le. A Citrix ezt december 28-án hozta nyilvánosságra. A szolgáltatással cégek kezelik a dolgozók telefonjait és laptopjait. Az eset csak az ügyfelek egy részét érinti, a Citrix mégis mindenkitől azt kéri, hogy cserélje le a szolgáltatásban beállított összes belépési adatot. Ez azokra is vonatkozik, akiket nem keresett meg.

## Mihez férhettek hozzá

A The Hacker News szerint a támadó egy felhőszervert vett át, és onnan jutott el a szolgáltatás belépési adataihoz, az ügyfelek adatbázisaihoz és a mentésekhez. Ügyfelenként eltérő, hogy mi került veszélybe. A lehetséges adatok:

- felhasználónevek, e-mail-címek és mobilszámok
- az eszközök adatai, a korábbi tartózkodási helyekkel együtt
- a címtár és az átjáró beállításai
- jelszavak, hozzáférési tokenek, tanúsítványok és kulcsok

Az érintett ügyfeleknél a Citrix minden tárolt kulcsot és belépési adatot kiszivárgottnak tekint, a titkosítottakat is. Azt nem közölte, hány szervezetről van szó, ki volt a támadó, és hogy visszafejtette vagy felhasználta-e az adatokat.

## Egy régi összetevőn át jutottak be

A betörés a CVE-2026-90436 jelű, már ismert hibával kezdődött, amely az Apache Axis 1.4-ben van. Az Axis egy régi programkönyvtár, amely programok közötti kommunikációra való. A fejlesztői november 6-án közölték, hogy a kivezetett 1.x ágat nem javítják. Az amerikai CISA biztonsági ügynökség 9,8 pontosra értékelte a hibát a 10-es skálán, és november 18-án felvette a támadásokban kihasznált sebezhetőségek listájára. A betörés 36 nappal ezután történt.

A Citrix nem mondta el, mikor vette észre, hogy a saját szolgáltatása is sebezhető, és addig mivel védte.

Azóta kizárta a támadót, új szerverekre építette a szolgáltatást, kijavította a hibás összetevőt, és lecserélte a saját kezelésű kulcsait. Arra nem talált bizonyítékot, hogy más Citrix-termékhez is hozzáfértek volna.

## A saját szerverre is kell javítás

A XenMobile Servert, vagyis az ügyfelek által üzemeltetett változatot szintén támadják. A Citrix szerint a felhős adatlopás ezeket a szervereket nem érintette, de külön frissítés kell rájuk:

- 10.15-ös ág: Rolling Patch 15 Hotfix vagy újabb
- 10.16-os ág: Rolling Patch 10 Hotfix vagy újabb

Ha már a Rolling Patch 15 vagy 10 fut nálad, nézd meg, hogy a hotfix is benne van-e. Az alapkiadások jegyzetei ugyanis nem említenek biztonsági javítást.

## Mit jelent ez a vállalkozásodnak

Ha a céged a felhős szolgáltatást használja, akkor is végezd el ezeket, ha a Citrix nem írt neked:

- Cseréld le az API-kulcsokat és a hozzáférési tokeneket, az Apple VPP- és DEP-tokeneket is, amelyek az alkalmazásvásárláshoz és az eszközök regisztrálásához kellenek.
- Adj új jelszót a szolgáltatáshoz kapcsolt Active Directory- és Entra ID-fiókoknak, az LDAP-szolgáltatásfióknak is.
- Változtasd meg a házirendekkel kiküldött wifi- és VPN-jelszavakat.
- Újítsd meg az Apple push tanúsítványát (APNs) ugyanazzal a szervezetnévvel és Apple ID-val. Más Apple ID-val minden eszközt újra kell regisztrálni.
- Keress ismeretlen eszközöket és fiókokat december 24-től kezdve.
- Szólj a kollégáknak, hogy a nevükre, e-mail-címükre vagy telefonszámukra szabott adathalász üzenet érkezhet.

Kérdezd meg az adatvédelmi tisztviselődet vagy egy jogászt, hogy személyes adatnak számít-e, amit a rendszerben tároltál, és van-e bejelentési kötelezettséged. A GDPR szerint a hatóságot általában a tudomásszerzéstől számított 72 órán belül kell értesíteni.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html)
