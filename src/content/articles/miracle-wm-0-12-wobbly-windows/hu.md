---
title: "Visszahozza a Compiz-féle hullámzó ablakokat a Miracle-wm 0.12"
description: "A Mir-alapú Wayland-kompozitor választható bővítményt kapott, amely csempézett és lebegő ablakokon is működik."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, asztali környezet, nyílt forráskód]
date: 2026-12-01 01:15
---

A Miracle-wm 0.12, a Canonical Mir könyvtárára épülő csempéző Wayland kompozitor, opcionális bővítményt kapott a rugalmasan himbálózó ablakokhoz. Ezt a hatást a Compiz tette híressé a Linux asztalokon a 2000-es évek végén. A kiadásról Joey Sneddon írt az OMG! Ubuntun 2026. november 30-án.

## Visszatérnek a himbálózó ablakok

A hatás csempézett és lebegő ablakokon is működik. Nincs beépítve: a bővítményt külön kell telepíteni, és az asztal beállítófájljában kell bekapcsolni. OpenGL ES 3.2-t támogató grafikus hardver is kell hozzá. Matthew Kosarek, a Miracle-wm fejlesztője elmagyarázta, hogy ez azért lehetséges, mert a Miracle lehetővé teszi, hogy Rust bővítmények ablakonként állítsanak be geometriai shadereket.

Kosarek egy bemutatót is feltett a hatásról a YouTube-ra:

https://www.youtube.com/watch?v=c5sAJ_fNkFg

## További változások

Az ablakok átméretezése most kicsit simább. A Miracle-wm ezt úgy éri el, hogy átméretezi az eredményt, amíg az alkalmazások el nem jutnak a következő képkockáig. A teljes képernyős ablakokon már nincs keret, a munkaterületek mozgatása kevésbé hibás, és javították a snap csomag egy hibáját is, amely miatt az indítási alkalmazások nem indultak el bejelentkezéskor.

A változáslista a szokásosnál rövidebb. Az OMG! Ubuntu szerint ez személyes elfoglaltságok miatt van így, és a következő hónapokban több munka várható. Kosarek a Canonicalnál dolgozik, a Miracle-wm-et szabadidejében fejleszti.

## A Miracle-wm-ről

A Miracle-wm az i3 és a Sway szellemében készült csempéző ablakkezelő, de nem a wlroots, hanem a Mir alapjaira épül. Bővítményrendszere, amellyel Rustban írt bővítmények megváltoztathatják az egyes ablakok kirajzolását, teszi lehetővé az olyan hatásokat, mint a himbálózó ablakok, magának a kompozitornak a módosítása nélkül.

## Hogyan lehet kipróbálni

Ubuntun a Miracle-wm snapként telepíthető a `sudo snap install miracle-wm --classic` paranccsal, vagy a projekt PPA-jából Ubuntu 26.04 LTS-re. A beállítások a `~/.config/miracle-wm.yaml` fájlba kerülnek. Ha bejelentkezés után semmi nem töltődik be, a Super, Shift és E billentyűkkel ki lehet jelentkezni.

A himbálózó ablakok bővítménye a [GitHubon](https://github.com/miracle-wm-org/wobbly-windows-plugin) érhető el.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/miracle-wm-adds-support-for-wobbly-windows), 2026. december 1.
