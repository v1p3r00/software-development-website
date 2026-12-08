---
title: "FIDO2 kulcshoz köthető a Launchpad API-hozzáférése"
description: "Egy ellopott belépési token a USB-s biztonsági kulcs nélkül használhatatlan."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, biztonság]
date: 2026-11-03 19:15
---

A Launchpad, a Canonical által az Ubuntu számára üzemeltetett kódtároló és buildplatform, mostantól lehetővé teszi, hogy a fejlesztők API-hozzáférésüket egy USB-s FIDO2 biztonsági kulcshoz kössék. Az új, hardverhez kötött tokenekkel egy ellopott bejelentkezési token a fizikai kulcs nélkül szinte használhatatlan. A változásról Joey Sneddon írt az OMG! Ubuntun 2026. november 3-án.

## A mentett tokenek gondja

Sok Ubuntu-fejlesztő parancssoros eszközökkel dolgozik a Launchpaddel, például az `lp-shell` és az `ubuntu-archive-tools` programokkal. Ezek egy mentett API-tokennel jelentkeznek be, amelyet általában szövegfájlban vagy az asztali kulcstartóban tárolnak. Aki megszerzi ezt a tokent, a fejlesztő gépén futó kártevőt is beleértve, a fejlesztő nevében léphet fel a token összes jogosultságával.

A legtöbb felhasználónál ez korlátozott kockázat. A funkciót az ubuntu-devel levelezőlistán bejelentő Jürgen Gmach (Canonical) szerint a legtöbb ember számára ez elfogadható kockázat. A disztribúció fő fejlesztői, mérnökei és a csomagfeltöltők más helyzetben vannak. Nekik sokkal többet lehet veszíteniük, és a cikk szerint hozzáférésük csábító célponttá teheti őket a támadók számára.

## Hogyan működnek az új tokenek

Az új lehetőséggel a mentett tokent egy hosszú életű OAuth frissítési engedély váltja fel. Önmagában ez alig ér valamit. A bejelentkezéshez a fejlesztőnek be kell dugnia a biztonsági kulcsot, meg kell érintenie, és be kell írnia a PIN-kódját. A Launchpad ezután rövid életű tokent ad ki a szokásos API-kérésekhez.

Ha a fejlesztő bejelentkezése alatt kártevő fut, az a lejáratáig használhatja az aktuális rövid életű tokent. Újat viszont nem kérhet, mert ahhoz ismét kell a kulcs és a PIN. A visszaélés időablaka így a tokenfájl teljes élettartamáról egyetlen rövid token élettartamára szűkül.

## Feltételek és korlátok

A funkcióhoz szükséges:

- egy FIDO2-t támogató USB-s biztonsági kulcs
- a `python3-fido2` csomag a fejlesztő gépén

Az NFC-s kulcsok és a telefonon vagy laptopon tárolt passkeyek egyelőre nem támogatottak. A beállítási útmutató a launchpadlib dokumentációjában található.

## Miért fontos

A nyílt forrású ellátási láncok elleni támadások gyakran ellopott fejlesztői hitelesítő adatokkal kezdődnek. Egy olyan nagy disztribúció, mint az Ubuntu, feltört feltöltői fiókjával kártékony csomagok juthatnak el gépek millióira. Az API-hozzáférés hardverkulcshoz kötése nem állít meg minden támadást, de az ellopott tokenek értékét erősen csökkenti, és a legtöbb hozzáféréssel bíró fejlesztőknek egyszerű módot ad ennek védelmére.

Erről írt még a [launchpadlib dokumentáció](https://documentation.ubuntu.com/launchpadlib/hardware-tokens.html).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/launchpad-fido2-hardware-tokens), 2026. november 3.
