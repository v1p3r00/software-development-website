---
title: "A GL.iNet elismerte, hogy reverse shellt nyitott az ügyfelek routerein"
description: "A cég egy novemberi incidens kezelése közben tette ezt, olyan IP-címről, amelyet kutatók gyanúsnak jelöltek."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, hálózat]
date: 2026-12-05 17:15
---

A GL.iNet elismerte, hogy a GoodCloud szolgáltatását ért múlt havi betörés után az ügyfelek routerein talált reverse shellek egy részét maga a cég nyitotta meg, saját vizsgálata és helyreállítási munkája részeként. A routergyártó 2026. december 4-én közzétett idővonalában tette meg a nyilatkozatot, a BleepingComputer december 5-én írt róla.

## Mit mond most a GL.iNet

Az idővonal szerint az ügyfelek routereiről a 170.39.226[.]219 címre november 20-án 19:13 és november 21-én 12:57 (UTC) között nyitott kapcsolatok, köztük a reverse shellek, a GL.iNet vizsgálatának és helyreállításának részei voltak. A cég elnézést kért a zavarért, és elismerte, hogy ezt korábban kellett volna közölnie. Az 5088-as portot eszközök javítására használták, és a GL.iNet szerint ezek a kapcsolatok biztonsági riasztásokat válthattak ki.

A nyilatkozat nem mondja meg, hogyan nyitották meg a shelleket, milyen parancsokat futtattak, hány eszközt értek el, és hogy a tulajdonosok hozzájárultak-e.

## Hogyan zajlott a betörés

A GL.iNet szerint a támadók a GoodCloud üzenetküldő szolgáltatásának jogosultsági hibáját használták ki, és ezen keresztül kártevőt juttattak egyes routerekre és KVM-eszközökre. Az első gyanús naplóbejegyzések november 19-ről valók, a felhős hibát november 20-án zárták be. A javított firmware november 22. és 24. között jelent meg, további tíz routermodellre december 1-jén. A cég szerint értesítette az amerikai hatóságokat, és kapcsolatban áll a CISA-val.

A tulajdonosok napokig támadásként kezelték ezeket a kapcsolatokat. A The Hacker News novemberben arról írt, hogy a RemoteToHome Consulting, a GL.iNet független üzleti partnere, egy GL-AXT1800 routeren root jogú reverse shellt igazolt ugyanerre a címre.

## Nyitott kérdések

A RemoteToHome szerint a GL.iNet shelljei ugyanazt a hibát használták, mint a támadók: a parancsok egy GoodCloud-üzenetben érkeztek, és rootként futottak. Ezt a GL.iNet nem erősítette meg. Laborteszten a cég azt találta, hogy a shell titkosítatlanul adott root hozzáférést annak, aki a túloldalon válaszolt, bár nem látta jelét, hogy bárki eltérítette volna. Szerinte a megerősítés nem terjed ki négy november 19-i parancsra, egy második szerverre és a megadott időablak után is aktív shellekre.

A társalapító és operatív igazgató, Alfie Zhao november 27-i fórumbejegyzésében elismerte, hogy a legutóbbi incidenst nem kezelték olyan jól, ahogy kellett volna. Külső igazságügyi vizsgálatot és biztonsági auditot ígért. A tulajdonosoknak érdemes telepíteni a javított firmware-t, és a tárolt jelszavakat és kulcsokat kiszivárgottnak tekinteni.

Erről írt még [Pasquale Pillitteri](https://pasqualepillitteri.it/en/news/39724/glinet-confirms-reverse-shells-customer-routers) és a [The Hacker News](https://thehackernews.com/2026/11/hackers-exploited-glinet-cloud-flaw-to.html).

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/glinet-admits-using-reverse-shells-on-routers-during-breach-response/), 2026. december 5.
