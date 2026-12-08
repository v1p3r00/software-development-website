---
title: "Kipróbálható a Linux Mint 27 bétája, jobb Wayland-támogatással"
description: "Az Ubuntu 26.04 LTS-re és a Linux 7.0-ra épül. A stabil kiadás karácsony körül jön."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-11-27 00:45
---

Megjelent a Linux Mint 27 "Adrien" bétája tesztelésre, új telepítővel, Cinnamon 6.8 asztallal, teljesen támogatott Waylanddel és több új alkalmazással. A kiadásról Joey Sneddon írt az OMG! Ubuntun 2026. november 26-án. A végleges változat karácsony körül érkezik.

## Az alap

A Mint 27 az Ubuntu 26.04 LTS-re épül, és 2031-ig kap hosszú távú támogatást. Linux 7.0 kernellel érkezik, a Linux 7.3 hamarosan az Ubuntu hardvertámogatási (HWE) frissítéseivel jön. A fő kiadás a Cinnamon 6.8, emellett Xfce 4.20 és MATE 1.26 változat is van.

## Új telepítő

A Mint az Ubuntu régi Ubiquity telepítőjét az LMDE, a Mint Debian-alapú kiadásának élő telepítőjére cseréli. A cikk figyelmeztet, hogy egyszerű kettős rendszerindítás még nincs, így aki a Windowst is meg akarja tartani, annak kézzel kell particionálnia.

## Cinnamon 6.8 és Wayland

A Cinnamon 6.8 monitoronként külön háttérképet tud, támogatja az egy az egyben követő touchpad-gesztusokat, a hálózati kisalkalmazásban csoportosítja a WireGuard és VPN kapcsolatokat, támogatja az IBus és Fcitx5 beviteli módokat, és billentyűzetkiosztás-nézőt kapott. A Wayland már nem kísérleti, hanem teljesen támogatott, de a cikk szerint még nem hibátlan és nem is alapértelmezett. Clement Lefebvre projektvezető egyelőre az X11-et hagyja alapértelmezettnek. A képernyőzárat és a képernyőkímélőt Waylandhez újraírták.

## Új alkalmazások

A Mint saját XApps családja több eszközzel bővül: a Velocitty lesz az alapértelmezett terminál, a Superlight rendszerfigyelő, az Unfold archívumkezelő (egyelőre fogd és vidd nélkül), a Xepub pedig e-könyv-olvasó. Új naptáralkalmazás kezel helyi és online naptárakat, a képernyőkép-készítőt újraírták. A Nemo fájlkezelő F7-re előnézeti panelt és gépelés közben szűrő interaktív keresést kapott. A Rendszeradminisztráció eszköz felhasználói fiókokat szerkeszt, környezeti változókat állít és kerneleket kezel. Visszatér a hibernálás egy alvási módok panellel, ha a swap legalább akkora, mint a RAM.

## Kipróbálás

A béta képfájlok a Mint tükrszerverein érhetők el, a hibákat a projekt GitHubos mint27-beta hibakövetőjébe lehet bejelenteni. Mint minden béta, tesztelésre való, nem fő gépre.

Erről írt még a [Linux Mint blog](https://blog.linuxmint.com/?p=5120).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/linux-mint-27-beta-download), 2026. november 26.
