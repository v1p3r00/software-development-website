---
title: "Az FBI leleplezte a CITA Lab álcéget, amellyel észak-koreai hackerek állásinterjúra csalták a mérnököket"
description: "A TraderTraitor csoport kártevőt rejtő próbafeladatot küldött DevOps-mérnököknek. A Bloomberg a 6,3 milliárd dolláros Binance-lopással köti össze az álcéget."
cover: "/images/library/lib-crypto-2/cover.webp"
coverAlt: "Bitcoin érmét tesznek egy pénztárcába"
coverCredit: "Fotó: CryptoWallet.com Images / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Bitcoin_Medallion_in_Wallet.jpg"
tags: [it-hírek, security, crypto, north-korea]
date: 2026-12-22 07:27
image: /articles/fbi-cita-lab-binance-heist/share-hu.jpg
---

Észak-koreai hackerek egy kitalált cég, a CITA Lab nevében vettek rá kriptocégeknél dolgozó mérnököket kártevő telepítésére, erre figyelmeztet az FBI. A riasztásról december 21-én a The Hacker News írt. A Bloomberg szerint ugyanez az álcég csalt színlelt állásinterjúra egy Binance-nél dolgozó szoftvermérnököt, és ez készítette elő a tőzsde 2026. októberi, 6,3 milliárd dolláros meglopását. Észak-Korea tagadja, hogy köze lenne az ügyhöz.

## Hogyan működött az álcég

„A TraderTraitor tagjai egy fiktív céget, a »CITA Labet« működtették, hogy hamis állásinterjúkra csalják a célpontokat”, közölte az FBI. A TraderTraitor Észak-Koreához kötött hackercsoport, amelyet Jade Sleet, Slow Pisces és UNC4899 néven is ismernek. Kripto- és blokklánccégek DevOps-munkatársait célozta, vagyis azokat, akik a szervereket és a szoftverkiadásokat kezelik.

A CITA Lab a hírek szerint 2026. július vége óta működött. A Mediumon azt állította magáról, hogy áprilisban alapították Szingapúrban, októberben pedig útmutatót tett közzé a Web3-projektek biztonsági teszteléséhez. Hirdetései a LinkedInen, az X-en, a Facebookon és több állásportálon jelentek meg, az áltoborzók a LinkedInen és a MaiMain írtak a jelölteknek. A cég néhány héttel a Binance elleni támadás előtt még a szingapúri TOKEN2049 konferencián is megjelent.

## A csapda a próbafeladatban volt

A jelölteknek a CITA Lab saját Git-szerveréről kellett letölteniük egy kódtárolót, szakmai teszthez vagy kódellenőrzéshez. A tárolóból kártevő került a gépre, amely belépési adatokat gyűjtött, magasabb jogosultságot szerzett, és utat nyitott a kriptovaluta ellopásához.

Az FBI riasztásában a citalab[.]com és a citalab[.]net domain, valamint ezek git aldomainje szerepel. Az infrastruktúra októberre már nem volt elérhető. A kriptotámadásokat követő Security Alliance szerint a TraderTraitor gondosan válogat, és főleg backend-, felhő- és DevOps-mérnököket keres, különösen a HashiCorp Terraform használóit. A szervezet idén két másik álcéget is látott, a bitfit[.]io és az oddium[.]io címen.

## Egy másik trükk magában a Gitben rejtőzik

A cikk egy külön kampányt is bemutat, amelyet Contagious Interview néven követnek. Ennél a hamis házi feladathoz előre elkészített .git mappa tartozik, amelyben egy „clean filter” nevű beállítás szkriptet indít, amikor a Git beolvassa a fájlokat. A Security Alliance szerint ehhez egy ártalmatlannak tűnő parancs, például a git status is elég.

A szkript ezután telepíti az OtterCandyt, amely adatokat lop, és távoli hozzáférést ad a támadónak. Az NTT Security szerint a Git-szűrőkkel 2026 szeptembere óta élnek vissza. A kampányhoz fűződő kapcsolatot közepes bizonyossággal állapították meg.

## Mit jelent ez a vállalkozásodnak

A módszerhez nem kell kriptovaluta. Bárki kaphat meggyőző állásajánlatot, aki szerverekhez, felhőfiókokhoz vagy ügyféladatokhoz fér hozzá, a próbafeladatot pedig könnyen a céges laptopon nyitja meg. Mondd el világosan a fejlesztőidnek, hogy toborzótól kapott kód soha nem futhat céges gépen. Biztonságosabb hely erre egy külön virtuális gép, amelyen nincsenek mentett jelszavak.

Azt is korlátozd, hogy egyetlen laptopról mi érhető el. Használj rövid ideig érvényes felhős hozzáférést, az érzékeny módosításokhoz kérd egy második ember jóváhagyását, és tedd lehetővé, hogy a kollégáid következmények nélkül jelezhessék a gyanús interjút, akkor is, ha éppen állást kerestek.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/fbi-exposes-north-korea-linked-fake.html)
