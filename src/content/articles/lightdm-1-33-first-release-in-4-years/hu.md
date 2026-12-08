---
title: "Négy év után új kiadást kapott a LightDM"
description: "Az új karbantartók 1.33.0-s verziója Qt 6-támogatást hoz, a Qt 5 továbbra is működik."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, asztali környezet, nyílt forráskód]
date: 2026-08-12 19:45
---

Négy év után új kiadást kapott a LightDM, a Linux egyik legelterjedtebb bejelentkező képernyője. Az 1.33.0-s verzió 2026 augusztusában jelent meg új karbantartókkal, az OMG! Ubuntu augusztus 12-én írt róla. A projektet mostantól a közösség viszi, nem a Canonical.

## Visszatérés hosszú szünet után

A LightDM egy kijelzőkezelő, vagyis az a program, amely a grafikus bejelentkező képernyőt mutatja és elindítja az asztali munkamenetet. A Canonicalnál született, és az Ubuntu bejelentkezéskezelője volt a Unity korszakában, mielőtt az Ubuntu átállt a GDM-re. Sok más rendszer azonban megtartotta. A Linux Mint 2017 óta használja a saját slick-greeterével együtt, és több Fedora változat és Ubuntu ízesítés is erre épül.

Az előző kiadás 2022-ben jelent meg. Robert Ancell, az eredeti karbantartó gyakorlatilag karbantartatlannak nevezte a projektet. A javítások felhalmozódtak, a disztribúcióknak saját javításokat kellett fenntartaniuk.

## Új karbantartók, új szabályok

A LightDM-et mostantól Joshua Peisach és Neal Gompa tartja karban, utóbbi a Fedora régi közreműködője. A váltással a projekt közösségi kezelésbe került, és a közreműködőknek már nem kell aláírniuk a Canonical közreműködői licencszerződését. Ez a követelmény korábban elriasztott néhány külső fejlesztőt a javítások beküldésétől.

## Mit hoz az 1.33.0

Az OMG! Ubuntu felzárkózó kiadásnak nevezi az 1.33.0-t. Fő újdonsága a Qt 6 támogatása, ami a Qt eszközkészlet jelenlegi verziójára épülő asztalok és bejelentkező felületek, például a KDE-alapú rendszerek számára fontos. A Qt 5 támogatása megmarad. A kiadás többi része az évek alatt felgyűlt hibajavításokat dolgozza le. A karbantartók nem várnak a kompatibilitást törő változásokat, így a disztribúciók a beállításaik átdolgozása nélkül frissíthetnek.

## Miért fontos

A bejelentkezéskezelő kicsi, de kritikus része egy asztali rendszernek. Egy karbantartatlan példány kockázattá válik, ahogy a könyvtárak továbblépnek és biztonsági hibák jelennek meg. Aktív karbantartókkal és Qt 6 támogatással a LightDM gyakorlati választás maradhat az olyan disztribúcióknak, mint a Linux Mint, amelyek nem akarnak GDM-re vagy SDDM-re váltani. A csomagok már megjelennek a disztribúciókban, az Arch Linux például felvette az új Qt 6-os könyvtárat.

Erről írt még az [Ubuntu Discourse](https://discourse.ubuntu.com/t/lightdm-1-33-0-released/85962).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/lightdm-new-release-new-maintainers), 2026. augusztus 12.
