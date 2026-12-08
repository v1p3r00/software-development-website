---
title: "Alapból GPU-val rajzolnak a JetBrains IDE-k Waylanden"
description: "A 2026.3-as verzió Vulkan-renderelést kapcsol be az IntelliJ IDEA-ban, a PyCharmban és a többi IDE-ben natív Wayland alatt."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, fejlesztés, asztali környezet]
date: 2026-11-30 06:45
---

A JetBrains alapértelmezetté tette a GPU-gyorsított megjelenítést fejlesztőkörnyezeteiben, köztük az IntelliJ IDEA-ban és a PyCharmban, ha azok natívan Waylanden futnak. A változás a 2026.3-as verzióval érkezik, és a Vulkan grafikus API-t használja. A hírről Joey Sneddon írt az OMG! Ubuntun 2026. november 30-án.

## Mi változik

A 2024-es első natív Wayland előzetes buildek óta a JetBrains IDE-k Waylanden a processzorral rajzolták a felületet. A 2026.3-tól helyette a Vulkant használják, ha a videokártya és a meghajtók támogatják. A JetBrains szerint ez csökkenti a késlekedést görgetéskor, gépeléskor és ablakátméretezéskor, főleg tört skálázásnál, és az energiafogyasztást is mérsékelheti.

Az OMG! Ubuntu nem közöl mérési számokat, és megjegyzi, hogy a javulás a GPU-tól, a meghajtótól, az asztali környezettől és a terheléstől függ. A változás nem érinti az X11-en vagy XWaylanden futó IDE-ket.

## Miért fontos ez Ubuntun

Az Ubuntu alapértelmezésben Waylandet használ, és a 26.04-es verziótól a GNOME asztalnak már nincs X11 munkamenete. Ez az Ubuntut használó fejlesztők számára fontosabbá teszi a jó natív Wayland támogatást. A Vulkant támogató hardverrel rendelkezők frissítés után automatikusan megkapják az új megjelenítést.

## Ismert hibák

A natív Wayland buildekben még gondok vannak a színes emojikkal és a skálázott kijelzőkön elmosódott betűkkel, a JetBrains szerint a javítások úton vannak. Egyes rendszereken magas lehet a GPU-terhelés, erről a JetBrains támogatási cikket is közölt. A Remote Development még nem támogatja a Vulkant, a JetBrains egy közelgő hibajavító frissítésben pótolja.

## Hogyan kapcsolható ki

Aki gondba ütközik, kikapcsolhatja a Vulkant. Az IDE-ben a Help, majd az Edit Custom VM Options menüpontban kell hozzáadni a `-Dsun.java2d.vulkan=false` sort, és újraindítani. Az IDE továbbra is natívan fut Waylanden, de visszatér a szoftveres megjelenítéshez, ami visszahozhatja azt a késlekedést, amelyet a változás orvosolni akart.

## Háttér

A JetBrains IDE-k Javára épülnek, és grafikus rétegük Linuxon sokáig az X11-hez kötődött. A natív Wayland, és most a Vulkan megjelenítés felé tett lépés része annak a többéves munkának, amely korszerűsíti futásukat a Linux asztalokon. Ubuntun az IDE-k a Snap Store-ból telepíthetők, a verzió a Help, majd az About menüpontban ellenőrizhető.

Erről írt még a [JetBrains](https://blog.jetbrains.com/platform/2026/11/vulkan-rendering-is-now-the-default-on-linux-wayland/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/jetbrains-gpu-rendering-on-wayland), 2026. november 30.
