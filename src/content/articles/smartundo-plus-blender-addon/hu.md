---
title: "Csak a kijelölt objektumok változásait vonja vissza a SmartUndo+ Blender-bővítmény"
description: "A kiegészítő a Blender lineáris visszavonási listáján kívül működik."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Mérnök 3D modellen dolgozik a számítógépnél"
coverCredit: "Fotó: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-hírek, kreatív eszközök, 3D-grafika, Blender]
date: 2026-12-06 00:45
---

Új fizetős Blender-bővítmény jelent meg SmartUndo+ néven, amely megváltoztatja a visszavonás működését a 3D-programban. A teljes, közös előzmény helyett egy külön billentyűparancs, a Ctrl+Alt+Z csak az aktuális környezethez tartozó módosításokat vonja vissza, például a kijelölt objektumét, a kurzor alatti node-fáét vagy egyetlen animációs görbéét. A BlenderNation 2026. december 7-én közölte a megjelenést.

## Miért hasznos a szűkített visszavonás

A Blender alapértelmezett visszavonása lineáris. Ha valaki elmozdít egy objektumot, módosít egy anyagot, majd egy másik modellen szobrászkodik, az első objektum visszaállításához mindent vissza kell vonnia, amit utána csinált. A SmartUndo+ ezt külön sávokkal oldja meg. A BlenderNation bejegyzése szerint a Ctrl+Alt+Z a visszavonást az adott környezetre szűkíti.

A működés szerkesztőnként eltér. Edit módban a geometriai változtatásokat vonja vissza. Sculpt módban egyetlen ecsetvonást töröl. A Node Editorban a kurzor alatti node-fát állítja vissza, a háló közben változatlan marad. A Graph Editorban egyetlen F-Curve csatornát vonja vissza. Ha több objektum van kijelölve, együtt lépnek vissza, de mindegyik a saját sávján.

A bővítmény nem írja felül a beépített rendszert. A bejegyzés szerint a megszokott Ctrl+Z érintetlen marad.

## Mit követ

A bejelentés funkciólistája szerint a SmartUndo+ követi a transzformációkat, a modifiereket, a constrainteket, az objektumadatokat, a shape keyeket, a pose bone-okat, az egyéni tulajdonságokat, a shadereket, a geometry nodes-t, a compositort, az animációt, a drivereket és a hálógeometriát. Előzménypanelt ad az N oldalsávban, pie menüt a Ctrl+Alt+Y kombinációra, valamint elnevezett mentési pontokat, amelyek a .blend fájlban tárolódnak, így később is megmaradnak.

Vannak hiányosságai. A szimulációs gyorsítótárakat, a részecskéket, a ruhát, a folyadékokat és a grease pencilt még nem követi. Blender 5.0 vagy újabb kell hozzá. A YouTube-on egy [bemutatóvideó](https://www.youtube.com/watch?v=o5-8mAYSyPs) mutatja működés közben.

## Ár és elérhetőség

A SmartUndo+ a Superhive Marketen kapható, három licenccel: személyes használatra 25 dollár, kis stúdiónak 89 dollár, stúdiónak 249 dollár. A bejegyzést a BlenderNation szerzője, kunemann írta.

Azoknak, akik gyakran dolgoznak egyszerre több objektumon vagy node-beállításon, ez módot ad egy hiba javítására anélkül, hogy a későbbi munka elveszne. Hogy nagy jelenetekben mennyire bírja, az akkor derül ki, amikor többen kipróbálják éles munkában.

Forrás: [BlenderNation](https://www.blendernation.com/2026/12/07/smartundo-undo-only-whats-selected/), 2026. december 7.
