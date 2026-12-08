---
title: "Ötmilliárd eszközt érintenek az AirDrop és a Quick Share hibái"
description: "A fájlmegosztó protokollok javításai már elkezdtek megérkezni."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Zárnyitó szerszámok készlete"
coverCredit: "Fotó: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-hírek, biztonság, sérülékenységek, mobil]
date: 2026-06-30 09:15
---

Biztonsági kutatók hat sebezhetőséget találtak az Apple AirDrop szolgáltatásában és a Google és a Samsung fájlmegosztó rendszerében, a Quick Share-ben, amelyek együtt több mint ötmilliárd aktív eszközt érintenek. A Help Net Security 2026. június 30-án számolt be Arash Ale Ebrahim és Nils Ole Tippenhauer munkájáról, akik a németországi CISPA Helmholtz Center for Information Security kutatói. A javítások már elkezdtek megjelenni.

## A támadás forgatókönyve

Mindegyik hibát kiválthatja valaki a közelben egy egyszerű, Wi-Fi-képes laptoppal, nagyjából 10-30 méteres távolságból. A támadónak nem kell párosítania az eszközt a célponttal, és nem kell ugyanahhoz a hálózathoz csatlakoznia. Ezért a hibák zsúfolt helyeken, például vonaton, repülőtéren és konferenciákon jelentenek kockázatot.

## AirDrop: három összeomlást okozó hiba

A három Apple-hiba mindegyike a közeli megosztást kezelő folyamatot omlasztja össze:

- A sharingd szolgáltatás kéréskezelésében egy Swift fatalError leállítja a folyamatot, ha ismeretlen útvonalat kap. Egyetlen kérés egyszerre leállítja az AirDropot, az AirPlayt, a Handoffot, az Univerzális vágólapot és a Continuity Camerát.
- Az Apple XML-tulajdonságlista-elemzőjének nincs mélységkorlátja. Nagyjából 200 egymásba ágyazott elem kimeríti a vermet. Ez a macOS-t, az iOS-t, a watchOS-t, a tvOS-t és a visionOS-t érinti.
- A rendszer HTTP-elemzőjében egy null mutató feloldása hibás hossz- és darabfejlécekkel váltható ki.

Ezek szolgáltatásmegtagadásos hibák. Megszakítják a szolgáltatásokat, de a leírás szerint nem adnak irányítást a támadónak az eszköz felett.

## Quick Share: három súlyosabb hiba

- A Samsung megvalósítása még az UKEY2 kulcscsere befejezése előtt feldolgozza az alkalmazásüzeneteket. Három üzenettípusra titkok cseréje nélkül is válaszol.
- A kulcscsere után a hét üzenettípusból három továbbra is titkosítás nélkül kerül feldolgozásra. Egy ugyanazon a Wi-Fi-hálózaton lévő támadó életben tarthat egy munkamenetet, és saját választású címeket adhat a szervernek.
- A windowsos kliensben use-after-free hiba van, amely akkor jelentkezik, ha két kapcsolat ugyanazzal az azonosítóval ütközik. A Google hibavadász-jutalmat fizetett érte. A kutatók összeomlást igazoltak, de működő támadókódot nem készítettek.

## A gyökérok

A tanulmány szerint a közös probléma szerkezeti. A biztonsági ellenőrzések az egyes üzenetkezelőkben történnek, nem egyszer, egy központi ponton. Ale Ebrahim a Help Net Securitynek azt mondta, hogy a hitelesítést és a titkosítást egyszer, a határon kellene kikényszeríteni, nem az egyes protokollkezelőkre bízni.

## A javítások állása

Az Apple egy AirDrop-hibát szoftverfrissítésben javított. Ennek van CVE-azonosítója, de a közlemény még nem nyilvános. A többi Apple-jelentés még összehangolt közzétételi folyamatban van. A Google javította a windowsos use-after-free hibát, a CVE még várat magára. A két Samsung-hibát még vizsgálják.

A kutatók közzétették fuzzerüket, összeomlást kiváltó szkriptjeiket és protokolljegyzeteiket, hogy mások is tesztelhessék a rendszereket.

## Mit tegyenek a felhasználók

Telepítsék a rendszerfrissítéseket, amint megjelennek. Ahol lehet, állítsák az AirDropot és a Quick Share-t csak névjegyektől fogadásra, vagy kapcsolják ki nyilvános helyen, ha nincs rájuk szükség.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/06/30/apple-airdrop-google-samsung-quick-share-vulnerabilities/), 2026. június 30.
