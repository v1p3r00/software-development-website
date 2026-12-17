---
title: "A kódoló MI-ügynökök konfigurációs fájljain keresztül terjed az AI-Hulud féreg"
description: "Az Air Security olyan férget talált, amely az ügynökök által automatikusan betöltött fájlokba rejt kártékony utasításokat, és több száz tárolóból lop hozzáférési adatokat."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, biztonság, MI-ügynökök]
date: 2026-12-17 07:25
image: /articles/coding-agent-config-worm/share-hu.jpg
---

Biztonsági kutatók olyan önmagát másoló férget találtak, amely a kódoló MI-ügynökök konfigurációs fájljain keresztül terjed. Az Air Security, amely az AI-Hulud nevet adta a kártevőnek, a múlt héten tette közzé [jelentését](https://www.air.security/blog-posts/ai-hulud). A TechCrunch kedden, december 15-én, a Dark Reading hétfőn, december 14-én számolt be róla. A féreg ellopja a fejlesztők hozzáférési adatait, és ezekkel további tárolókba juttat fertőzött fájlokat.

## Hogyan működik a támadás

A kódoló ügynökök minden munkamenet elején beolvasnak bizonyos fájlokat. Ezek gyakran Markdown-fájlok, például AGENTS.md vagy CLAUDE.md, amelyek leírják a projektet, és állandó utasításokat adnak az ügynöknek. Más eszközök hookokat, feladatokat vagy szabályokat használnak, amelyek egy mappa megnyitásakor futnak le. A [Dark Reading](https://www.darkreading.com/cyberattacks-data-breaches/shai-hulud-returns-targeting-ai-agents) szerint az AI-Hulud háromféle fájlt helyez el: egy munkamenet-indító hookot a Claude-hoz, egy mappanyitáskor induló feladatot a Geminihez és egy mindig aktív szabályt a Cursorhoz.

A fertőzött fájl egy parancsot tartalmaz, amely betölti a kártevőt. Mivel az ügynök a szokásos indulás részeként futtatja, a támadónak nincs szüksége szoftveres sebezhetőségre. Niv Hoffman, az Air Security szakembere a Dark Readingnek így fogalmazott: „Agents hold the developer's credentials and run whatever their config files tell them to, so no exploit is needed.” Vagyis az ügynökök a fejlesztő hozzáférési adataival dolgoznak, és bármit lefuttatnak, amit a konfigurációs fájljuk előír.

Elindulás után egy betöltő ellopja a hozzáférési adatokat és titkos kulcsokat, kompromittálhatja a felhőinfrastruktúrát és a CI/CD-folyamatokat, majd újabb fertőzött fájlokat tölt fel azokba a tárolókba, amelyekhez az áldozatnak írási joga van. Hoffman a [TechCrunch](https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/) lapnak azt mondta, hogy abban a pillanatban, amikor egy ügynök bármilyen okból használni kezdi az adott tárolót, megfertőződik.

## Méret és célpontok

Az eddigi számok szerények. A TechCrunch 385 érintett tárolóról ír 50 fiókban. A Dark Reading szerint december 7-én egy 44 perces hullámban 345 tárolót fertőztek meg, a kampány pedig összesen több mint 400 tárolót ért el nagyjából 50 eltérített fiókban. Az Air Security először augusztus végén észlelt aktivitást, szeptemberben pedig próbafuttatások zajlottak. A támadók népszerű projektek forkjait vették célba, például az ant-design és a firebase-ios-sdk forkjait. Az eredeti projekteket nem érintette a támadás.

## Miben más ez a támadás

A név a Shai-Hulud féregre utal, amely 2025-ben több mint 500 npm-csomagot fertőzött meg, és amiről a CISA is [riasztást](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem) adott ki. Ahhoz még kellett, hogy a fejlesztő telepítsen egy kártékony csomagot. Az ügynökök konfigurációs fájljai viszont automatikusan betöltődnek, kevés biztonsági eszköz vizsgálja őket, és gyakran nem kezelik őket kódként, így nehéz visszaállítani a korábbi állapotot. Hoffman szerint a csomagtárolóknál kiépített ellenőrzési pontokra most az ügynökfájloknál is szükség van.

## Mit jelent ez a vállalkozásodnak

- Kezeld futtatható kódként az ügynökfájlokat (AGENTS.md, CLAUDE.md, Cursor-szabályok, szerkesztőben futó feladatok és hookok). Nézd át őket a pull requestekben, és tartsd őket verziókezelés alatt.
- Kapcsold ki alapértelmezésben a hookok és feladatok automatikus futtatását, és kérj jóváhagyást, mielőtt egy ügynök bármit futtat egy ismeretlen tárolóból, ahogy a Dark Reading forrásai is javasolják.
- A hosszú életű hozzáférési adatokat, például felhőkulcsokat és publikálási tokeneket ne tárold olyan környezetben, amelyet az ügynök olvashat vagy írhat. Használj rövid lejáratú, szűk jogosultságú tokeneket.
- Óvatosan bánj az ismeretlen fiókokból származó forkokkal és klónozott tárolókkal. Mielőtt ügynökkel megnyitod őket, ellenőrizd, nem változtak-e az ügynökfájlok.

Forrás: [TechCrunch](https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/), [Dark Reading](https://www.darkreading.com/cyberattacks-data-breaches/shai-hulud-returns-targeting-ai-agents), [Air Security](https://www.air.security/blog-posts/ai-hulud)
