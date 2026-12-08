---
title: "Linuxos asztali alkalmazást kapott az Obscura VPN"
description: "A forgalom az Obscurán lép be, és a Mullvadon keresztül távozik."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, adatvédelem, alkalmazások]
date: 2026-09-22 20:15
---

Az Obscura VPN natív asztali alkalmazást adott ki Linuxra, így a felhasználóknak már nem kell kézzel beállítaniuk a WireGuard konfigurációs fájlokat. A Bitcoin Core egykori közreműködője, Carl Dong által alapított szolgáltatás két külön cégen keresztül irányítja a forgalmat, így egyikük sem látja a teljes képet. Az OMG! Ubuntu 2026. szeptember 22-én számolt be az alkalmazásról.

## Két ugrás, két cég

Az Obscura kétlépcsős felépítést használ. Maga az Obscura a belépési pont, amely látja a felhasználó valódi IP-címét, de azt nem, milyen oldalakat látogat. A kilépési pontot egy másik VPN-szolgáltató, a Mullvad üzemelteti, amely látja a weboldalakat, de azt nem, ki látogatja őket. Az elképzelés szerint így egyetlen cég sem tudja összekapcsolni a személyt a böngészésével, még ha akarná sem. Az Obscura az első olyan VPN-nek nevezi magát, amely nem tudja naplózni a felhasználók tevékenységét.

## Maga a VPN is rejtve

A linuxos alkalmazás egy QUIC alapú protokollt is támogat, amely HTTP/3-as webes böngészésnek álcázza a VPN forgalmat. Ez olyan hálózatokon segíthet, amelyek blokkolják vagy lassítják az ismert VPN protokollokat, például egyes céges, szállodai vagy nemzeti hálózatokon.

## Adatvédelem regisztrációnál és fizetésnél

A felhasználók egy véletlenszerűen generált fiókszámmal lépnek be, e-mail cím és más személyes adat nélkül. Fizetni Moneróval, a Lightning hálózaton keresztül Bitcoinnal vagy a Stripe-on át kártyával lehet. A szolgáltatás havi nagyjából 8 dollárba kerül, ingyenes csomag nincs. Az Obscura a kódját is átlicencelte a PolyForm Noncommercial licencről GPLv3-ra, így teljesen nyílt forráskódú lett.

## Linux támogatás

Az alkalmazás hivatalosan az Ubuntu 24.04 LTS-t és újabbakat, a Pop!_OS 24.04-et és a Linux Mint 22.3-at támogatja. Csak Intel és AMD processzorokon fut, Arm változat még nincs. A telepítéshez hozzá kell adni az Obscura Deb tárolócsomagját, majd futtatni a `sudo apt install obscura` parancsot.

## Miért fontos

A legtöbb VPN-szolgáltatásnál egyetlen cégre kell bízni a személyazonosságot és a forgalmat is. Ha ezt a két szerepet két szolgáltató között osztják meg, kevesebbet tudhat bármelyikük, bár a felhasználóknak így is bízniuk kell abban, hogy a kettő nem osztja meg egymással az adatokat. A rejtő protokollal és nyílt licenccel érkező natív linuxos kliens könnyebben ellenőrizhetővé és használhatóvá teszi a szolgáltatást a linuxos felhasználóknak, akiknek gyakran csak parancssori eszközök jutnak, vagy semmilyen kliens.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/obscura-vpn-linux-app), 2026. szeptember 22.
