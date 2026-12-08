---
title: "Külön csapat gyorsítja az Ubuntu Core Desktop fejlesztését a Canonicalnál"
description: "A cég az Ubuntu 27.04 előttre ígér buildeket."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-10-28 21:45
---

A Canonical újraindította az Ubuntu Core Desktop fejlesztését, ez a cég megváltoztathatatlan, snap-alapú asztali rendszere, és külön csapatot állított fel hozzá. Jon Seager, a Canonical Ubuntuért felelős mérnöki alelnöke 2026. október 28-án jelentette be a tervet az Ubuntu Discourse fórumán. Az Ubuntu 27.04 előtt, amely 2027 áprilisában jelenik meg, már lesznek telepíthető változatok.

## Mi az Ubuntu Core Desktop

Az Ubuntu Core a Canonical eszközökre szánt rendszere, teljes egészében snap csomagokból épül, csak olvasható alappal. A Core Desktop ugyanezt az elvet viszi az asztali gépre. A fórumbejegyzés a Canonical egyelőre ki nem adott, megváltoztathatatlan és hitelesíthető linuxos asztali rendszerének nevezi. A Canonical 2023-ban mutatta be fejlesztői előzetesként, utána azonban a projekt elcsendesedett. Az OMG! Ubuntu szerint a látható haladás és a friss kiadások hiánya miatt sokan kételkedtek abban, hogy a cég kitart mellette.

## Az új csapat és a terv

Egy külön, több területet átfogó csapat dolgozik most a projekten. Újraépítette a fordítási folyamatokat és a lemezképeket, az alapot pedig a `core26`-ra helyezte át. A Canonical a KDE Neon Core csapatával és az enioka Haute Couture tanácsadó céggel is együttműködik. A bejegyzés szerint a Core Desktop nem korlátozódhat a GNOME világára, ezért KDE Plasma-változat is tervben van.

A következő hetekben a Canonical folyamatos tesztelést és napi lemezképeket akar. A következő kiadási ciklusban az asztali rendszert moduláris snapekre bontják, hogy az egyes részek külön cserélhetők legyenek.

## Három első felhasználási mód

- böngészőre épülő gép Firefox és Chromium snappel, kamera- és mikrofonengedély-kérésekkel
- fejlesztői munkaállomás LXD-vel és a Canonical Workshop eszközével elszigetelt környezetekhez, amely a kódoló AI-ügynököket is távol tartja a gazdarendszertől
- játékgép a Steam snappel, a Protonnal és külön frissülő grafikus összetevőkkel

## A klasszikus asztal marad

A bejegyzés egy ponton egyértelmű: az Ubuntu Desktop mostani formájában nem szűnik meg. Hosszabb távon viszont a Canonical azt szeretné, hogy idővel a Core Desktop legyen az alapértelmezett Ubuntu asztal.

## Nyitott kérdések

Az OMG! Ubuntu alkalmazáshiányt említ. Néhány népszerű linuxos program hiányzik a Snap Store-ból, vagy ott kevesebbet tud. A klasszikus elszigetelést igénylő programok, például a Visual Studio Code, közvetlenül nem futnak a Core-on. A Canonical ehhez azt a megoldást részesíti előnyben, hogy ezek egy Workshop-konténerben fussanak, és az ablakuk a gazdagépen jelenjen meg, hasonlóan ahhoz, ahogy a Windows a WSLg-vel futtat linuxos programokat.

Erről írt még: [Phoronix](https://phoronix.com/news/Ubuntu-Core-Desktop-2026)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ubuntu-core-desktop-2704), 2026. október 28.
