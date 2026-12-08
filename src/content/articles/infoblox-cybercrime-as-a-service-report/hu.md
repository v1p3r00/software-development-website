---
title: "Infoblox: szinte minden támadási képesség bérelhető"
description: "A cég 2026-os jelentése szerint ez csökkenti a támadásokhoz szükséges tudást."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, kártevők]
date: 2026-07-31 16:15
---

A bűnözők ma már szinte minden eszközt megvehetnek vagy bérelhetnek, amire egy kibertámadáshoz szükségük van. Ezt állítja az Infoblox 2026-os fenyegetettségi jelentése (2026 Threat Landscape Report), amelyről a Help Net Security 2026. július 31-én írt. A DNS- és hálózatbiztonsági termékeket árusító Infoblox szerint így kevés szaktudással is nagy léptékben lehet támadni.

Dr. Renee Burton, az Infoblox Threat Intel vezetője szerint a kiberbűnözés egyre hatékonyabb, automatizáltabb és nehezebben megállítható. Burton szerint a mesterséges intelligencia hajtja a kiberbűnözést, és elmosódott a határ a pénzért dolgozó csoportok és az állami szereplők között.

## Piac mindenre

A jelentés előfizetésszerűen működő szolgáltatások ellátási láncát írja le. Ide sorolja az úgynevezett pig-butchering, vagyis hosszan felépített befektetési csalásokat és az őket kiszolgáló piactereket, az androidos banki trójaiakat és az illegális szerencsejátékok infrastruktúráját. A golyóálló tárhelyszolgáltatók figyelmen kívül hagyják a visszaélési bejelentéseket, és online tartják a bűnözői oldalakat. A lakossági proxyszolgáltatások, amelyek gyakran mobilalkalmazásokba és fejlesztőkészletekbe rejtve működnek, hétköznapi otthoni kapcsolatokon vezetik át a támadók forgalmát.

Az Infoblox a DCloud felhőplatformra épülő csalásokat is vizsgálta: hamis kriptotőzsdéket, adathalász oldalakat, tárcaürítőket, szerencsejáték-portálokat és csaló befektetési oldalakat. A jelentés megnevezi a TeamPCP csoportot is, amely 2026-ban feltörte a Trivy és a KICS biztonsági eszközöket, a LiteLLM könyvtárat és a Telnyx Python SDK-t.

## Mibe kerül az áldozatoknak

Néhány szám megmutatja, hogyan adódnak össze az apró trükkök. Egy androidos banki trójai láncban a bűnözők egyszer használatos jelszavakat, eszközazonosítókat, névjegyeket és arcbiometriai adatokat gyűjtöttek, hogy teljes digitális identitásokat lopjanak el. Egy hamis CAPTCHA-csalásnál egyetlen kattintás körülbelül 60 drága nemzetközi SMS-t indított, ami nagyjából 30 dollárjába került az áldozatnak. Egyes áldozatok naponta több mint 140 böngészős értesítést kaptak. Sok adathalász oldal kevesebb mint 24 órán át volt elérhető, ezért nehéz időben letiltani őket.

## Elfelejtett DNS-rekordok

A jelentés nagy része a DNS-ről szól. Ha egy cég leállít egy felhőszolgáltatást, a rá mutató CNAME-rekord gyakran megmarad. A támadók ilyenkor lefoglalhatják az elhagyott erőforrást, például egy Azure Web Appot vagy egy GitHub Pages oldalt, és átvehetnek egy megbízhatónak tartott aldomaint adathalász oldalak vagy kártevők terjesztésére. Az Infoblox külső támadási felületet kezelő szolgáltatásának korai hozzáférési programjában a talált lógó CNAME-rekordok harmada könnyen vagy triviálisan átvehető volt.

A jelentés leírja azokat az álcázó és forgalomelosztó rendszereket is, amelyek megbízható hirdetési domainek és átirányítási láncok mögé rejtik a kártékony oldalakat. Az adathalász oldalak egyre inkább egy márka megjelenését és elrendezését másolják, ahelyett hogy a cég nevét tartalmazó domainekre építenének.

## Mit jelent ez

A jelentés nem tartalmaz ajánlásokat. Az eredményekből néhány alapvető lépés következik: a DNS-rekordokat frissíteni kell, amikor a felhőerőforrások változnak, tudni kell, kié az egyes domainek és aldomainek, és meg kell tanítani a munkatársakat a hamis CAPTCHA-oldalak és az értesítéses csalások felismerésére. Mivel az Infoblox DNS-biztonsági termékeket árul, érdekelt ebben a megközelítésben, de az elfelejtett DNS-rekordok széles körben ismert problémát jelentenek.

Erről írt még az [IT Brief Australia](https://itbrief.com.au/story/infoblox-warns-cybercrime-is-becoming-industrialised).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/07/31/infoblox-domain-abuse-campaigns-report/), 2026. július 31.
