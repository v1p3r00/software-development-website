---
title: "DLSS-t és képkocka-generálást ad a Mirror's Edge-hez egy mod"
description: "softsoundd modder az Unreal Engine 3-as játékba építette be a funkciókat."
cover: "/images/library/lib-modding-case/cover.webp"
coverAlt: "Két casemodder egyedi számítógépet épít egy kiállításon"
coverCredit: "Fotó: D-Kuru / Wikimedia Commons, CC BY-SA 3.0 at"
coverSource: "https://commons.wikimedia.org/wiki/File:Case_modding-case_modders_-_gamescom_2009_PNr%C2%B00146.JPG"
tags: [it-hírek, játékok, modding, grafika]
date: 2026-07-30 01:15
---

Egy új rajongói mod Nvidia DLSS-t, DLAA-t és DLSS Frame Generationt ad a Mirror's Edge-hez, amely egyiket sem támogatta soha. A DSOGaming 2026. július 30-án arról írt, hogy a softsoundd nevű modder munkája a teljesítményt és a képminőséget is javítja a 2008-as parkour játékban.

## Milyen problémát old meg

A Mirror's Edge-et a DICE fejlesztette, és az Electronic Arts adta ki 2008-ban. Unreal Engine 3 motoron fut, Direct3D 9-et használ. Fő élsimítási lehetősége az MSAA, amely a sokszögek széleit simítja, de a finom részletek vibrálásának nagy részét nem kezeli. A DSOGaming szerint még a 8x MSAA is látható recés széleket hagy 4K-ban. Ez egy olyan játékban számít, amely tiszta, világos fehér épületeiről ismert, ahol minden lépcsőzetes él feltűnik.

## Hogyan működik a mod

A mod három Nvidia technológiát ad hozzá:

- A DLSS Super Resolution alacsonyabb felbontáson rendereli a játékot, és egy MI-modellel skálázza fel, ami növeli a képkockasebességet.
- A DLAA ugyanezt az MI-modellt natív felbontáson, kizárólag élsimításra használja, a legjobb képminőségért.
- A DLSS Frame Generation MI által generált képkockákat illeszt a renderelt képkockák közé, így a mozgás simábbnak látszik.

A Generation Amiga szerint a mod egy testre szabott RTX Remix futtatókörnyezet NGX-áteresztő változatát használja. Az RTX Remix az Nvidia eszközkészlete régebbi DirectX 8-as és 9-es játékok modolásához. Itt csak az a képessége kell, hogy beépüljön a játék renderelésébe, a megvilágítást nem cseréli path tracingre. A telepítés annyi, hogy a mellékelt fájlokat a játék Binaries mappájába kell másolni.

A DLSS-hez Nvidia GeForce RTX videokártya kell. A DLSS Frame Generation csak az RTX 40-es és RTX 50-es sorozaton működik.

## Más játékok

A készítő szerint a módszer más, Direct3D 9-et használó Unreal Engine 3-as játékokkal is működhet. A DSOGaming lehetséges jelöltként a Batman: Arkham Cityt, a BioShock Infinite-et és a Mass Effect játékokat említette. Ha ez beigazolódik, a módszer modern képrekonstrukciót hozhat a 2000-es évek végének és a 2010-es évek elejének sok játékába.

## Mozgalmas év a Mirror's Edge modok számára

Nem ez az első modern frissítés a játékhoz 2026-ban. Márciusban egy másik RTX Remix mod path tracinget adott a Mirror's Edge-hez. A DLSS mod könnyebb utat választ: megtartja az eredeti látványt, és csak a képminőséget és a képkockasebességet javítja.

## Miért fontos

A Mirror's Edge már most is jól fut a mai hardveren, így a fő nyereség nem a sebesség, hanem a tisztább kép, főleg nagy felbontáson. Az EA 2016-ban kiadta a folytatást, a Mirror's Edge Catalystot, de az eredeti játék nem kapott hivatalos felújítást. A rajongói modok az egyetlen módja annak, hogy a játékosok modern szintre hozzák.

Erről írt még a [Generation Amiga](https://www.generationamiga.com/2026/08/01/new-mod-brings-nvidia-dlss-and-dlaa-to-mirrors-edge/).

Forrás: [DSOGaming](https://www.dsogaming.com/news/new-mod-adds-dlss-dlaa-dlss-frame-generation-to-mirrors-edge/), 2026. július 29.
