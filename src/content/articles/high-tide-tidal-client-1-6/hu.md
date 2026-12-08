---
title: "Előadókat is tilthat a High Tide 1.6 Tidal-kliens Linuxon"
description: "A frissítés lejátszólista-szerkesztést hoz, és kiszűri az előadókat és számokat az automatikus lejátszásból."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, alkalmazások, hang]
date: 2026-11-10 23:45
---

A High Tide, a TIDAL zenei szolgáltatás nem hivatalos, nyílt forrású linuxos kliense elérte az 1.6.0-s verziót, lejátszási listák szerkesztésével, előadók és számok tiltásával és havi hallgatási összesítővel. A frissítésről Joey Sneddon írt az OMG! Ubuntun 2026. november 10-én.

## Mi a High Tide

A TIDAL-nak nincs hivatalos asztali alkalmazása Linuxra, csak egy a legtöbb böngészőben működő webes lejátszó. A High Tide ezt a hiányt pótolja egy Pythonban írt natív alkalmazással, GTK4 és libadwaita felülettel, amely illik a GNOME asztalhoz. A projektet a GitHubon Nokse22 néven fejlesztik. A cikk hangsúlyozza, hogy nem hivatalos, és maga a TIDAL nem támogatja.

## Mi az új

A legnagyobb változás a teljes lejátszásilista-kezelés. Eddig csak meglévő listákhoz lehetett számokat adni. Az 1.6.0 már listákat hoz létre, szerkeszt és töröl, és számokat is eltávolít. Előadókat és számokat is le lehet tiltani, hogy ne jelenjenek meg a listákban és az automatikus lejátszásban, a tiltólistát egy új beállítási panel kezeli.

Az albumcímek mellett kis címkék jelzik az explicit tartalmat, a Dolby Atmost, a Hi-Rest és a Losslesst. Egy új beállítással mindig az album vagy szám tiszta változata szól, ha van ilyen. A "My Activity" oldal havonta mutatja a legtöbbet hallgatott előadókat, új oldalak pedig albuminformációkat és közreműködői listákat. A kezdőlap borítói lejátszás gombot kaptak, a "See all" az első 1000 elem helyett a teljes gyűjteményt mutatja, a kedvencek hozzáadás szerint rendezhetők, és egy opció ébren tartja a gépet lejátszás közben. A hibajavítások a hosszú szünet utáni folytatást, a mentett számok offline lejátszását és az albumváltás utáni rossz szám kijelzését érintik.

## MI-zene tiltása

A TIDAL lehetőséget adott az MI által generált zene tiltására. A High Tide-ban még nincs ilyen beállítás, de dolgoznak rajta, és egy későbbi frissítésben érkezhet.

## Hogyan lehet hozzájutni

A High Tide ingyenes, a Flathubon érhető el. A cikk szerint csak TIDAL-előfizetéssel hasznos, mert a szolgáltatásnak nincs ingyenes, reklámokkal támogatott csomagja. A cikk nem írja, hogy az alkalmazás teljes minőségben játssza-e a Hi-Res vagy veszteségmentes hangot.

Erről írt még a [High Tide a GitHubon](https://github.com/Nokse22/high-tide/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/high-tide-linux-update), 2026. november 10.
