---
title: "Egyes PPA-khoz is lehet hibát bejelenteni a Launchpadon"
description: "A személyes csomagtárolók saját hibakövetőt kaptak."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, fejlesztés]
date: 2026-10-26 01:45
---

A Launchpad, a Canonical Ubuntu-fejlesztési platformja, mostantól lehetővé teszi, hogy a felhasználók személyes csomagtárolókhoz (PPA-khoz) jelentsenek be hibát. Eddig a PPA-ból telepített program hibáját csak az Ubuntu saját tárolójában lévő csomaghoz lehetett bejelenteni. A változást İlker Emre Koç, a Canonical munkatársa jelentette be az [Ubuntu Discourse fórumán](https://discourse.ubuntu.com/t/bug-tracking-for-ppas-is-now-available-in-launchpad/90034), az OMG! Ubuntu 2026. október 25-én írt róla.

## Mi az a PPA

A PPA egy szoftvertároló, amelyet egy fejlesztő vagy csapat a Launchpadon tart fenn. Az Ubuntu-felhasználók azért adnak hozzá PPA-kat, hogy újabb programverziókat, tesztkiadásokat vagy a hivatalos tárolóban egyáltalán nem szereplő szoftvert kapjanak. A PPA-kat széles körben használják a grafikus driverektől az asztali alkalmazásokig, de nem mindig az eredeti projekt üzemelteti őket. Különböző PPA-k ugyanannak a programnak különböző verzióit is kínálhatják.

## Hogyan működik most a hibakövetés

A fejlesztők és a felhasználók a PPA Launchpad-oldalán a „View bugs” lehetőséget választják. Egy bejelentés vonatkozhat:

- az egész PPA-ra
- egyetlen forráscsomagra benne
- egy adott Ubuntu-verzióhoz készült csomagra

A bejelentés példát is hoz. Egy felhasználó egy tesztelő PPA-ból telepíti egy szövegszerkesztő újabb verzióját, és az összeomlik. Eddig a hibát csak az Ubuntu tárolójában lévő szerkesztőhöz lehetett bejelenteni, ami tévesen azt sugallta, hogy a tárolóbeli verzió hibás. Most a hiba ahhoz a PPA-hoz kerül, ahonnan a hibás csomag származik.

## Miért fontos

A változás azokhoz juttatja a hibákat, akik a csomagot valóban elkészítették. Az OMG! Ubuntu szerint ez csökkenti a hibák osztályozásának és javításának terhét az Ubuntu fejlesztőinél és csomagolóinál, akiknek korábban olyan verziókról szóló bejelentéseket kellett szétválogatniuk, amelyeket nem ők adtak ki. A PPA-k karbantartói is rendes helyet kapnak a bejelentések gyűjtésére, nem kell e-mailre vagy külső hibakövetőkre hagyatkozniuk.

## Egyéb Launchpad-változások

A cikk két másik tervet is említ. A Launchpad munkatervezésre szolgáló blueprints funkcióját az Ubuntu 27.10 ciklusának végén megszüntetik, mert kevesen használják. A Canonical emellett egy modern, célzottan fordításra készült platformot is fontolgat a Launchpadra építve, a mostani fordítóeszközök helyett.

A Launchpad 2004-es indulása óta az Ubuntu központi fejlesztési platformja, a hivatalos tároló csomagjai és több ezer PPA is itt készül. A PPA-k dokumentációja az [Ubuntu dokumentációs oldalán](https://ubuntu.com/docs/launchpad/user/reference/packaging/ppas/ppa/) érhető el.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/launchpad-ppa-dedicated-bug-tracker), 2026. október 26.
