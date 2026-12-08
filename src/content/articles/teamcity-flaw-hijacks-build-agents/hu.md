---
title: "Egy nappal a nyilvánosságra hozatal után már kihasználták a TeamCity hibáját"
description: "A CVE-2026-136858 révén a támadó build agentnek adhatja ki magát, és elfoghatja a neki kiosztott buildeket."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, DevOps]
date: 2026-12-04 16:45
---

A támadók körülbelül egy nappal azután kezdték kihasználni a JetBrains TeamCity egyik kritikus hitelesítés-megkerülési hibáját, hogy a cég nyilvánosságra hozta. A CVE-2026-136858 jelű, 9,1-es CVSS pontszámú hiba lehetővé teszi, hogy egy bejelentkezés nélküli támadó build agentnek adja ki magát, és átvegye annak buildjeit. A támadásokról Ionut Arghire írt a SecurityWeeken 2026. december 4-én.

## Mit tesz lehetővé a hiba

A TeamCity folyamatos integrációs szerver: build feladatokat ad ki a build agenteknek, amelyek lefordítják a kódot, futtatják a teszteket és elkészítik a kimeneti fájlokat. A JetBrains szerint a hiba HTTP-n vagy HTTPS-en keresztül, bejelentkezés nélkül kihasználható. Egy meglévő agent megszemélyesítésével a támadó elfoghatja annak buildjeit, olvashatja a nekik átadott titkokat, és módosíthatja a build eredményeit és a kimeneti fájlokat.

Az utolsó pont az ellátási lánc miatt a legfontosabb. Egy módosított kimeneti fájl kódfuttatáshoz vezethet a rá épülő későbbi buildekben, és akár az ügyfeleknek kiszállított szoftverben is.

## Érintett verziók és javítások

A JetBrains szerint minden TeamCity On-Premises verzió érintett. A TeamCity Cloud automatikusan frissült. A javított kiadások a 2026.1.7, a 2026.2.3 és a 2026.3. Azoknak a szervereknek, amelyeket nem lehet azonnal frissíteni, a JetBrains biztonsági javító bővítményt kínál a TeamCity 2021.2-es és újabb verzióihoz, amely nem igényel szerver-újraindítást.

A JetBrains december 2-án hozta nyilvánosságra a hibát, és akkor még nem tudott támadásokról. Közzétette a kompromittálódás jeleit, és azt tanácsolta, hogy az `/app/agents` útvonalra és alútvonalaira érkező kéréseket csak megbízható IP-címekről engedjék.

## Egy napon belül kihasználták

A watchTowr biztonsági cég nagyjából egy nappal a bejelentés után észlelte a kihasználást. Jake Knott, a watchTowr fenyegetésfelderítési vezetője a SecurityWeeknek azt mondta, hogy a hibát visszafejtették, reprodukálták, és élesben kihasználták a watchTowr Attacker Eye csapdahálózata ellen.

A támadók a build agentek azonosító számait próbálták kitalálni, mert ezekre szükségük van a kihasználáshoz. A SecurityWeek szerint ez könnyű, ha az agentek szokásos számozást használnak.

A TeamCity hibáit korábban is felhasználták komoly támadásokban. Ezért a rendszergazdáknak a gyors frissítés, vagy legalább az IP-korlátozás a fő tanács. Érdemes ellenőrizni a közzétett jeleket is, és a friss kimeneti fájlokat, valamint a buildekben használt titkokat esetleg kiszivárgottnak tekinteni.

Erről írt még a [The Hacker News](https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html).

Forrás: [SecurityWeek](https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/), 2026. december 4.
