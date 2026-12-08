---
title: "A Wine 12.0-rc1 elindította a funkciófagyasztást"
description: "A stabil Wine 12.0 januárban várható. Egy nappal később a Wine-Staging 12.0-RC1 DualSense-javítással érkezett."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, játékok, nyílt forráskód]
date: 2026-12-05 06:45
---

Megjelent a Wine 12.0-rc1, az idei stabil verzió első kiadásjelöltje abból a kompatibilitási rétegből, amely windowsos programokat futtat Linuxon és macOS-en. A 2026. december 4-én bejelentett kiadás lezárja a kéthetente frissülő fejlesztői sorozatot, és elindítja a Wine éves kódbefagyasztását. A Phoronix ugyanaznap írt róla.

## Mit jelent a befagyasztás

A Wine minden évben ugyanazt a ritmust követi. Az új funkciók december elejéig kéthetente érkeznek fejlesztői kiadásokban. Ezután az első kiadásjelölt befagyasztja a kódot, és a stabil verzió megjelenéséig, általában januárig, csak hibajavításokat fogadnak el. A projekt a Wine 12.0-t 2027 januárjára várja.

## Utolsó funkciók a befagyasztás előtt

A FOSSWire összefoglalója szerint néhány változás még éppen bekerült. A GdiPlus, a sok régebbi asztali alkalmazás által használt windowsos grafikai könyvtár gyorsabb lett. A Wine már támogatja a TCP/IP torlódási értesítéseket, macOS-en pedig OpenGL-lel folyamatok között is tud renderelni.

A kiadásjelölt 15, az elmúlt két hétben javított hibát is felsorol játékokban és alkalmazásokban. A legrégebbi 2008-as, és arról szól, hogy az Anno 1503 stratégiai játékban nem szólt a háttérzene.

## Egy év Wine-fejlesztés

A teljes Wine 12.0 ciklus sokkal jobb Wayland-támogatást hoz, ami azért fontos, mert a linuxos asztali környezetek elhagyják az X11-et. Az Apple ARM64-es chipjein futó macOS támogatása már a fő kódban van. A Direct3D 12 támogatása a legfrissebb VKD3D-kóddal javul, az ARM64-es port pedig AVX-emulációt kap. További változás a jobb OpenGL-teljesítmény WoW64 alatt, abban a módban, amely 32 bites windowsos programokat futtat 64 bites rendszeren, a CEF, vagyis a sok indító által használt Chromium Embedded Framework jobb kezelése, valamint a VA-API-s hardveres videodekódolás.

## Miért fontos a Wine-on túl

A Wine az alapja a Valve Protonjának, amely a Steam Decken és más linuxos rendszereken futtatja a windowsos játékokat, valamint a macOS-es CrossOvernek. A Wine 12-ben végzett munka, különösen a Wayland és a Direct3D 12 terén, várhatóan a Proton következő nagy verziójába is bekerül. Aki segíteni szeretne, saját programjaival tesztelheti a kiadásjelöltet, és a stabil kiadás előtt jelezheti a visszalépéseket.

Erről írt még a [FOSSWire](https://fosswire.org/news/wine-120-rc1-begins-code-freeze-with-gdiplus-speedups-and-tc).

Forrás: [Phoronix](https://www.phoronix.com/news/Wine-12.0-rc1-Released), 2026. december 4.
