---
title: "A Google bemutatta a Gemini Heliumot, amely azonos áron váltja az öthetes Hydrogen modellt"
description: "A Gemini Helium nagy volumenű feladatokra és alügynökökre készült, millió tokenenként 1,50/7,50 dollárba kerül, és 40 százalékkal kevesebb kimeneti tokent használ."
cover: "/images/library/lib-co-google-hq/cover.webp"
coverAlt: "A Google központja a kaliforniai Mountain View-ban"
coverCredit: "Fotó: Asoundd / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Googleplex_HQ_(cropped).jpg"
tags: [it-hírek, mi, gemini]
date: 2026-12-19 07:42
image: /articles/gemini-helium-replaces-hydrogen/share-hu.jpg
---

A Google 2026. december 18-án bejelentette a Gemini Heliumot, egy gyorsabb és hatékonyabb modellt, amelyet a cég szerint „nagy volumenű munkaterhelésekre, párhuzamos alügynökökre és összetett hétköznapi feladatokra" szántak. A modell a Gemini 4 Hydrogent váltja, amelyet a Google csak november 12-én adott ki. Az új modellel a Google a verziószámot is elhagyja a névből egy egyszerűbb elnevezési rend részeként, írja a 9to5Google.

## Azonos ár, több munka tokenenként

A Helium ára millió bemeneti tokenenként 1,50 dollár, millió kimeneti tokenenként 7,50 dollár, ugyanannyi, mint a Hydrogen listaára. A kontextusablak 1 millió token. A Google fő állítása a hatékonyság: a Helium alapértelmezett gondolkodási szinten eléri a Hydrogen legmagasabb intelligencia-pontszámát, miközben több mint 40 százalékkal kevesebb kimeneti tokent használ. Mivel a számla drágább része a kimeneti token, ez változatlan listaár mellett is csökkentheti egy feladat valós költségét.

A Google egy új, „minimal" gondolkodási szintet is bevezet a leggyorsabb válaszokhoz. Ez a meglévő low, medium, high és xhigh beállítások mellé érkezik, az alapértelmezett továbbra is a high.

## Mérési eredmények

A bejelentéssel közölt, többnyire a Google saját vagy partnerei által végzett mérések szerint a Helium minden területen megelőzi a Hydrogent:

- Artificial Analysis Intelligence Index v5.1: 55 pont, szemben a Hydrogen xhigh szinten elért 50 pontjával
- Arena Code WebDev: 1755 az 1699-cel szemben
- HLE-Diamond: 64,7 százalék az 58,8 százalékkal szemben
- Agents' Last Exam: 74,3 százalék a 67,3 százalékkal szemben
- GraphWalks, egy 256 ezer és 1 millió token közötti hosszú kontextusú teszt: 86,8 százalék az 58,5 százalékkal szemben
- Zapier AutomationBench v1.5: 52 százalék a 44 százalékkal szemben

A legnagyobb ugrás a hosszú kontextusú következtetésben látszik, ami a nagy kódbázisokon vagy dokumentumhalmazokon dolgozó ügynököknél számít.

## Hol érhető el

A Gemini alkalmazásban a Helium világszerte érkezik a Google AI Pro és AI Ultra előfizetőkhöz, az ingyenes felhasználók az automatikus modellválasztáson keresztül kapják meg. Az előfizetők a keresés AI Mode funkciójában és a Google Workspace alkalmazásokban is használhatják. A fejlesztők a Gemini API-n, a Google AI Studióban az ingyenes és a fizetős szinten, valamint a Google Antigravity fejlesztői környezetben érik el. A feldolgozott anyagok nem tartalmaznak dátumot a Hydrogen kivezetésére.

## Gyors kiadási ütem

A Hydrogent a Google a Gemini 3.8 Flash utódjaként mutatta be. A novemberi indulásakor a VentureBeat azt írta, hogy a Google olyan fejlesztőknek szánta, akik kódot író, dokumentumokat feldolgozó vagy többlépéses feladatokon MI-ügynököket futtató szoftvert építenek. Az ára a Flash bevezető árának duplája volt. Hogy nagyjából öt hét után már utódja van, jól mutatja, milyen gyorsan ad ki a Google modelleket a középárkategóriában, ahol az OpenAI-jal és az Anthropickal versenyez az ügynöki munkaterhelésekért.

## Mit jelent ez a vállalkozásodnak

A Hydrogent már használó csapatoknak a váltás költség szempontjából kis kockázatúnak tűnik, hiszen a tokenár nem változik, a modell pedig válaszonként kevesebb tokent használ. A mérési eredményeken látszó javulást, különösen a hosszú kontextusú és automatizálási feladatoknál, érdemes saját, valós munkaterheléseken kipróbálni éles használat előtt, mert a számok többsége a Google-tól és partnereitől származik. A kiadások közti rövid idő arra is figyelmeztet, hogy a modellneveket a kódban konfigurálhatóan érdemes kezelni, és minden modellváltásnál regressziós teszteket kell futtatni, mert az egyik modellre hangolt promptok nem mindig viselkednek ugyanúgy az utódján.

Forrás: [9to5Google](https://9to5google.com/2026/12/18/gemini-helium/), [VentureBeat](https://venturebeat.com/technology/google-launches-gemini-4-hydrogen-a-faster-smarter-pricier-flash-successor)
