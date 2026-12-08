---
title: "Nem tud Windows-frissítést kiadni a WireGuard fejlesztője, mert a Microsoft zárolta a fiókját"
description: "Elmondása szerint előzetes figyelmeztetés nélkül."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Zárnyitó szerszámok készlete"
coverCredit: "Fotó: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-hírek, biztonság, nyílt forráskód, Windows]
date: 2026-04-09 01:15
---

Jason Donenfeld, a nyílt forrású WireGuard VPN megalkotója nem tud frissítéseket kiadni a WireGuard windowsos változatához, mert a Microsoft zárolta a driverek aláírására használt fejlesztői fiókot. A TechCrunch 2026. április 8-án számolt be a problémáról.

## Elakadt frissítés

A WireGuard széles körben használt VPN-protokoll, többek között a Mullvad, a Proton VPN és a Tailscale kereskedelmi szolgáltatásai is erre épülnek. Windowson a WireGuard kliens kerneldriverre támaszkodik, a drivereket pedig a Microsoft Windows Hardware Programján keresztül alá kell írni, mielőtt a Windows betöltené őket.

Donenfeld szerint a zárolt fiók miatt nem lehet új drivereket aláírni, és nem jelenhetnek meg WireGuard for Windows frissítések. Egy április 8-ra, szerdára tervezett frissítést le kellett állítani.

## Ellenőrzés hatás nélkül

A TechCrunch által idézett Microsoft-oldal szerint lezárult az az ellenőrzési folyamat, amelyet a 2024 áprilisa óta azt nem teljesítő partnereknek kellett elvégezniük, és azokat a fiókokat, amelyek nem töltötték fel a szükséges dokumentumokat, felfüggesztették. Donenfeld szerint a személyazonosság-ellenőrzés megtörtént, és a külső ellenőrző szolgáltatás ellenőrzöttként jelölte a fiókot, a hozzáférés mégis felfüggesztve maradt.

Donenfeld szerint a Microsoft egyáltalán nem küldött értesítést erről.

A Microsoft vezetői ügyfélszolgálata megerősítette, hogy megkapta a fellebbezést, de közölte, hogy a vizsgálat akár 60 napig is tarthat. Szerda késő este Donenfeld azt mondta, hogy újra felvették a kapcsolatot a Microsofttal, és hamarosan megoldás születhet. A Microsoft nem reagált azonnal a TechCrunch megkeresésére.

## Nem az egyetlen

A WireGuard nem egyedi eset. Mounir Idrassi, a VeraCrypt lemeztitkosító szoftver fejlesztője szintén kizárásra került egy Microsoft fejlesztői fiókból. Idrassi figyelmeztetett, hogy emiatt nem jelenhet meg időben egy frissítés egy hitelesítésszolgáltatói tanúsítvány lejárta előtt, ami miatt egyes VeraCrypt-felhasználók gépe nem tudna elindulni. A Windscribe VPN-szolgáltató szerint az ő Partner Center fiókjukat is zárolták, pedig nyolc éve ellenőrzött partnerek.

## Miért fontos

A Windows csak a Microsoft által aláírt kerneldrivereket tölti be, ami a Microsoft kezébe adja, mely biztonsági és hálózati szoftverek adhatnak ki frissítéseket. Ha egy automatizált ellenőrzési folyamat értesítés nélkül zár ki kis nyílt forrású projekteket, széles körben használt eszközök felhasználói maradhatnak javítások nélkül. Egy 60 napos vizsgálati idő hosszú egy biztonsági szoftver esetében.

Erről írt még: [TechCrunch a VeraCryptről](https://techcrunch.com/2026/04/08/veracrypt-encryption-software-windows-microsoft-lock-boot-issues/)

Forrás: [TechCrunch](https://techcrunch.com/2026/04/08/wireguard-vpn-developer-cant-ship-software-updates-after-microsoft-locks-account/), 2026. április 8.
