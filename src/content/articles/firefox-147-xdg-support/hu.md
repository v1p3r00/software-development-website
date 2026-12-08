---
title: "XDG mappatámogatást kapott Linuxon a Firefox 147"
description: "Automatikus kép a képben módot is hoz."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, böngészők]
date: 2026-01-12 18:15
---

A Mozilla kiadta a Firefox 147-et. Az OMG! Ubuntu 2026. január 12-én azt írta, hogy a január 13-tól elérhető frissítéssel a Firefox Linuxon végre követi az XDG Base Directory szabványt, és ezzel megszűnik egy, az oldal szavaival 20 éves linuxos hiba.

## Rendezettebb saját mappa Linuxon

A Firefox eddig mindent egyetlen rejtett ~/.mozilla mappában tárolt. A 147-es verziótól a freedesktop.org szabványt követi: a beállítások a ~/.config/mozilla, az adatok a ~/.local/share/mozilla, a gyorsítótár pedig a ~/.cache/mozilla mappába kerül. A meglévő telepítéseket nem helyezi át. Csak az új telepítések és új profilok használják az új elrendezést.

GNOME alatt tört skálázásnál a Firefox mostantól a valós pixelrácshoz igazítja az ablak és a megjelenítési felület méretét, így élesebb a szöveg és a kép.

## Új funkciók

- Stabil lett az automatikus kép a képben mód. A videók lapváltáskor lebegő ablakba kerülhetnek. A beállítás a Beállítások, Böngészés részben található.
- A hardveresen dekódolt videók másolás nélküli lejátszása javítja a teljesítményt AMD GPU-kon. A Mozilla szerint ezzel egy szintre kerülnek az Intel és NVIDIA GPU-kkal.
- Támogatja a Compression Dictionaries szabványt, amely csökkentheti az átvitt adat mennyiségét, és gyorsíthatja az oldalbetöltést lassú kapcsolaton.
- Áttérés a Safe Browsing protokoll 5-ös verziójára.
- Szigorú követésvédelem mellett a Firefox mostantól engedélyt kér, mielőtt nyilvános weboldalak a helyi hálózat erőforrásait használhatnák.
- A WebGPU bekapcsolva Apple Silicon alapú Maceken, a támogatott macOS-verziókon.

## Webfejlesztőknek

A Firefox 147 hozza a Navigation API-t, az ES modulokat service workerekben, a Brotli támogatást a CompressionStreamben, a CSS Module Scriptset, a CSS anchor pozicionálást és új, a gyökérbetűmérethez viszonyított egységeket (rcap, rch, rex, ric). A kérésfejlécekben a másodlagos nyelvek 0,9-es prioritást kapnak, mint a Chrome-ban, ami megoldja, hogy egyes szerverek elutasították a kéréseket. A Mozilla a kiadás biztonsági javításait az MFSA 2026-01 közleményben tette közzé.

## Még kísérleti

Az osztott lapok továbbra is kísérletiek. A Mozilla az első 147.x javítókiadásra tervezi az about:keyboard oldalon beállítható egyéni billentyűparancsokat.

Ubuntun a Firefox frissítései a Snap Store-on keresztül, a háttérben érkeznek. A Linux Mint felhasználói a Mint frissítőeszközével kapják meg.
Erről írt még: https://www.mozilla.org/security/advisories/mfsa2026-01/

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/firefox-147-released), 2026. január 12.
