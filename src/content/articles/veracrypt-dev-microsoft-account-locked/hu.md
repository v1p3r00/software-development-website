---
title: "Windows-indítási gondokra figyelmeztet a VeraCrypt fejlesztője a Microsoft-fiókzár után"
description: "Egyes titkosított gépek nem biztos, hogy elindulnak."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, nyílt forráskód, titkosítás]
date: 2026-04-08 18:45
---

A nyílt forrású lemeztitkosító, a VeraCrypt fejlesztője szerint a Microsoft letiltotta azt a fiókot, amellyel a windowsos drivereket és a rendszerindítót írta alá. Új aláírás nélkül a rendszermeghajtójukat VeraCrypttel titkosító Windows-felhasználók gépe az év későbbi részében nem biztos, hogy elindul. A TechCrunch 2026. április 8-án számolt be a problémáról.

## Mi történt

Mounir Idrassi, a VeraCryptet karbantartó, Japánban élő fejlesztő március 30-án a projekt SourceForge-fórumán azt írta, hogy a Microsoft megszüntette azt a fiókot, amelyet évek óta a windowsos driverek és a rendszerindító aláírására használt. Idrassi szerint nem kapott magyarázatot, fellebbezési lehetőséget, és élő emberhez sem jutott el a Microsoftnál. A Microsoft nem reagált azonnal a TechCrunch megkeresésére.

Amíg a fiók zárolva van, a Windows-felhasználók nem kaphatnak VeraCrypt-frissítéseket. A linuxos és macOS-es változatot ez nem érinti.

## A rendszerindítási probléma

A nagyobb kockázat egy tervezett tanúsítványváltásból fakad. Idrassi szerint a rendszertitkosítást használók gépe 2026 júliusa után nem biztos, hogy elindul, mert a Microsoft visszavonja azt a hitelesítésszolgáltatót, amellyel a VeraCrypt rendszerindítóját aláírták. Egy Idrassi által hivatkozott GitHub-bejegyzés június végére teszi az időpontot.

Idrassi szerint a rendszerindítók további működéséhez új Microsoft-hitelesítésszolgáltatót kell használni. A fiókhoz való hozzáférés nélkül nem tudja a VeraCryptre alkalmazni az új aláírást, így a rendszer nem indulna el. Idrassi hozzátette, hogy ez lényegében a VeraCrypt halálos ítéletét jelentené.

A TechCrunchnak Idrassi hangsúlyozta, hogy jelenleg nincs ismert biztonsági probléma.

## A VeraCryptről

A VeraCrypt a TrueCrypt utódja, és egyes fájlokat, tárolókat és teljes rendszermeghajtókat titkosít, a Windows indulása előtti védelemmel együtt. A legutóbbi windowsos kiadás, az 1.26.24 2025 májusában jelent meg, telepítőjét közel egymilliószor töltötték le.

## Egy szélesebb probléma része

A VeraCrypt nincs egyedül. Jason Donenfeld, a WireGuard fejlesztője és a Windscribe VPN-szolgáltató is zárolt Microsoft fejlesztői fiókról számolt be, láthatóan a Microsoft Windows Hardware Programjának egy ellenőrzési folyamata után. A TechCrunch Paris Buttfield-Addison fejlesztő esetéhez hasonlította a helyzetet, aki az év elején elvesztette hozzáférését egy Apple-fiókhoz, és csak azután kapta vissza, hogy a története széles körben elterjedt az interneten.

A VeraCrypt rendszertitkosítását használóknak érdemes figyelniük a projekt bejelentéseit, és gondoskodniuk helyreállítólemezről és biztonsági mentésekről.

Erről írt még: [TechCrunch a WireGuardról](https://techcrunch.com/2026/04/08/wireguard-vpn-developer-cant-ship-software-updates-after-microsoft-locks-account/)

Forrás: [TechCrunch](https://techcrunch.com/2026/04/08/veracrypt-encryption-software-windows-microsoft-lock-boot-issues/), 2026. április 8.
