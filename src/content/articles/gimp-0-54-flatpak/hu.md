---
title: "Flatpakként fut az 1996-os GIMP 0.54"
description: "balooii fejlesztő a GTK előtti változatot 64 bites, Waylandes Linux-asztalokra csomagolta."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt forráskód, technikatörténet]
date: 2026-06-29 01:15
---

Egy 1996-os GIMP-verzió mostantól modern linuxos asztali gépre is telepíthető. Az OMG! Ubuntu 2026. június 29-én arról írt, hogy a balooii néven ismert fejlesztő Flatpak csomagba tette a GIMP 0.54-et, a szabad képszerkesztő egyik korai előzetes változatát. A csomag 64 bites, Wayland alatt futó Linux rendszereken működik.

## A nyílt forrás történetének egy darabja

A GIMP 0.54 1996-ban jelent meg, két évvel az 1998-as 1.0-s verzió előtt. Felülete a Motifra épült, amely akkoriban nem volt nyílt forrású eszközkészlet. A GIMP projekt saját történeti oldala szerint a Motif lehetetlenné tette, hogy a programot hatékonyan sok felhasználóhoz juttassák el.

Ebből a gondból született a Linux egyik legnagyobb hatású szoftvere. Peter Mattis, a UC Berkeley hallgatója és a GIMP egyik alapítója, a Motifot egy kifejezetten a programhoz írt új eszközkészlettel váltotta ki: ez lett a GTK, vagyis a GIMP Toolkit. 1997-ben a GTK lett a GNOME asztali környezet alapja, és ma is a két fő linuxos alkalmazás-eszközkészlet egyike.

A 0.54-es verziónak a Linux kultúrájában is helye van. Az OMG! Ubuntu szerint Larry Ewing ebben a GIMP-verzióban, egérrel rajzolta meg az eredeti Tux pingvint, a Linux kabalafiguráját.

## Mi működik és mi nem

A Flatpak a jelek szerint a legkorábbi GIMP-verzió, amelynek forráskódja még ma is lefordítható. Már volt benne bővítményrendszer, bár az OMG! Ubuntu megjegyzi, hogy a Motif-felület sok korai közreműködőt elriasztott.

Mai mércével használható szerkesztőt senki ne várjon. A csomag hibás bétaverzió. Nincsenek benne rétegek, az effektek a vásznon jobb kattintással érhetők el, a szövegeszközhöz pedig régi X11 betűkészletek kellhetnek. Wilber, a GIMP kabalafigurája is hiányzik, mert csak később jelent meg. Az OMG! Ubuntu szerint a program nosztalgiára vagy retró grafikára való, komoly munkára nem. A csomag készítője tréfásan úgy fogalmazott, hogy azt a két embert célozza, akit ez érdekel.

## Telepítés

Ez közösségi projekt, nem hivatalos GIMP-kiadás. A Flatpak fájl balooii oldalán található a GNOME GitLab szerverén. Ubuntun szükség esetén telepíteni kell a Flatpakot, majd futtatni a `flatpak install --user gimp-0.54.1-10.flatpak` parancsot. Ha a szövegeszköz nem működik, az `xfonts-base` csomag telepítése segíthet.

A karbantartó később további korabeli bővítményeket és oktatóanyagokat tervez. A projektnek saját weboldala is van a GNOME GitLab Pages szolgáltatásán.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/gimp-1996-flatpak), 2026. június 29.
