---
title: "Fogkefefej NFC-chipjével oldottak fel egy MacBookot"
description: "A Circuit Helper PN532 olvasóval és ESP32-S3-mal olvasta és írta át egy Philips Sonicare fej chipjét."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, visszafejtés]
date: 2026-11-13 20:15
---

A Circuit Helper YouTube-csatorna megmutatta, hogyan lehet egy Philips Sonicare elektromos fogkefe fejének NFC-chipjével feloldani egy MacBookot. A trükkről Maya Posch írt a Hackadayn 2026. november 13-án.

https://www.youtube.com/watch?v=aq0aTRG8YTE

## Chip minden fogkefefejben

A Philips Sonicare fogkefefejekben kis NFC-címke van, hogy a fogkefe felismerje, melyik fej van rajta, és kövesse, mennyit használták. A Hackaday szerint a chip egy NXP NTAG213, és olyan mezőket tárol, mint a fej típusa, a teljes használati idő és a várható élettartam. A Hackaday 2023-ban már írt ugyanennek a chipnek a feltöréséről, akkor a cél a használatszámláló nullázása volt, hogy a fogkefe ne kérjen új fejet.

## Fogkeféből kulcs

A videóban a Circuit Helper egy ESP32-S3 mikrovezérlőhöz kötött PN532 NFC-olvasóval olvassa és írja a chipet. A videó azt is megmutatja, hogyan lehet a chipet és az antennáját kiszedni a fejből, ami a Hackaday szerint könnyű. Az eredmény egy apró, ingyenes NFC-címke, amelyet aztán kulcsként használnak egy Apple MacBook feloldására. A cikk nem részletezi, hogyan kapcsolódik az olvasó a Machez, és milyen feloldó szoftvert használnak.

A Hackaday szerint maga az NTAG213 feloldása már évekkel ezelőtt megoldódott, a nehéz rész az volt, hogy mit kezdjenek vele.

## Néhány szó a biztonságról

Egy egyszerű NFC-címke kényelmes, de nem erős védelem. Az NTAG213-hoz hasonló alapcímkék olcsó hardverrel olvashatók és másolhatók, így aki hozzájut a címkéhez vagy rövid időre leolvassa, lemásolhatja. Egyetlen tényezőként gyengébb lenne egy jó jelszónál. Bemutatónak vagy alacsony kockázatú gépekhez ügyes trükk, de érzékeny számítógépekhez rendes hitelesítés kell.

## Olvasói ötletek

A hozzászólásokban olvasók azt javasolták, hogy Linuxon PAM-mal lehet ugyanezt megcsinálni, más NFC-s billentyűzet-emuláló eszközöket említettek, és egy Home Assistant fórumszálra hivatkoztak a Sonicare-címkékről.

Erről írt még a [Hackaday 2023-as fogkefés cikke](https://hackaday.com/2023/05/27/hacking-a-smart-electric-toothbrush-to-reset-its-usage-counter/).

Forrás: [Hackaday](https://hackaday.com/2026/11/13/using-a-toothbrushs-nfc-chip-to-unlock-a-computer/), 2026. november 13.
