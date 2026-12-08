---
title: "Asztali zenelejátszó Jellyfinhez és Navidrome-hoz a Gelly"
description: "Rustban, GTK4-gyel és libadwaitával készült, és Subsonic-kompatibilis szerverekkel is működik."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, nyílt forráskód, hang]
date: 2026-10-30 01:45
---

A Gelly egy új asztali zenelejátszó Linuxra, amely saját üzemeltetésű Jellyfin és Navidrome zeneszerverekhez csatlakozik. A projekt natív, könnyű zenelejátszónak írja le magát ezekhez és a velük kompatibilis szerverekhez. Az alkalmazást Joey Sneddon mutatta be az OMG! Ubuntun 2026. október 29-én.

## Mire való

A Jellyfin ingyenes, nyílt forrású médiaszerver, amelyet sokan otthon futtatnak saját filmjeik, sorozataik és zenéik streameléséhez. A Navidrome csak zenére szolgáló szerver, amely a Subsonic API-t használja. Mindkettőnek van webes felülete, de egy natív asztali alkalmazás gyakran gyorsabb, és jobban illik az asztal többi részéhez.

A Gelly csak kliens. Az OMG! Ubuntu szerint semmit sem csinál, amíg nem irányítják egy Jellyfin vagy Navidrome szerverre. Első indításkor egy beállítóvarázsló kéri a szerver címét és a belépési adatokat.

## Funkciók

Csatlakozás után a Gelly-vel böngészhető, lejátszható és vezérelhető a szerveren tárolt zene. Album-, előadó-, lejátszási lista és számnézetet kínál, alapértelmezésként albumborítók rácsával, és a legtöbb nézetben rendezési lehetőséggel. További funkciók:

- „hasonló lejátszása” művelet egy dalhoz, albumhoz vagy előadóhoz
- soronként görgetett, szinkronizált dalszöveg, ha elérhető
- ReplayGain hangerő-kiegyenlítés és szünetmentes lejátszás
- kedvenc számok
- MPRIS-támogatás, így az asztali médiavezérlők és a billentyűzet médiagombjai is működnek vele
- könyvtár-újraolvasás indítása a szerveren
- beállítások az extra vizuális hatások, például az elmosott hátterek kikapcsolására, kompakt módra, a gép alvásának megakadályozására lejátszás közben és az átkódolásra

A dalszövegek letöltése a Jellyfin dalszöveg-bővítményén múlik. A Gelly nem szerkeszt metaadatokat, nem mutatja a Jellyfin vezérlőpultját, és nem kezel bővítményeket, mert ezek a szerver feladatai.

## Hogyan készült

A Gelly Rustban íródott, és a GTK4-et és a libadwaitát használja, ugyanazt az eszközkészletet és dizajnkönyvtárat, mint a modern GNOME-alkalmazások. Így natív GNOME-alkalmazásnak tűnik, és támogatja az asztal világos és sötét stílusát. A kód a GitHubon, a Fingel fiók alatt található.

## Telepítés

A Gelly a Flathubon érhető el io.m51.Gelly azonosítóval, ahol az OMG! Ubuntu szerint a nyitóoldalon is szerepelt. Az Arch Linux felhasználói az AUR-ból is telepíthetik.

## Miért érdekes

Egyre többen viszik át zenegyűjteményüket saját szerverre, hogy elkerüljék a streaming-előfizetéseket, vagy megtartsák a saját fájljaikat. A jó asztali kliensek eddig hiányoztak Linuxon. A Gelly nem akarja kiváltani a szerver webes felületét, de a mindennapi zenehallgatáshoz gyors, letisztult lejátszót ad, amely otthon érzi magát a GNOME asztalon.

Erről írt még a [Gelly a Flathubon](https://flathub.org/en-GB/apps/io.m51.Gelly).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/gelly-jellyfin-desktop-music-player-linux), 2026. október 30.
