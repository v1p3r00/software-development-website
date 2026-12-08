---
title: "A brit AI Security Institute tesztelte a Claude Mythos Preview támadóképességeit"
description: "Jobb a korábbi modelleknél, de egyedül nem tör be megbízhatóan védett hálózatokba."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, AI, kutatás]
date: 2026-04-14 18:15
---

Az Egyesült Királyság MI-biztonsági intézete (AISI) tesztelte az Anthropic Claude Mythos Preview modelljét, és azt találta, hogy kibertámadási képességei meghaladják minden korábban elérhető modellét. Az intézet egyértelmű korlátokat is talált: a modell egyelőre nem képes megbízhatóan, önállóan megtámadni a jól védett hálózatokat. A Help Net Security 2026. április 14-én számolt be az eredményekről.

## Mit tesztelt az AISI

Az intézet capture-the-flag (CTF) feladatokon és többlépéses támadási forgatókönyveken futtatta a modellt. Az AISI szerint a Mythos Preview a szakértői szintű CTF-feladatok 73 százalékát oldja meg. Az AISI szerint 2025 áprilisa előtt egyetlen modell sem tudott ilyen feladatot teljesíteni.

A legnehezebb teszt a „The Last Ones” (TLO) volt, egy vállalati hálózat elleni szimulált, 32 lépéses támadás a kezdeti felderítéstől a teljes átvételig. Az AISI becslése szerint egy emberi szakértőnek körülbelül 20 órára lenne szüksége hozzá. A Mythos Preview volt az első modell, amely az elejétől a végéig teljesítette, tíz kísérletből háromszor.

## A korlátok

Az AISI rámutatott, hogy a tesztkörnyezet könnyebb volt a legtöbb valódi hálózatnál. Nem voltak aktív védők, védelmi eszközök, és a riasztások kiváltásának sem volt következménye. Az intézet szerint ezért nem lehet biztosan megmondani, hogy a Mythos Preview képes lenne-e jól védett rendszerek megtámadására.

A tesztek azt viszont megmutatják, hogy a modell önállóan meg tud támadni egy kis, gyengén védett rendszert, ha a támadó már megszerezte a kezdeti hozzáférést. Az AISI a szervezeteknek az alapokat tanácsolja: biztonsági frissítések telepítése, hozzáférés-szabályozás, biztonságos konfiguráció és naplózás.

## Az Anthropic korlátozott kiadása

Az Anthropic 2026 áprilisának elején mutatta be a Claude Mythos Preview-t. A cég szerint a modell nagyon jól talál elkerült hibákat és sebezhetőségeket operációs rendszerekben, szoftverekben, webalkalmazásokban és kriptográfiai könyvtárakban. Mivel bűnözők nulladik napi sebezhetőségek felkutatására és exploitok készítésére használhatnák, az Anthropic nem adja ki nyilvánosan.

Ehelyett elindította a Project Glasswinget, egy válogatott programot, amely korai hozzáférést ad nagy technológiai, kiberbiztonsági és pénzügyi cégeknek, a Linux Foundationnek és 40 olyan szervezetnek, amely kritikus szoftverinfrastruktúrát épít vagy tart karban. A cél, hogy a védekezők a támadók előtt találják meg és javítsák a hibákat.

Az Anthropic arra is figyelmeztetett, hogy a javítások telepítésének gyorsulnia kell. A cég szerint a szoftverek felhasználóinak és rendszergazdáinak le kell rövidíteniük a biztonsági frissítések telepítéséig eltelő időt.

## Miért fontos

Az AISI eredményei független mérést adnak egy csúcsmodell támadó kiberképességeiről. Erős teljesítményt mutatnak strukturált feladatokban, és azt is, mennyit számítanak a tesztkörülmények: aktív védőkkel rendelkező hálózatok nem voltak a vizsgálat részei.

Erről írt még: [Anthropic red team blog](https://red.anthropic.com/2026/mythos-preview/)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/04/14/claude-mythos-test-attack-capabilities-limits/), 2026. április 14.
