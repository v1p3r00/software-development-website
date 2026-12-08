---
title: "Mesterséges intelligenciát állít be az Amazon a behatolásteszteléshez"
description: "Az AWS szerint a Security Agent hetekről egy-két napra rövidíti a teszteket."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, AI, felhő]
date: 2026-03-31 22:15
---

Az Amazon Web Services általánosan elérhetővé tette az AWS Security Agent igény szerinti behatolásteszt-funkcióját. A szolgáltatás MI-ügynökökkel keres gyenge pontokat az alkalmazásokban, megpróbálja kihasználni őket, és jelentést készít az eredményekről. Az AWS 2026. március 31-én jelentette be az általános elérhetőséget, az AWS DevOps Agent általános kiadásával együtt. Mindkettőt az AWS re:Invent 2025-ön mutatták be előzetesként.

## Napok alatt hetek helyett

A hagyományos behatolásteszteket emberi szakértők végzik évente néhányszor, mert drágák és lassúak. A tesztek között az új kód új réseket nyithat. Az AWS ezt a hiányt akarja megszüntetni olyan tesztekkel, amelyek bármikor futtathatók. Swami Sivasubramanian, az AWS MI-ért felelős alelnöke szerint az AWS Security Agent 2-6 hétről 1-2 napra rövidíti a behatolástesztek idejét.

## Hogyan működik

Szakosított MI-ügynökök fedezik fel, ellenőrzik és jelentik a sebezhetőségeket az egyes alkalmazásokra szabott, többlépéses támadási forgatókönyvekkel. Az ügynök célzott adatcsomagokkal és támadási láncokkal vizsgálja, hogy egy gyengeség valóban kihasználható-e. A forráskódot, az architektúraábrákat és a dokumentációt is elolvassa, hogy megértse, hogyan állhat össze több kisebb probléma egy komolyabb támadási úttá, amit a klasszikus szkennerek gyakran nem vesznek észre.

Az eredmények CVSS kockázati pontszámmal, az adott alkalmazásra jellemző súlyossági besorolással, a probléma reprodukálásának lépéseivel és javítási javaslatokkal érkeznek. A szolgáltatás nem korlátozódik az AWS-re: Azure-on, Google Cloudon, más szolgáltatóknál és helyi rendszereken futó alkalmazásokat is tesztelhet.

## Elérhetőség és ár

Az AWS Security Agent hat régióban érhető el: USA keleti part (Észak-Virginia), USA nyugati part (Oregon), Európa (Írország), Európa (Frankfurt), Ázsia-csendes-óceáni térség (Sydney) és (Tokió). Az új ügyfelek két hónapos ingyenes próbaidőszakot kapnak. Az AWS szerint az autonóm tesztelés a kézi tesztek költségének töredékéért fut, a részletekért pedig az árazási oldalára utal.

## DevOps Agent

Az ugyanazon a napon kiadott másik ügynök az üzemeltetésre összpontosít. Az AWS DevOps Agent a telemetria, a kód és a telepítési adatok összekapcsolásával vizsgálja ki az incidenseket. Megfigyelési eszközökhöz, runbookokhoz, kódtárolókhoz és CI/CD folyamatokhoz kapcsolódik, elhárítási terveket javasol, és térképet készít arról, hogyan függenek egymástól az alkalmazás komponensei. Ez is működik az AWS-en, más felhőkben és helyi rendszereken.

## Miért fontos

A biztonsági csapatoknak ritkán van elég emberük ahhoz, hogy minden kiadást teszteljenek. A valódi támadási utakat megtaláló és megerősítő automatikus tesztelés segíthet lépést tartani.
Erről írt még: [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/03/aws-security-agent-ondemand-penetration)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/aws-security-agent-penetration-testing/), 2026. március 31.
