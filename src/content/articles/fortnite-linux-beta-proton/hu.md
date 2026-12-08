---
title: "Bétában játszható a Fortnite Linuxon"
description: "A Windows-verzió a Protonon keresztül fut, ezt az Easy Anti-Cheat for Linux v2 tette lehetővé. SteamOS-en még nem működik."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Klasszikus 16 bites játékkonzol vezérlővel"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-hírek, játékok, linux]
date: 2026-12-02 18:45
---

A Fortnite mostantól béta formában játszható Linuxon: a Windowsos változat a Proton kompatibilitási rétegen keresztül fut. Az Epic Games ezt az Easy Anti-Cheat Linux 2-es verziójával tette lehetővé. A bétáról Joey Sneddon írt az OMG! Ubuntun 2026. december 2-án.

## Hogyan működik

Az Epic bejelentése egyértelmű: mostantól a Fortnite Windowsos változata elérhető Linuxon a Proton kompatibilitási rétegen keresztül. Natív Linux változat nincs. A játékot az Epic Games Launcherrel lehet telepíteni.

A Fortnite évekig egyáltalán nem futott Linuxon, főleg mert az Epic nem engedélyezte a csalásgátlóját Proton alatt. Az októberben bejelentett Easy Anti-Cheat for Linux v2 ezen változtat, de szigorú feltételekkel.

## Feltételek

A Secure Bootnak, a TPM 2.0-nak és az IOMMU-nak is bekapcsolva kell lennie. A Secure Boot kulcsokat a Linux disztribúciónak kell aláírnia, a felhasználó saját aláírása nem elég. A játékosoknak néhány parancsot is futtatniuk kell, amelyek egy GRUB beállítófájlt hoznak létre, hogy a kernel az Easy Anti-Cheat v2 által elvárt beállításokkal induljon. A beállítást az Epic támogatási oldalai írják le.

A feltételek célja, hogy nehezebb legyen csalni, mert így biztosítható, hogy a rendszer ismert, megbízható állapotban indult. Ez azt is jelenti, hogy sok egyedi vagy régebbi Linux rendszer nem felel meg.

## Mely rendszerek

A Bazzite, a CachyOS, a Fedora, a Nobara, az Omarchy és az Ubuntu karbantartói visszajelzést adtak az Epicnek az új csalásgátlóról. Az Ubuntu 26.04 LTS és az újabb verziók várhatóan működnek. A Bazzite másnap gyors frissítést adott ki, hogy felhasználói teljesíthessék a feltételeket.

A SteamOS a fontos kivétel. Nem támogatja az Easy Anti-Cheat v2-t, ezért a béta nem fut Steam Decken és Steam Machine-en, amíg a Valve be nem építi a támogatást, vagy meg nem egyezik az Epickel.

## Miért fontos

A Fortnite a világ egyik legtöbbet játszott játéka, és a Linuxos játék egyik legnagyobb hiányzó darabja volt. Megjelenése, még bétában és szigorú feltételekkel is, eltávolít egy gyakori okot, amiért a játékosok a Windowsnál maradtak. Más Easy Anti-Cheatet használó játékokat is arra ösztönözhet, hogy engedélyezzék Linuxon.

Erről írt még az [Epic Online Services](https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/12/fortnite-for-linux-is-now-in-beta), 2026. december 2.
