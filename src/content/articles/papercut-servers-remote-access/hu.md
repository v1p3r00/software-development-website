---
title: "Távelérési eszközöket telepítenek a támadók feltört PaperCut szerverekre"
description: "A PaperCut arra kérte ügyfeleit, hogy az NG és MF szerverek webes elérését csak megbízható címekre korlátozzák."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, sérülékenységek]
date: 2026-08-31 18:45
---

Támadók a PaperCut MF és NG nyomtatáskezelő szerverek két nulladik napi sebezhetőségét használják ki, és távoli hozzáférést adó eszközöket telepítenek a feltört gépekre. A PaperCut 2026. augusztus 27-én figyelmeztetett a támadásokra, azóta több javításkört adott ki. A Help Net Security 2026. augusztus 31-én számolt be a kampányról.

## A sebezhetőségek

A támadók két hibát fűznek össze. A CVE-2026-81578 hozzáférés-szabályozási hiba a PaperCut webes kezelőfelületén. A CVE-2026-82078 nem biztonságos dinamikus osztálybetöltés az adatbázis-kapcsolati segédprogramokban. Együtt lehetővé teszik, hogy a támadó megkerülje a hitelesítést, módosítsa a rendszer beállításait, és tetszőleges Java-kódot futtasson a PaperCut szerverfolyamat jogaival.

A PaperCut első tanácsa az volt, hogy a webes hozzáférést azonnal korlátozzák megbízható IP-címekre. Augusztus 28-án sürgősségi javítások jöttek a 25-ös és 26-os verzióhoz, majd a 24-eshez is, további megerősítéssel. Egy harmadik kör mindkét korábbit leváltotta, és két regressziót is javított. A 23-as és régebbi verziók nem kapnak javítást, a PaperCut frissítést javasol. A Site Servereket és a másodlagos nyomtatószervereket is frissíteni kell, a Print Deploy és a Mobility Print nem érintett.

## Mit csinálnak a támadók

A PaperCut szerint a támadók először listázzák a felhasználókat, a jogosultságokat, a futó folyamatokat, a tartományvezérlőket és a bejelentkezett munkameneteket. Ezután letöltenek egy sendit.sh nevű szkriptet a C:\ProgramData mappába. Ez csendben telepíti a SimpleHelp távsegítő eszközt, automatikus indításra állítja, és ellenőrzi, hogy fut-e. Második, tartalék csatornaként AnyDesk is települ. Néhány esetben a végpontvédelem blokkolta a kártevőt, és elszigetelte a gépet.

Több biztonsági cég is megerősítette a tevékenységet. A Rapid7 technikai elemzést közölt, a watchTowr módot talált az első javítások megkerülésére és egy további hitelesítési kiskaput, a Huntress két ügyfelénél látta a támadást, a Defused pedig augusztus 29-től rögzített próbálkozásokat a csapdarendszereiben. A Defused szerint egy szereplő a hitelesítési kiskaput arra használja, hogy eltérítse a PaperCut külső felhasználókeresését.

## A kockázat mértéke

A Huntress nagyjából 2500 PaperCut telepítést követ, ezek 47 százaléka a 23-as vagy régebbi verziót futtatja, amelyhez nincs javítás. A támadók végső célja nem ismert.

## Mit kell tenni

A rendszergazdáknak korlátozniuk kell a webes felülethez való hozzáférést, telepíteniük kell a legújabb javítást akkor is, ha a korábbiak már fent vannak, és frissítés előtt menteniük kell a naplókat. A behatolás jele lehet egy "Remote Access Service" nevű Windows-szolgáltatás, amely a SimpleService.exe fájlt futtatja, valamint a váratlan AnyDesk-telepítések. A feltört szervereket tiszta mentésből kell újraépíteni. A PaperCut nem először célpont: 2023-ban a Clop és a LockBit partnerei régebbi PaperCut-hibákon keresztül telepítettek zsarolóvírust.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/08/31/papercut-attack-remote-access-tools/), 2026. augusztus 31.
