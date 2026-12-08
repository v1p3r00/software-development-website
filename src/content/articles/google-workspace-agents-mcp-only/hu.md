---
title: "A Google Workspace februártól csak MCP-n vagy CLI-n engedi be az AI-ágenseket"
description: "2027. február 1-jétől az ágensek csak MCP-szervereken vagy a CLI-n keresztül érhetik el a Workspace-adatokat, a REST API-n nem."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-24 04:00
---

A Google megváltoztatja, hogyan férhetnek hozzá külső programok és MI-ügynökök a Google Workspace adataihoz. A Workspace MCP-szerverek és a Workspace parancssori eszköz mostantól általánosan elérhetők, és a Google szerint az MI-ügynököknek ezeken keresztül kell dolgozniuk ahelyett, hogy közvetlenül hívnák a Workspace REST API-jait. A szabály technikai betartatása 2027. február 1-jén kezdődik.

Ezzel egy időben a Workspace API-k két használati szintet kapnak, elsőként a Gmail, a Drive és a Naptár. A Standard szint ingyenes, és nyilvános korlátokkal működik. A Google szerint az aktív fejlesztők több mint 99 százaléka ezen van. A Scaled szint azoknak a projekteknek szól, amelyeknek magasabb korlát kell. 2027. április 1-jétől csak a napi ingyenes kereten felüli használatért kell fizetni. Azok a projektek, amelyeknek most magasabb a korlátjuk, és addig nem tesznek semmit, külön díj nélkül visszakerülnek a Standard korlátokra.

A belsőnek jelölt projektek, vagyis amelyeket csak egy Workspace-szervezeten belül használnak, megtartják a magasabb korlátokat az előfizetés részeként. Az új Workspace AI Tools kiegészítés megtiltja bizonyos API-adatok hosszú távú tárolását, és azt is, hogy MI-ügynökökkel tömegesen gyűjtsenek adatot a Workspace API-kból.

Az adminisztrátorok az Admin konzolban, a Biztonság, API-vezérlők menüpont alatt kezelhetik az ügynökök hozzáférését. Itt előírhatják, hogy bizonyos műveleteket ember hagyjon jóvá, és megnézhetik az ügynökök tevékenységének naplóját. A változás két héten belül minden domainhez eljut.

Forrás: [Google](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html), 2026. november 24.
