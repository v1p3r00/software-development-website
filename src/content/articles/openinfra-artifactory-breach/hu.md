---
title: "Feltörték az OpenInfra Europe Artifactory szerverét"
description: "Az augusztus 28. és szeptember 15. között letöltött csomagok fertőzöttek lehetnek."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, nyílt forráskód, kártevők]
date: 2026-09-30 14:15
---

Az OpenInfra Europe közölte, hogy támadók törtek be az artifactory.nordix.org címen futó, saját üzemeltetésű JFrog Artifactory szerverébe. Aki 2026. augusztus 28. és szeptember 15. között onnan töltött le vagy telepített csomagot, kezelje azt potenciálisan kompromittáltként. A Help Net Security szeptember 30-án számolt be a közleményről.

## Mi történt

Az OpenInfra Europe az OpenInfra Foundation regionális központja. Az alapítvány a Linux Foundation része, és leginkább az OpenStackről ismert. Az Artifactory példány a szoftver sebezhető verzióját futtatta. A támadók a CVE-2026-82329 hibát használták, egy hitelesítés-megkerülést, amellyel hitelesítés nélküli támadó rendszergazdai jogot szerezhet. Ilyen hozzáféréssel módosíthatók a telepítések, a csomagok, a hitelesítő adatok és az integrációk.

Az OpenInfra szerint a behatolás augusztus 31-én történt, és szeptember 15-én fedezték fel, miután egy jogosult felhasználót kizárt a rendszer. A szervert elszigetelték és vizsgálat indult. A beszámoló idején a teljes kör és a hatás még nem volt ismert, a közlemény konkrét csomagokat vagy projekteket nem nevezett meg.

## Ismert, kihasznált hiba

A CVE-2026-82329 2026. augusztus 28-án vált nyilvánossá. A Fastly és a Wiz biztonsági cégek augusztus 31-től láttak éles kihasználást, a CISA pedig szeptember 2-án felvette a hibát a ténylegesen kihasznált sebezhetőségek listájára. A [Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-jfrog-artifactory-exploitation-20260918-cs/) leírta, hogyan fűzték össze a támadók más Artifactory hibákkal a szerverek átvételéhez. A JFrog figyelmeztetést és javított verziókat adott ki.

Az OpenInfra esete megmutatja, milyen gyorsan használják ki az ilyen hibákat. A szervert három nappal a hiba nyilvánossá válása után törték fel, így kevés idő maradt a frissítésre.

## Mit tegyenek a felhasználók

Az OpenInfra közleménye szerint az érintett csomagok felhasználói azonnal hagyják abba a használatukat, vegyék ki őket a pipeline-jaikból, és kezeljék őket potenciálisan kompromittáltként. Azok a csapatok, amelyek az érintett időszakban az artifactory.nordix.org címről vettek át buildeket, építsék újra őket ellenőrzött forrásból, cseréljék le a szerveren átment hitelesítő adatokat, és nézzék át a pipeline-okat váratlan változásokért.

## Miért fontos

A csomagtárolók a szoftverellátási lánc középpontjában állnak. Egy ott meghamisított csomag minden olyan rendszerre eljuthat, amely telepíti. A nyílt forráskódú alapítványok gyakran kis csapattal üzemeltetik az ilyen infrastruktúrát, ezért nehezebb gyorsan frissíteni a nyilvános szolgáltatásokat, de ugyanolyan fontos.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/09/30/openinfra-jfrog-artifactory-instance-compromised/), 2026. szeptember 30.
