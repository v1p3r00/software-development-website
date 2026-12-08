---
title: "Az Anthropic lecserélte a Gitet, mert elárasztotta az AI által írt kód"
description: "Egyetlen nap alatt 30 401 kódmódosítás történt, ezért Claude segítségével megépítették a Scion nevű utódot."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-12 10:00
---

Az Anthropic lecserélte a Gitet, a szinte minden szoftvercsapat által használt verziókezelő rendszert, egy saját rendszerre, a Scionra. Az ok az a hatalmas kódmennyiség, amelyet a cég Claude nevű AI-modellje ma már megír. A Business Insider december 6-án számolt be a történetről, az Anthropic októberi mérnöki blogbejegyzése alapján.

## Túl sok változás a Gitnek

2026 májusában az Anthropic naponta átlagosan nagyjából 2500 kódmódosítást olvasztott be. Szeptemberre már napi több mint 30 ezret, a Business Insider szerint szeptember 9-én a csúcs 30 401 volt. A fő kódtörténet közel 100 GB-ra nőtt, egy tömörített munkapéldány 25 GB fölé, a cég automatikus tesztrendszerei pedig napi nagyjából 25 millió alkalommal kértek le kódot.

A mérnökök kipróbálták a szokásos trükköket, hogy a Git bírja a terhelést, például a tároló részleges és sekély másolatait és több száz tükörszervert. Mindegyik segített egy ideig, de a tükrök végül kinőtték a lemezeiket.

## Hogyan működik a Scion

A Scion másképp működik, mint a Git. Ahelyett, hogy minden gépre a teljes tárolót másolná, a kliensek online maradnak, és csak a szükséges fájlokat töltik le, a nehéz munkát a szerverek végzik. A kérések egy helyi démonon, egy regionális gyorsítótáron és egy központi szerveren mennek át, és az Anthropic szerint mindegyik réteg gyorsítótár-találati aránya 99 százalék fölött van. A Scion mellett a csapat egy Antique nevű kódellenőrző eszközt is épített.

## Claude segítségével

Egy hétfős csapat építette meg a Sciont és az Antique-ot, és öt hónap alatt teljesen leválasztotta a kódbázist a Gitről. A kód nagy részét a Claude írta. A mérnökök határozták meg a tervezést, és ellenőrizték az egyes változtatások szándékát. Az Anthropic azt írja, hogy mérnökei ma már jobbnak tartják a Claude-ot kódírásban, mint saját magukat.

## Az eredmények

Az Anthropic szerint a Scion infrastruktúrája processzor- és memóriahasználatban nagyjából 200-szor kisebb, mint a korábbi Git-tükrös rendszer. A kód lekérése percek helyett másodpercekig tart, a tesztrendszerek pedig 25 százalékkal kevesebb processzoridőt használnak.

## Nem mindenkinek való

Az Anthropic hangsúlyozza, hogy a Scion semmiképp sem alkalmas a Git általános helyettesítésére. Egyetlen óriási kódbázishoz készült, amelyet naponta AI-ügynökök ezrei módosítanak. Az eset mégis megmutatja, hogy a nagy léptékű AI-programozás kezdi szétfeszíteni azokat az eszközöket, amelyekre a fejlesztők két évtizede építenek.

Erről írt még az [Anthropic Engineering](https://www.anthropic.com/engineering/redesigning-source-control) és a [Digital Today](https://www.digitaltoday.co.kr/en/view/135614/anthropic-replaces-git-development-system-after-5-months-as-ai-coding-surges).

Forrás: [Business Insider](https://www.businessinsider.com/anthropic-claude-ai-coding-git-scion-2026-12), 2026. december 6.
