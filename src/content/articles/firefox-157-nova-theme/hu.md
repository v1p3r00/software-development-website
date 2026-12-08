---
title: "Alapértelmezett lett a Nova téma a Firefox 157-ben"
description: "Az új külső kerekebb vezérlőket és pasztell színátmeneteket hoz, Linuxon ez külön bekapcsolható."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, nyílt forráskód, web]
date: 2026-09-28 14:15
---

A Mozilla kiadta a Firefox 157-et, amelyben a Nova lett az alapértelmezett téma. A cég szerint ez a böngésző évek óta legnagyobb vizuális megújulása. A Nova kerekebbé teszi a felületet és lágy színátmeneteket ad hozzá, a kompakt mód pedig hivatalos opcióként tér vissza. Az OMG! Ubuntu 2026. szeptember 28-án számolt be a kiadásról.

## Mit változtat a Nova

A Nova a legtöbb felületi elem sarkát lekerekíti: a lapokét, a menükét, a címsorét, a felugró ablakokét, az oldalsávét, a keresőmezőkét és az információs sávokét. Windowson és macOS-en finom pasztell színátmeneteket is ad az ablakkerethez. Linuxon ezeket külön kell bekapcsolni. Az OMG! Ubuntu szerint a végleges dizájn visszafogottabb a korábbi terveknél, és az azokon látható lebegő szigetek közötti hézagok nem kerültek be.

Akik a régi kinézetet szeretik, egyelőre az about:config oldalon a `browser.nova.enabled` értékét `false`-ra állíthatják. Újraindítás nem kell.

## Visszatér a kompakt mód

A kompakt mód, amely csökkenti az eszköztárak és lapok magasságát, támogatott opcióként tér vissza. Egy új automatikus beállítás akkor kapcsolja be, amikor a Firefox szerint indokolt. A Mozilla szerint hasznos kisebb képernyőkön és osztott képernyős elrendezésben. A Mozilla korábbi verziókban elrejtette a kompakt módot, ami sok kis laptopot használót bosszantott.

## További változások

A Firefox 157 figyelmeztetést mutat a Beállításokban és az oldalinformációs panelen, ha az SSLKEYLOGFILE környezeti változóval titkosítási kulcsokat rögzítenek, ami felfedheti a forgalmat. A Firefox Suggest több európai országban megjelenik a címsorban, és a Beállítások, Keresés pontban kikapcsolható. Az új lap gomb mindig látható, és van egy új ikon az összes lap listázásához. Az Amazon már nem beépített keresőmotor.

A WebRTC videohívások ahol lehet, hardveres AV1 dekódolást használnak. A Tab billentyű most a cím- és keresőmezőre viszi a fókuszt, az alert, confirm és prompt ablakok követik az oldal témáját, és támogatott a `overscroll-behavior: chain` CSS érték. A kiadás több biztonsági javítást is tartalmaz.

## Hogyan lehet hozzájutni

A Firefox 157 szeptember 28-án jelent meg a Mozilla szerverein, a frissítések szeptember 29-től érték el a Windows, macOS és Linux felhasználókat. Ubuntun a Firefox Snap csomagként érkezik, és automatikusan frissül a Snap Store-ból. Ha a böngésző fut, egy asztali értesítés jelzi, amikor a frissítés telepíthető.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/firefox-157-released-nova-theme), 2026. szeptember 28.
