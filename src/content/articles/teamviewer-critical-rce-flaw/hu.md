---
title: "Maximális, 10.0-s súlyosságú sebezhetőségláncot javított a TeamViewer"
description: "A CVE-2026-125690 hálózaton át kódfuttatást tesz lehetővé a TeamViewer Remote, Tensor és ONE kliensekben. A cég azonnali frissítést kér."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Irodai dolgozó az asztalánál egy csendes irodában"
coverCredit: "Fotó: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-hírek, biztonság, távoli hozzáférés]
date: 2026-12-08 07:47
---

Kritikus sebezhetőségláncot javított a TeamViewer a távoli hozzáférést biztosító klienseiben. A hiba kihasználásával egy támadó hálózaton keresztül kódot futtathat az érintett eszközökön. A CVE-2026-125690 azonosítójú hiba a CVSS skála legmagasabb, 10.0-s pontszámát kapta. A cég december 7-én, hétfőn tette közzé a TV-2026-1017 számú biztonsági közleményt, és ugyanazon a napon minden támogatott platformra kiadta a javítást.

Az érintett termékek a TeamViewer Remote, a TeamViewer Tensor és a TeamViewer ONE. A közlemény szerint a TeamViewer DEX, a Frontline és az Engage nem érintett.

## Hogyan derült ki a hiba

A sebezhetőséget egy független kutató jelentette be a TeamViewer bug bounty programján keresztül, 2026. december 4-én. A The Hacker News szerint a cég szóvivője úgy fogalmazott, hogy a bejelentés „péntek késő este” érkezett. A kutató nevét sem a közlemény, sem a CVE-bejegyzés nem tartalmazza.

A TeamViewer szerint semmi nem utal arra, hogy a hibaláncot kihasználták volna, és a közlemény előtt nyilvánosan sem volt ismert. Egy szóvivő a lapnak azt nyilatkozta: „Jelenleg semmi nem utal arra, hogy a sebezhetőségláncot kihasználták volna.”

A technikai részleteket a cég egyelőre visszatartja, hogy csökkentse a támadások kockázatát. Ezeket akkor teszi közzé a Trust Center oldalán, amikor az ügyfeleknek már volt idejük frissíteni.

## Súlyosság és javított verziók

A TeamViewer által közölt CVSS 3.1 vektor hálózati, alacsony bonyolultságú támadást ír le, amelyhez nem kell jogosultság és felhasználói közreműködés sem. A hatás a bizalmasságra, a sértetlenségre és a rendelkezésre állásra egyaránt magas. Ebből jön ki a maximális pontszám.

A közlemény szerinti javított verziók:

- Windows, Linux és macOS asztali kliensek (Full Client, Host, QuickSupport, valamint a hordozható Windows és a Windows ARM változat): 15.84.7
- Android: QuickSupport 15.84.325, Host 15.84.326, Assist AR (Pilot) 15.84.322, Assist AR Smartglasses 15.84.317, SDK 15.84.316
- iOS: QuickSupport 15.84.419, Assist AR (Pilot) 15.84.425
- Régebbi ágak: 15.64.12 (Windows 7 és 8), 14.7.48883 (14.7-es ág), valamint 13.2.36233 (Windows), 13.2.154025 (Linux) és 13.2.154024 (macOS) a 13.2-es ágon

Néhány régi Full Client változat csak a programon belülről frissíthető, külön letöltés nélkül.

## Ideiglenes védelem a szerveroldalon

Amíg az ügyfelek telepítik a javítást, a TeamViewer saját infrastruktúráján is beépített egy védelmet. Az érintett verziót futtató kliensek csak olyan partnerektől fogadnak kapcsolatot, amelyek korábban már csatlakoztak hozzájuk. Új kapcsolat csak a frissítés után lehetséges.

A cég hangsúlyozza, hogy ez csak átmeneti megoldás. A TeamViewer közlése szerint „ez az intézkedés nem helyettesíti a biztonsági frissítést”. A közlemény szerint a cég „nyomatékosan” kéri, hogy minden felhasználó azonnal frissítsen a legújabb verzióra.

Ha az azonnali frissítés nem megoldható, a TeamViewer azt javasolja, hogy az érintett gépeken állítsák le a TeamViewer alkalmazásokat és szolgáltatásokat a frissítés telepítéséig. Emellett az automatikus frissítés bekapcsolását is ajánlja.

## Sűrű hónapok a TeamViewernél

Ez a legutóbbi egy sor 2026-os TeamViewer-figyelmeztetés közül. December 3-án a cég két másik közleményt is kiadott: a TV-2026-1015 öt, legfeljebb 8.8-as pontszámú klienshibát javított, a TV-2026-1016 pedig egy helyi jogosultságemelést a Remote Management Backup kiegészítőben. Szeptemberben a BleepingComputer arról írt, hogy a TeamViewer a 15.82-es verzió telepítésére kérte a felhasználókat öt hiba miatt, köztük egy távoli munkamenet-hozzáférési ellenőrzés megkerülése miatt.

## Mit jelent ez a vállalkozásodnak

A távoli elérést biztosító eszközök kedvelt célpontok, mert egyetlen feltört kliens közvetlen hozzáférést adhat egy munkaállomáshoz vagy szerverhez. A TeamViewert sok IT-támogatási csapat és szolgáltató használja, ezért egy bejelentkezést és felhasználói kattintást sem igénylő hiba komoly kockázat, akkor is, ha egyelőre nincs ismert támadás.

Teendők IT-csapatoknak:

- Mérjék fel az összes TeamViewer-telepítést, a szervereken és mobilokon futó QuickSupportot és Hostot is, és frissítsenek a javított verziókra.
- Ellenőrizzék a régi gépeken maradt 13.x, 14.x és 15.64-es ágakat.
- Ahol a frissítésnek várnia kell, állítsák le a TeamViewer szolgáltatásait, ahogy a gyártó javasolja.
- Figyeljék a közlemény frissítését, mert a nyilvános technikai részletek gyakran felgyorsítják a támadókódok megjelenését.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html), [TeamViewer TV-2026-1017](https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/), [TeamViewer Trust Center](https://www.teamviewer.com/pt/resources/trust-center/security-bulletins/), [BleepingComputer](https://bleepingcomputer.com/news/security/teamviewer-urges-users-to-patch-severe-flaws-as-soon-as-possible)
