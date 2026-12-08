---
title: "Windows App-V szkriptekkel juttatnak be adatlopó kártevőt"
description: "Hamis CAPTCHA oldalak veszik rá a felhasználókat az Amatera Stealer telepítésére."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, kártevők, Windows]
date: 2026-01-27 17:15
---

Támadók egy, a Windows App-V-hez tartozó, Microsoft által aláírt szkriptet használnak ki az Amatera adatlopó kártevő terjesztésére, derítették ki a Blackpoint biztonsági cég kutatói. A Help Net Security 2026. január 27-én számolt be a kampányról. A támadás egy hamis CAPTCHA-oldallal kezdődik, és főleg vállalati Windows-rendszereken működik.

## Hogyan indul a támadás

Az áldozatok egy hamis „emberi ellenőrzés” oldalra jutnak. Ez arra utasítja őket, hogy nyissák meg a Windows Futtatás ablakát, illesszenek be egy parancsot és futtassák, ami a ClickFix néven ismert pszichológiai manipulációs trükk. A parancs ahelyett, hogy közvetlenül a PowerShellt indítaná, amit sok biztonsági eszköz figyel, a SyncAppvPublishingServer.vbs szkriptet használja ki, egy Microsoft által aláírt, az alkalmazásvirtualizációhoz (App-V) tartozó szkriptet. A wscript.exe-n keresztül futtatva ez a rendszerbe épített eszköz egy megbízható Windows-összetevőn át továbbítja a PowerShell-parancsokat.

## Rejtett szakaszok láncolata

A betöltő ezután egy nyilvános, .ics formátumú Google Naptár-fájlból tölt le konfigurációs adatokat, hogy megtalálja a következő szakaszokat. Ezek egyike egy PNG-kép, amely titkosított és tömörített PowerShell-kódot rejt, és a memóriában bomlik ki. Az utolsó szakasz letölt és futtat egy Amatera Stealerként azonosított Windows-programot, szintén csak a memóriában. Az Amatera például a böngészőkben tárolt belépési adatokat lopja el a fertőzött gépekről.

A lánc leáll, ha a parancsot nem ember futtatta kézzel, így az automatikus homokozók nem látják a teljes támadást. A Help Net Security szerint a kampány aláírt Microsoft-összetevőket, felhasználói viselkedést vizsgáló feltételeket, külső szolgáltatásokat és teljesen memóriában futó szakaszokat fűz össze, hogy ne keltsen riasztást.

## Vállalati célpontok

A trükk csak ott működik, ahol az App-V jelen van és engedélyezve van. Ez a helyzet a modern Windows Server verziókon, valamint a Windows 10 és 11 Enterprise és Education kiadásain. Home és Pro kiadásokon a lánc elakad, így a kampány a gyakorlatban céges gépeket céloz.

## Hogyan lehet védekezni

A Blackpoint és a Help Net Security ezeket javasolja:

- a dolgozók megtanítása a hamis CAPTCHA-oldalak felismerésére
- a Windows Futtatás ablakához való hozzáférés korlátozása
- a teljes PowerShell-naplózás bekapcsolása és a gyanús futtatások figyelése
- az App-V összetevők eltávolítása, ahol nincs rájuk szükség, vagy riasztás az App-V szkriptekből indított PowerShell-futtatásokra

Erről írt még: [Blackpoint Cyber](https://blackpointcyber.com/blog/novel-fake-captcha-chain-delivering-amatera-stealer/)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/01/27/malware-delivery-via-windows-app-v-lolbin/), 2026. január 27.
