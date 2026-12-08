---
title: "Bekerült az Ubuntu tárolóiba a Ghostty terminál"
description: "Az Ubuntu 26.04 felhasználói apttal telepíthetik a GPU-gyorsított terminált."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, nyílt forráskód, fejlesztőeszközök]
date: 2026-04-10 18:45
---

A Mitchell Hashimoto által létrehozott gyors, nyílt forrású terminálemulátor, a Ghostty már bekerült az Ubuntu 26.04 LTS hivatalos tárolóiba. Ez az első alkalom, hogy az alkalmazás közvetlenül az Ubuntu archívumából érhető el. Az OMG! Ubuntu 2026. április 10-én számolt be a hírről.

## Hogyan telepíthető

Ubuntu 26.04 LTS-en a Ghostty a `sudo apt install ghostty` paranccsal telepíthető, vagy megtalálható az App Centerben. A csomagolt verzió a Ghostty 1.3.0, az archívum universe részében. Ez nem a legfrissebb kiadás.

Mivel a universe-t a közösség tartja karban, a Canonical nem ígér folyamatos frissítéseket a Ghosttyhoz. Az Ubuntu Pro előfizetői viszont biztonsági támogatást kapnak a universe csomagokhoz. Eddig az Ubuntu felhasználóinak közösségi PPA-ból, külön Deb csomagokból vagy Snapként kellett telepíteniük a Ghosttyt.

## Mi a Ghostty

A Ghostty saját meghatározása szerint gyors, nyílt forrású terminálemulátor macOS-re és Linuxra. Hashimoto, a HashiCorp egyik alapítója 2024 decemberében indította el, és az OMG! Ubuntu szerint mára milliók használják. Zig nyelven íródott.

Sok platformfüggetlen terminállal ellentétben a Ghostty minden platformon a natív felületet használja. macOS-en Swifttel és a rendszer API-jaival készül, Linuxon GTK4-et és libadwaitát használ, és működik Waylanden. A weboldala szerint platformnatív felületet és GPU-gyorsítást ötvöz.

A funkciók között vannak ablakok, lapok, osztott nézetek, profilok, színtémák, betűligatúrák, az összetett emojik helyes kezelése grafémacsoportosítással, valamint a Kitty grafikus protokoll támogatása, amellyel a parancssori eszközök képeket jeleníthetnek meg a terminálban. A beállítás egy egyszerű szövegfájlban történik.

## Amit érdemes tudni

A GPU-gyorsított megjelenítés modern hardveren gyorssá teszi a Ghosttyt, de gyenge gépeken vagy jó grafikus támogatás nélküli virtuális gépeken korlátot jelenthet. Az Ubuntu 26.04 LTS alapértelmezett terminálja továbbra is a Ptyxis, így a Ghostty választható kiegészítő, nem csere.

## Miért fontos

A hivatalos tárolókban való jelenlét megkönnyíti az Ubuntu felhasználóinak a Ghostty telepítését, és jelzi, milyen gyorsan szerzett követőket a terminál a kevesebb mint két évvel ezelőtti nyilvános indulása óta.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/ghostty-terminal-ubuntu-26-04-apt-install), 2026. április 10.
