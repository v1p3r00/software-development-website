---
title: "Qt6-ra vált és Waylanden is automatikusan gépel a KeePassXC 2.8"
description: "A jelszókezelő ujjlenyomatos feloldást is kapott."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, biztonság, nyílt forráskód]
date: 2026-10-22 20:45
---

2026. október 21-én megjelent a KeePassXC 2.8.0, a nyílt forráskódú jelszókezelő nagy frissítése. A felület most Qt6-ot használ, az automatikus kitöltés végre működik Waylanden, és az új Quick Unlock funkcióval Linuxon ujjlenyomattal is be lehet lépni. Az OMG! Ubuntu egy nappal később régóta várt újdonságokként írt róluk.

## Automatikus kitöltés Waylanden

Az automatikus kitöltés (auto-type) billentyűleütéseket szimulálva írja be a felhasználónevet és a jelszót egy másik programba. Ez a KeePassXC egyik legtöbbet használt funkciója, de Linuxon eddig csak X11 alatt működött. A Wayland, amely ma a legtöbb disztribúció alapértelmezett megjelenítő rendszere, biztonsági okokból elszigeteli egymástól a programokat, így az egyik nem küldhet egyszerűen billentyűleütést a másiknak. Az OMG! Ubuntu szerint ezért ezt nem volt könnyű megoldani.

A KeePassXC 2.8 ezt az XDG Desktop Portals segítségével oldja meg, ez a Wayland-programok szabványos módja arra, hogy extra engedélyt kérjenek a rendszertől. Az AppImage-változat ahol lehet, a `systemd-run` parancsot használja, hogy az automatikus kitöltés GNOME és KDE alatt is működjön.

## Qt6 és ujjlenyomatos feloldás

A fő felületet Qt5-ről Qt6-ra portolták. Az OMG! Ubuntu szerint a KeePassXC kinézete és működése nem változott látványosan, bár nagy felbontású képernyőn élesebb lehet a szöveg.

A Quick Unlock lehetővé teszi, hogy a felhasználók a PolKiten keresztül ujjlenyomattal oldják fel az adatbázist, így nem kell minden munkamenetben újra beírni a mesterjelszót.

## További változások

- adatbázisok megnyitása távoli helyekről, például WebDAV-ról
- kísérleti AppImage Arm64 (Aarch64) rendszerekre
- testre szabható billentyűparancsok
- RSA, ECDSA és Ed25519 SSH-kulcsok létrehozása
- a Proton Pass importáló már a Wi-Fi-bejegyzéseket és az SSH-kulcsokat is kezeli
- javítás a két processzormagnál kevesebbel rendelkező gépeken előforduló lefagyásokra

A kiadás további hibajavításokat és biztonsági javításokat is tartalmaz, ezeket a [kiadási bejelentés](https://keepassxc.org/blog/2026-10-21-2.8.0-released/) sorolja fel.

## Telepítés

A KeePassXC elérhető a hivatalos letöltési oldalról, a projekt Ubuntus PPA-jából és a Flathubról, a csapat szerint a PPA és a Flathub változat teljes támogatást kap. Snap csomagot is karbantartanak, de azt nem támogatják teljesen, és a homokozó miatt inkább a Flatpakot ajánlják.

A Waylandre váltott linuxos felhasználóknak az automatikus kitöltés gyakran a fő ok volt, hogy megtartsanak egy X11-es munkamenetet. A 2.8-cal ez az ok megszűnt.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/keepassxc-2-8-auto-type-wayland), 2026. október 22.
