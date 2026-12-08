---
title: "Sorrendi letöltést és IPv6-os trackereket hoz a Transmission 4.1"
description: "A BitTorrent-kliens µTP teljesítménye is javul."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, nyílt forráskód]
date: 2026-01-28 19:45
---

Megjelent a Transmission 4.1.0, a népszerű nyílt forráskódú BitTorrent-kliens új verziója. Az OMG! Ubuntu 2026. január 28-án számolt be a kiadásról. Ez az első funkciókiadás a 4.0-s sorozat óta, és IPv6-fejlesztéseket, sorrendi letöltést, gyorsabb µTP-átvitelt és frissítéseket hoz minden asztali, webes és háttérszolgáltatás-felületéhez.

## Hálózat és teljesítmény

A Transmission 4.1 bővíti az IPv6-támogatást, többek között a helyi társfelderítést IPv6-on, és kettős protokollú UDP-trackereket is kezel. A µTP, amelyet sok BitTorrent-kliens azért használ, hogy ne terhelje túl az otthoni kapcsolatot, gyorsabb, mint a 4.0.x sorozatban. Az alapkönyvtár, a libtransmission kevesebb processzoridőt és memóriát használ, a társaknak küldött üzenetek pedig kisebb késleltetéssel mennek ki. A webes kapcsolatok mostantól proxyszerveren keresztül is mehetnek, és a JSON-beállításfájl új `preferred_transport` opciójával a felhasználók választhatnak a protokollok között.

## Sorrendi letöltés

A torrent darabjai mostantól sorrendben is letölthetők, ami akkor hasznos, ha valaki már a letöltés vége előtt el akar kezdeni nézni egy videót. Egyelőre ez csak a parancssori eszközökben és a háttérszolgáltatásban érhető el, például a `transmission-remote --sequential-download` kapcsolóval. A grafikus alkalmazásokban még nincs rá kapcsoló. Az OMG! Ubuntu megjegyezte, hogy a sorrendi letöltés mindenkinek lassíthatja a letöltést a rajban, ha sok társ ugyanazokat a korai darabokat kéri.

## Változások az alkalmazásokban

A távoli eszközök által a Transmission vezérlésére használt RPC-felület mostantól a JSON-RPC 2.0 szabványt követi. A Transmission a letöltés végén ellenőrizheti a torrentet, és a torrent helyének megváltoztatása után megnézi, léteznek-e a fájlok. A tömör nézet mostantól a hátralévő időt is mutatja.

A Qt-kliens a rendszer saját ikonjait használja, és jobban követi a linuxos felületi irányelveket. A GTK-kliens a rendszer saját fájlválasztó ablakait használja, és jobban működik képernyőolvasókkal. macOS-en javult a sötét mód, és az alkalmazás megakadályozza, hogy a rendszer átvitel közben alvó állapotba kerüljön. A webes felület fogd és vidd módszerrel is fogad torrenteket, érintőképernyőn pedig hosszú nyomással nyithatók meg a menük. A kiadási jegyzetek számos javítást is felsorolnak Windowsra, macOS-re és Linuxra.

## Beszerzés

Az Ubuntu a telepítőben a „bővített” válogatás kiválasztásakor a Transmission egy régebbi verzióját telepíti. A 4.1-es verzió forráskódként és telepítőként a projekt weboldaláról érhető el. Egy nem hivatalos Snap csomag edge csatornájában már a 4.1.0 van, a nem ellenőrzött Flathub-csomagot viszont a beszámoló idején még nem frissítették.

Erről írt még: [Transmission 4.1.0 kiadási jegyzetek](https://github.com/transmission/transmission/releases/tag/4.1.0)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/transmission-4-1-0-released), 2026. január 28.
