---
title: "Új bővítmény a GNOME felső paneljére teszi az alkalmazásmenüket"
description: "A globális menü 292 ismert alkalmazást támogat, és segédeszközt ad azokhoz, amelyek nem adják át a menüjüket."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, asztali környezet]
date: 2026-11-06 19:45
---

Egy új GNOME Shell bővítmény, a Global Menu a GNOME felső sávjába viszi az alkalmazások menüit, hasonlóan a macOS menüsorához vagy az Ubuntu régi Unity asztalához. A bővítményről Joey Sneddon írt az OMG! Ubuntun 2026. november 6-án.

## Hogyan működik

A bővítményt a GitHubon Unmade760 néven fejlesztik, és a GNOME Extensions oldalon érhető el. A legtöbb mai linuxos alkalmazás már nem úgy adja ki a menüit, hogy azt egy asztali környezet újra fel tudja használni, a korábbi globális menüs projektek pedig a Wayland, a változó API-k és e váltás miatt buktak el. A Global Menu más utat választ.

Nagyjából 292 ismert alkalmazásnál, amely nem adja ki a menüjét, az alkalmazás dokumentált billentyűparancsaiból épít menüt. A cikk szerint ez az alkalmazás eszközkészletétől függetlenül működik, még az Electronnál is, amennyiben az alkalmazásnak vannak billentyűparancsai. Azoknál az alkalmazásoknál, amelyek DBus-on még kiadják a menüjüket, például a GIMP-nél és a Shotwellnél, egy opcionális kísérőprogram a teljes menüt átviszi a panelre. Ha az aktív alkalmazás nincs lefedve, a panel üres helyett ablak-, munkaterület- és munkamenet-műveleteket mutat.

## Követelmények és telepítés

A Global Menu a GNOME 48-tól 51-ig támogatott, így az Ubuntu 26.04 LTS-en és újabbakon működik. Maga a bővítmény egy kattintással telepíthető a GNOME Extensionsből. A kísérőprogramot forrásból kell lefordítani: a cikk felsorolja az építőeszközök telepítésének, a tároló klónozásának, a make build futtatásának és az elkészült .deb csomag telepítésének parancsait, utána ki- és be kell jelentkezni. A szerző Ubuntu 26.10-en tesztelte a kísérőprogramot.

## Korlátok

A Firefoxnál beállítás kell ahhoz, hogy a teljes menüje megjelenjen, ehhez a projekt útmutatót ad. A menük alapból tömör hátteret kapnak, az elmosás opció a tesztben csak a Blur My Shell bővítménnyel együtt működött. A munkaterület-jelző pöttyök eltűnnek a felső sávból, amíg a bővítmény aktív, hacsak a felhasználó vissza nem kapcsolja őket. Az alkalmazások lefedettsége a beépített listára korlátozódik, de saját billentyűparancs-hozzárendelések is felvehetők, és a cikk szerint a lista bővülni fog.

## Miért fontos

A globális menük függőleges helyet takarítanak meg a kis laptopképernyőkön, és ismerősek a macOS-ről érkezőknek. Az Ubuntu 2011-ben vezetett be ilyet a Unity asztalban, és a GNOME-ra váltáskor elhagyta. Ez a bővítmény a mai alkalmazásokkal is működő módon hozza vissza az ötletet.

Erről írt még a [Global Menu a GitHubon](https://github.com/Unmade760/orbit-global-menu).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/global-menu-gnome-extension), 2026. november 6.
