---
title: "Automatikusan törli a régi kerneleket a Linux Mint"
description: "Egy heti feladat sorozatonként követi a kerneleket, és a felhasználó dönti el, hányat tart meg."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, disztribúciók, kernel]
date: 2026-08-10 19:15
---

A Linux Mint hamarosan automatikusan eltávolítja a régi kerneleket. A projekt havi hírlevelében írta le a változást, az OMG! Ubuntu 2026. augusztus 10-én számolt be róla. A cél egyszerű: a régi kernelcsomagok ne töltsék meg csendben a felhasználók lemezét.

## A probléma

A Mint minden kernelfrissítéskor a régiek mellé telepíti az újat, hogy hiba esetén vissza lehessen állni egy korábbi verzióra. Idővel sok telepítésen hosszú lista gyűlik össze olyan kernelekből, amelyeket soha többé nem használnak. Mindegyik helyet foglal a gyökérpartíción és a /boot alatt, és a nem használt kernelek törlése több száz megabájtot is felszabadíthat. Eddig a Mint felhasználóinak kézzel kellett eltávolítaniuk őket a Frissítéskezelőben.

## Hogyan működik az új rendszer

A kernelkezelés a Frissítéskezelőből a Rendszeradminisztráció eszközbe kerül, a szabványos, Ubuntu-alapú kiadásokban és az LMDE-ben, a Debian-alapú változatban is. Egyes kernelkiadások helyett a Mint kernelsorozatokat követ. A felhasználó kiválasztja, mely sorozatokat kövesse, és mindegyikből hány régebbi kernelt tartson meg az éppen futó mellett. A követett sorozatok frissítései továbbra is a Frissítéskezelőben jelennek meg.

A Mint hetente egyszer automatikusan törli a régebbi, nem használt kerneleket. Egy Clean up gomb azonnal elvégzi a takarítást, Clement Lefebvre projektvezető szavaival így azonnal helyet lehet felszabadítani. Egy History gomb megmutatja, mely kerneleket és mikor távolította el a rendszer.

## Biztonsági hálók

A Protected jelölésű kerneleket a rendszer sosem törli. Aki egyedi kernelt telepít, megjelölheti, hogy ne kerüljön eltávolításra, de a Mint figyelmeztet, hogy ilyenkor a frissítéséről is magának kell gondoskodnia. Az éppen futó kernel mindig megmarad.

## Felzárkózás más disztribúciókhoz

Az It's FOSS megjegyezte, hogy a Fedora évek óta hasonlóan működik. A Fedora rögzített számú kernelt tart meg, és frissítéskor törli a régebbieket. Az Ubuntu az apt autoremove parancsára bízza a régi kernelek eltakarítását. A Mint megoldása mindkettőnél több beleszólást ad a felhasználónak, sorozatonkénti beállításokkal és látható előzményekkel.

## Mikor érkezik

A Mint nem mondta meg pontosan, mikor jelenik meg a funkció. Még nem világos, hogy a Linux Mint 22.3 és az LMDE jelenlegi felhasználói frissítésként kapják-e meg, vagy először a következő nagy kiadásban lesz benne. A kis lemezzel vagy szűkös /boot partícióval rendelkezőknek a sikertelen frissítések egyik leggyakoribb okát szüntetheti meg.

Erről írt még a [Phoronix](https://phoronix.com/news/Linux-Mint-July-2026).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/linux-mint-deletes-old-kernels-automatically), 2026. augusztus 10.
