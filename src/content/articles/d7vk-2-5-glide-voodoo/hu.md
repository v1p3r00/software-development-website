---
title: "3dfx Voodoo 4-nek adja ki magát a D7VK 2.5 a régi játékoknak"
description: "A projekt a Direct3D 3–7 hívásokat Vulkanra fordítja, és most Glide-kompatibilitási módot is kapott."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, játékok, nyílt forráskód]
date: 2026-12-06 03:45
---

A D7VK, amely régi Direct3D-s játékokat futtat a modern Vulkan grafikus API-n, elérte a 2.5-ös verziót. Az új kiadás Glide kompatibilitási módot kapott, amelyben a D7VK 3dfx Voodoo 4 videokártyaként tudja azonosítani magát, írta a Phoronix december 6-án.

## Mit csinál a D7VK

A D7VK a DXVK leágazása. A DXVK a széles körben használt réteg, amely a Direct3D 9-et, 10-et és 11-et Vulkanra fordítja a Wine és a Valve Protonja számára Linuxon. A D7VK a jóval régebbi 3-as, 5-ös, 6-os és 7-es Direct3D verziókat fedi le, amelyeket az 1990-es évek második felének és a 2000-es évek elejének windowsos játékai használtak. Ezek modern drivereken gyakran rosszul vagy egyáltalán nem futnak, Windowson és Linuxon is, ezért egy Vulkan-alapú út segít játszhatóan tartani őket. A projektet a GitHubon a WinterSnowfall fiók fejleszti.

## Miért éppen Voodoo 4

Az 1990-es évek végén a 3dfx Voodoo kártyái és Glide API-ja uralták a PC-s játékot, és sok játék külön kezelte a 3dfx hardvert. Egyes játékok ellenőrzik, milyen videokártya van a gépben, és csak bizonyos kártyáknál változtatják meg a működésüket vagy kapcsolnak be funkciókat. Egy olyan mód, amelyben a D7VK Voodoo 4-nek mondja magát, segíthet az ilyen játékoknál, amelyek különben el sem indulnának, vagy gyengébb megjelenítésre váltanának.

## Glide Vulkanon is

A Glide mód egy rokon projekthez is illeszkedik. Októberben a D7VK 2.4 mellett megjelent egy külön DXVK-leágazás, a GXVK. Ez magát a 3dfx Glide API-t valósítja meg Vulkanon, hogy a csak Glide-ot támogató játékok is fussanak Wine-nal és Protonnal. A GamingOnLinux szerint a GXVK még korai prototípus állapotban van, de a Diablo II már fut vele.

## Érett projekt

A D7VK gyorsan fejlődött. Az 1.0-s verzió éles használatra késznek számított Direct3D 7-hez, a későbbi kiadások Direct3D 5 és Direct3D 3 támogatást, valamint akár kétszeres vagy nagyobb teljesítményjavulást hoztak. Az októberi 2.4-es verzióval a projekt karbantartási módba lépett. Ez a kiadás a D7VK-t a legfrissebb DXVK-kódra alapozta, megtartotta a képarányt a kép nyújtásakor, és egy régi módot adott, amely csak 4:3-as és 5:4-es felbontásokat jelent az olyan játékoknak, mint az Earth 2150. Hibákat is javított a Re-Voltban, a 3DMark 2000-ben és a H.E.D.Z-ben.

A projekt és kiadásai a [GitHubon](https://github.com/WinterSnowfall/d7vk/releases) érhetők el.

Forrás: [Phoronix](https://www.phoronix.com/news/D7VK-2.5-Released), 2026. december 6.
