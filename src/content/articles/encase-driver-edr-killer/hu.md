---
title: "Egy régi EnCase meghajtóval 59 biztonsági eszközt kapcsolnak ki"
description: "A tanúsítványát több mint tíz éve visszavonták, mégis betöltődik."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, kártevők, Windows]
date: 2026-02-05 14:15
---

Támadók egy régi kriminalisztikai szoftver illesztőprogramjával kapcsolták ki a biztonsági szoftvereket egy tervezett zsarolóvírusos támadás előtt. A Help Net Security 2026. február 5-én arról írt, hogy a Huntress biztonsági cég kutatói új EDR-kikapcsoló kártevőt találtak, amely 59 végpontvédelmi terméket tud leállítani. Ehhez az EnCase, az eredetileg a Guidance Software által fejlesztett digitális kriminalisztikai szoftver kernel-illesztőprogramját használja, amelynek tanúsítványa több mint tíz éve lejárt, és vissza is vonták.

## Hogyan zajlott a behatolás

A Huntress szerint a támadók korábban megszerzett belépési adatokkal jelentkeztek be az áldozat SonicWall SSL VPN-jébe. Egy elutasított bejelentkezési kísérlet után nagyjából egy perccel egy másik IP-címről sikeres belépés következett. A hálózaton belül felderítést végeztek, többek között ping-pásztázással és SMB-próbálkozásokkal, majd telepítették az EDR-kikapcsolót.

Az eszköz saját kódolással rejti el magában az illesztőprogramot. Minden bájtot 256 angol szó egyikével helyettesít, így az adat nem tűnik véletlenszerűnek az entrópiát mérő biztonsági eszközök számára. Dekódolás után az illesztőprogram `OemHwUpd.sys` néven kerül a lemezre, egy hardvergyártói összetevőt utánzó mappába, egy valódi rendszerfájlról másolt időbélyegekkel. Ezután „OEM Hardware HAL Service” nevű kernelszolgáltatásként regisztrálja magát, így minden újraindításkor betöltődik.

## Védett folyamatok leállítása

Az EnCase-illesztőprogram olyan felületet kínál, amelyen keresztül a kutatók szerint felhasználói módú folyamatok tetszőleges más folyamatot leállíthatnak. A kártevő ezzel kernelmódból állítja le a biztonsági ügynököket, megkerülve a Protected Process Light védelmet, amely a Windowsban ezeket a folyamatokat óvja. A Huntress szerint a támadást még a zsarolóvírus telepítése előtt megállították.

## Miért töltődik be még mindig a régi illesztőprogram

A Windows illesztőprogram-aláírás ellenőrzése kiszűri az aláíratlan vagy módosított drivereket, a tanúsítvány-visszavonási listákat viszont nem nézi. A Microsoft ráadásul engedi a 2015. július 29. előtt aláírt illesztőprogramok betöltését, ha támogatott, keresztaláírt hitelesítésszolgáltatóhoz vezetnek. A kutatók szerint az EnCase-driver tanúsítványát 2006. december 15-én állították ki, jóval e határidő előtt. A Microsoft sebezhető illesztőprogramokat tiltó listája csak a már ismerten visszaélt drivereket tartalmazza.

## Mit tehetnek a védekezők

A Huntress és a Help Net Security többlépcsős hitelesítést javasol minden távoli hozzáféréshez, a VPN-naplók rendszeres átnézését, valamint a Memory Integrity (HVCI) bekapcsolását, hogy a Microsoft tiltólistája érvényesüljön. További lépés a Windows Defender Application Control a Microsoft driver-tiltó szabályaival, a sebezhető aláírt illesztőprogramokkal való visszaélést blokkoló Attack Surface Reduction szabály, és riasztás minden olyan új szolgáltatásra, amely hardverösszetevőnek álcázott névvel, a szokásos telepítési folyamatokon kívül jön létre.

Erről írt még: [Huntress](https://www.huntress.com/blog/encase-byovd-edr-killer)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/02/05/edr-killer-vulnerable-encase-driver/), 2026. február 5.
