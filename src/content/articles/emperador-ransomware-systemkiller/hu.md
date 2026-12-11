---
title: "Az Emperador zsarolóvírus Microsoft által aláírt meghajtót használ, hogy 30 biztonsági gyártó termékeit kikapcsolja"
description: "A Symantec szerint a SystemKiller eszköz egy legitim, aláírt meghajtóval állítja le a Microsoft, a CrowdStrike, a SentinelOne, az ESET és mások védelmi szoftvereit."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság]
date: 2026-12-11 07:09
image: /articles/emperador-ransomware-systemkiller/share-hu.jpg
---

Az Emperador zsarolóvírus-csoport egy korábban ismeretlen, SystemKiller nevű eszközzel kapcsolja ki a biztonsági szoftvereket, mielőtt titkosítaná az áldozatok rendszereit, derül ki a Symantec Threat Hunter Team kutatásából, amelyről a BleepingComputer számolt be. Az eszköz a KSLDriver.sys nevű, a Microsoft által aláírt, legitim kernelmeghajtóval szerez kernelszintű hozzáférést, és legalább 30 biztonsági gyártó termékeinek folyamatait állítja le, köztük a Microsoft, a CrowdStrike, a SentinelOne, a Sophos, az ESET, a Kaspersky, a McAfee, a Trend Micro és a Bitdefender megoldásait.

A Symantec szerint a SystemKiller korábban sem a saját telemetriájában, sem nyilvános jelentésekben nem bukkant fel. Az eszközt legalább három Emperador-támadásban használták.

## Hogyan működik a SystemKiller

A SystemKiller úgynevezett BYOVD (bring your own vulnerable driver) eszköz. A támadók nem a Windows egy hibáját használják ki, hanem telepítenek egy legitim, aláírt, de kihasználható viselkedésű meghajtót, és ezen keresztül kernel-jogosultsággal dolgoznak. Mivel a meghajtó érvényes Microsoft-aláírással rendelkezik, a Windows gond nélkül betölti. A kutatás nem tér ki arra, hogyan jutottak hozzá a támadók a meghajtóhoz.

A Symantec szerint a SystemKiller a nyílt forráskódú DefenderKiller módosított és kibővített változata. 1210 hash-elt folyamatnevet tartalmaz, ezek közül 138-at sikerült azonosítani a kutatóknak. Az eszköz leállítja a listán szereplő biztonsági folyamatokat, megakadályozza az újraindulásukat, és ötmásodpercenként megismétli a leállítást, így a védelem nem tud visszatérni, amíg a zsarolóvírus fut.

## Gyorsan növekvő csoport

Az Emperador viszonylag új szereplő. A BleepingComputer szerint legalább augusztus óta aktív, adatszivárogtató oldalán 63 áldozatot sorol fel, és nemrég a Nestlé elleni támadást is magára vállalta. A WatchGuard zsarolóvírus-követője 2026 júliusában észlelte először a csoportot, és szolgáltatásként kínált zsarolóvírusként (RaaS) tartja nyilván, amely kettős zsarolással dolgozik: a titkosítás mellett a lopott fájlok kiszivárogtatásával is fenyeget.

A Symantec által leírt egyik friss esetben a támadók egy pénzügyi szolgáltatót törtek fel, majd átjutottak egy ugyanabba a vállalatcsoportba tartozó csúcstechnológiai gyártóhoz, és mindkét helyen telepítették a titkosítót.

A titkosító Rust nyelven készült, Windowsra és Linuxra is létezik. ChaCha20 titkosítást használ, beégetett, 32 bájtos kulccsal és fájlonként véletlenszerű nonce-szal, és teljes, illetve részleges titkosítási módot is ismer. Titkosítás előtt letiltja a mentéseket, a Windows kötet-árnyékmásolatait (Volume Shadow Copies), a csökkentett módot, a Feladatkezelőt és a Beállításszerkesztőt, leállítja az adatbázis-, mentési és Exchange-szolgáltatásokat, és a hálózati megosztásokat is titkosítja. A váltságdíjat Bitcoinban vagy Moneróban kéri. Az üzemeltetők szerint a titkosító 100 ezer fájlt 103,47 másodperc alatt dolgoz fel.

A kártevő 12, a Független Államok Közösségéhez (FÁK) tartozó országot kihagy, ami orosz eredetre utalhat. Kiáltványukban az üzemeltetők "apolitikus, modern RaaS-csoportnak" (apolitical modern RaaS group) nevezik magukat, és azt írják, hogy a kizárással a konfliktust akarják elkerülni, mert sok fejlesztőjük és partnerük abból a térségből származik.

## Mesterséges intelligenciára utaló jelek

A Symantec azt is megjegyezte, hogy "az Emperador-incidensekben megfigyelt szkriptek egy része MI-támogatott fejlesztésre jellemző mintázatokat mutat" (some of the scripts observed in Emperador ransomware incidents show patterns consistent with AI-assisted development), például a szkriptek gyors, egymást követő átdolgozását. Arra viszont nem találtak meggyőző bizonyítékot, hogy magukban a támadásokban MI-t használtak volna.

A Symantec közzétette a megfigyelt támadásokhoz tartozó kompromittálási indikátorokat (IoC).

## Mit jelent ez a vállalkozásodnak

Az olyan eszközök, mint a SystemKiller, azt jelentik, hogy a végpontvédelmet csendben ki lehet kapcsolni a zsarolóvírus futása előtti percekben. A Microsoft sebezhető meghajtókat tiltó listája és az olyan funkciók, mint a Hypervisor-protected Code Integrity, megakadályozhatják az ismert, visszaélésre használt meghajtók betöltését, ezért ellenőrizd, hogy be vannak-e kapcsolva. Állíts be riasztást új kernelmeghajtók telepítésére és a biztonsági ügynökök váratlan leállására, tarts offline vagy módosíthatatlan mentéseket, amelyeket a támadók nem tudnak letiltani, és töltsd be a Symantec indikátorait az észlelőeszközeidbe.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/emperador-ransomware-uses-new-systemkiller-tool-to-disable-security/), [WatchGuard Ransomware Tracker](https://www.watchguard.com/es/wgrd-security-hub/ransomware-tracker/emperador)
