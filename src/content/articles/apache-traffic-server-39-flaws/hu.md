---
title: "Az Apache Traffic Server 9.2.17 és 10.2.2 39 hibát javít, kettő 10,0-s CVSS-pontszámú"
description: "A frissítés kéréscsempészési és hozzáférés-szabályozási hibákat javít a gyorsítótárazó proxyban. Támadásról nem tudni, de érdemes mielőbb frissíteni."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, biztonság, web]
date: 2026-12-21 07:30
image: /articles/apache-traffic-server-39-flaws/share-hu.jpg
---

Az Apache Software Foundation kiadta az Apache Traffic Server (ATS) 9.2.17-es és 10.2.2-es verzióját, amelyek 39 biztonsági hibát javítanak a nyílt forráskódú gyorsítótárazó proxyban. A projekt irányító bizottsága december 16-án, kedden jelentette be a kiadásokat, a 39 CVE-bejegyzés pedig egy nappal később került be az amerikai sebezhetőségi adatbázisba (NVD). Két hiba a CVSS 3.1 szerinti legmagasabb, 10,0-s pontszámot kapta. Egyik hiba kihasználásáról sem érkezett eddig hír.

## A legsúlyosabb hibák

Az ATS a webszerverek előtt működik proxyként és gyorsítótárként, nagy mennyiségű HTTP-forgalmat kezel. Az Apache saját besorolása szerint az új hibák közül 5 fontos, 33 közepes és 1 alacsony súlyosságú. A The Hacker News szerint nyolc közülük legalább egy CVSS-változat szerint eléri a 9,0-t, a Corgea biztonsági cég pedig megjegyzi, hogy az Apache egyiket sem minősítette kritikusnak.

A legsúlyosabb a CVE-2026-150577 (CVSS 3.1 szerint 10,0). Ha egy kérésben két „Transfer-Encoding: chunked” fejlécsor szerepel, az ATS törzs nélküli kérésként kezeli, így a támadó egy második, rejtett kérést csempészhet át a proxyn. A hiba egy áprilisi megerősítő módosítás visszalépése, amely először a júliusi biztonsági kiadásban jelent meg, az akkor 34 hibát javított. Az érintett verziók: 9.2.15-től 9.2.16-ig, 10.1.4-től 10.1.5-ig és 10.2.0-tól 10.2.1-ig. A hibát Masaori Koshiba jelentette.

A szintén 10,0-s CVE-2026-150543 csak a 10.2-es ágat érinti. Ha a proxy.config.acl.subjects beállítás értéke PLUGIN, és nincs ellenőrzött kliens-IP-cím, akkor a remap-konfiguráció IP-alapú hozzáférési szabályai kimaradnak. Omkhar Arasaratnam és az Abraxas Labs jelentette.

A CVE-2026-150536 (9,3) egy másik kéréscsempészési hiba. Azokat a fejlécneveket, amelyek hash-értéke és hossza megegyezik egy ismert fejlécével, az ATS annak a fejlécnek tekinti. Ez a 9.0.0-s verziótól kezdve minden kiadást érint.

## További fontos javítások

A fontos besorolású CVE-2026-150582 lehetővé teszi, hogy a kliensek megkerüljék az ip_allow metóduskorlátozásait, például ha egy tiltott metódust kisbetűvel küldenek. A Corgea egy olyan hibát is említ, amelyben az OCSP-választ a méret ellenőrzése előtt írják be egy rögzített, 10 240 bájtos veremtárba, valamint egy TLS-hibát, amelynél az ATS a tanúsítvány Common Name mezőjére vált vissza, ha nem egyező DNS-név szerepel benne.

A három legsúlyosabb hiba egyike sem szerepelt a hét végén a CISA aktívan kihasznált sebezhetőségeket gyűjtő KEV-katalógusában, és a Corgea nyilvános exploitkódot sem talált. A kanadai kiberbiztonsági központ (Centre for Cyber Security) a frissítések telepítésére szólította fel a rendszergazdákat.

## Hogyan frissíts

A 9.x ág felhasználóinak a 9.2.17-re kell váltaniuk, a 10.1.x és 10.2.x felhasználóinak a 10.2.2-re, mert új 10.1-es kiadás nem készült. A Corgea felhívja a figyelmet, hogy a traffic_server folyamatot újra kell indítani, mert a konfiguráció újratöltése nem tölti be az új binárist. A disztribúciós csomagok késhetnek, a Debian bookworm 9.2.5-ös csomagja december 17-én még javítatlan volt.

A frissítés néhány működési változással is jár. Az ip_allow engedélylistáiban a metódusok egyeztetése mostantól pontos, a DNS-nevet tartalmazó szervertanúsítványokat már nem a Common Name alapján ellenőrzik, a cachekey előtag változása pedig gyorsítótár-tévesztéseket okoz, amíg a tár újra fel nem töltődik.

Azokhoz a rendszerekhez, amelyek nem frissíthetők azonnal, a Corgea a felesleges bővítmények eltávolítását javasolja, különösen a kliensbemenetet kezelő kísérleti bővítményekét. Egy előtét-proxyn vagy webalkalmazás-tűzfalon érdemes elutasítani a több Transfer-Encoding sort vagy ismételt chunked értéket tartalmazó kéréseket. Ez a szabály csak a CVE-2026-150577 ellen véd, a fejlécütközéses hibát nem lehet megbízhatóan hasonló szabállyal kiszűrni.

## Mit jelent ez a vállalkozásodnak

A proxyban lévő kéréscsempészési hibák a mögöttes rendszertől függően lehetővé tehetik a biztonsági szabályok megkerülését, a gyorsítótár megmérgezését vagy más felhasználók munkameneteinek elérését. Ha támadásról még nem is tudni, 39 hiba javítása részletes térképet ad a támadóknak. Azoknak a cégeknek, amelyek közvetlenül futtatják az ATS-t, vagy olyan CDN-t, tárhelyszolgáltatót használnak, amely erre épül, érdemes ellenőrizniük a használt verziót, újraindítási időablakot tervezniük, és megnézniük, érintik-e a konfigurációjukat a működési változások.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/apache-traffic-server-patches-39.html), [Corgea](https://corgea.com/research/apache-traffic-server-december-2026-request-smuggling-39-cves)
