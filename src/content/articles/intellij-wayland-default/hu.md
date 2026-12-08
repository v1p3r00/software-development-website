---
title: "Alapból natív Waylandet használ az IntelliJ 2026.1"
description: "A JetBrains Linuxon elhagyja az XWaylandet az IDE-iben."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, fejlesztőeszközök, Wayland]
date: 2026-02-04 18:45
---

A JetBrains a 2026.1-es verziótól alapértelmezetten natívan Waylanden futtatja az IntelliJ-alapú fejlesztőkörnyezeteit. Az OMG! Ubuntu 2026. február 4-én számolt be a változásról. Ez az IntelliJ IDEA-t, a PyCharmot, a WebStormot és az IntelliJ platformra épülő többi IDE-t érinti, ha Waylandet használó linuxos asztali környezetben futnak.

## Mi változik

Eddig ezek az IDE-k Wayland alatt az XWaylanden keresztül futottak, amely egy kompatibilitási réteg a régebbi X11-es alkalmazásokhoz. A 2026.1-től a JetBrains Runtime új „auto” beállítást használ az ablakkezelő eszközkészlethez. A JetBrains platformblogja szerint az indító a `-Dawt.toolkit.name=auto` kapcsolót adja át, amely a natív Wayland eszközkészletet használja, ha sikerül kapcsolódni a Wayland kijelzőhöz, különben visszavált az X11-esre. Wayland nélküli asztalokon semmi sem változik. A váltás először a 2026.1-es Early Access Program buildekben jelenik meg.

A JetBrains 2024-ben mutatta be először előzetesként a natív Wayland-támogatást. Azóta a stabilitáson, a fogd és vidd működésen és a beviteli módszerek támogatásán dolgozott. Az alapértelmezetté tétel célja, hogy több linuxos felhasználó kipróbálja ezt a módot, és jelezze a hibákat.

## Ismert korlátok

A JetBrains szerint a Wayland több technikai szempontból is alapjaiban különbözik az X11-től. Wayland alatt nem az alkalmazás, hanem az asztali környezet dönti el, hol jelenjenek meg az ablakok. Emiatt egyes ablakok és párbeszédablakok, például a Project Structure, nem feltétlenül kerülnek középre, és nem mindig a korábbi helyükön nyílnak meg. Az indítóképernyő eltűnt, mert nem lehet megbízhatóan középre igazítani. Egyes felugró ablakok, például a Search Everywhere, nem mozgathatók a főablakon kívülre, és az ablakkeretek sem mindig illeszkednek teljesen az asztali témához. A Remote Development mód egyelőre nem vált automatikusan natív Waylandre.

## Visszaváltás

Akinek gondja akad, visszatérhet az X11-es háttérhez. Az IDE-ben a Help, majd az Edit Custom VM Options menüpontban kell hozzáadni a `-Dawt.toolkit.name=XToolkit` sort, és újraindítani a programot.

Erről írt még: [JetBrains Platform Blog](https://blog.jetbrains.com/platform/2026/02/wayland-by-default-in-2026-1-eap/)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/intellij-native-wayland-support-2026-1), 2026. február 4.
