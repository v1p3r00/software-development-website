---
title: "GE-Proton 11-14-re váltott az Epic linuxos indítójának előzetese"
description: "Az Epic folyamatosan javítja a Games Launcher linuxos előzetesének hibáit."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, játékok]
date: 2026-12-05 11:45
---

Az Epic Games frissítette új Epic Games Launcherének linuxos előzetes változatát, amely mostantól a GE-Proton 11-14-et használja, a windowsos játékokat Linuxon futtató közösségi kompatibilitási eszköz jóval újabb kiadását. A GamingOnLinux tulajdonosa, Liam Squires-Hand 2026. december 5-én írt a változásról.

## GE-Proton 10-ről 11-re

Eddig az indító a GE-Proton 10-34-gyel futtatta a játékokat, ez 2026 márciusában jelent meg. Az indító december 4-i 0.129.0-s verziója ezt megváltoztatja. A kiadási jegyzet szerint Linuxon már a GE-Proton 11 is támogatott, és az indító a GE-Proton11-14 verziót használja. Maga a GE-Proton 11-14 néhány héttel korábban jelent meg.

Squires-Hand szerint a váltás remélhetőleg sokkal jobb kompatibilitást hoz az Epic Games Store játékaival. A felhasználóknak semmit sem kell tenniük: az indító a háttérben frissíti a kompatibilitási eszközt, és a `~/.local/share/com.epicgames.eglv2/compat/runtime` mappában tárolja. Más Proton-verziót az alkalmazásban nem lehet választani.

A GE-Protont a GloriousEggroll néven ismert fejlesztő tartja karban. A Valve Protonjára épül, és olyan javításokat és médiakodekeket ad hozzá, amelyek a hivatalos változatban nincsenek benne.

## Frissítésekkel teli hét

A linuxos előzetes 2026 októberében jelent meg, amikor az Epic az indító natív linuxos támogatását és a linuxos Fortnite felé tett lépéseket is bejelentette, frissített Easy Anti-Cheattel. Azóta az Epic gyors ütemben ad ki frissítéseket. Egyetlen hét alatt megjelent a 0.125.0-tól a 0.129.0-ig minden verzió.

A 0.128.0 két linuxos hibát javított: egy értesítésre kattintva nem állt vissza a kicsinyített indító, és a tálcamenü néha nem hozta előre az ablakot. A 0.127.0 megállítja a letöltést, ha megtelik a meghajtó, és Play offline lehetőséget ad, ha induláskor nem sikerül a bejelentkezés. A korábbi verziók javították a néha kétszer induló játékokat, és lehetővé tették, hogy a közösségi panel külön ablakba kerüljön.

## A közösség reakciója

A GamingOnLinux olvasói vitatkoztak a lépésről. Volt, aki azt kérdezte, miért szállíthatja az Epic a GE-Protont, miközben a Valve külön tartja a saját Protonját. Egy hozzászóló szerint az indító a felhasználó beleegyezése után a GitHubról tölti le a GE-Protont, nem az Epic terjeszti.

A linuxos játékosoknak nagy változás egy hivatalos indító, amely maga kezeli a kompatibilitást, hiszen korábban az Epic játékaihoz külső eszközök, például a Heroic vagy a Lutris kellettek. Az újabb Proton-alap segíthet abban, hogy több játék azonnal működjön, bár a csalásvédelmet használó címek továbbra is azon múlnak, mit engednek a fejlesztők.

A teljes változáslista az Epic [kiadási jegyzetében](https://launcher.epicgames.com/release-notes) olvasható.

Forrás: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/epic-games-launcher-preview-for-linux-adds-in-ge-proton-11-14/), 2026. december 5.
