---
title: "Funkciófagyasztásba lépett az Ubuntu 26.10"
description: "A fagyasztás augusztus 20-án kezdődött, a stabil kiadás októberben jön."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-08-25 04:15
---

Az Ubuntu 26.10, kódnevén Stonking Stingray, elérte a funkciófagyasztást. Innentől a fejlesztők az októberi kiadás előtt a hibák javítására összpontosítanak, nem új funkciók hozzáadására. Az OMG! Ubuntu 2026. augusztus 25-én számolt be erről a mérföldkőről.

## Mit jelent a funkciófagyasztás

A fagyasztás 2026. augusztus 20-án lépett életbe, bár a hivatalos bejelentés a szokásosnál később jött. Ezután a nagyobb csomagfrissítésekhez és az új funkciókhoz a kiadási csapat külön engedélye, úgynevezett Feature Freeze Exception (FFE) kell. A határidő előtt a proposed sorba feltöltött változások még bekerülnek, a csak hibát javító feltöltésekhez pedig nem kell kivétel.

Paride Legovini, a Canonical mérnöke augusztus 24-én az Ubuntu fejlesztői levelezőlistáján így foglalta össze az új szakaszt: ideális esetben most már mindenki a hibajavításra koncentrál, nem arra, hogy új funkciókat juttasson be a kiadásba.

## Mi lesz a 26.10-ben

A kiadás a GNOME 51-et hozza, és még több Rust-alapú eszközt, amelyeket az Ubuntu átvett, köztük az alapvető parancssori segédprogramok Rust nyelvű újraírását. Az App Center GPU-illesztőprogram-kezelést kap. A Beállításokban új ellenőrzés mutatja, hogy a számítógép Ubuntu Certified hardver-e.

A háttérben a dbus-daemon megszűnik alapértelmezett üzenetbuszként, a helyét a gyorsabb dbus-broker veszi át. Egy hardvervezérlő rendszercsomagot snap csomaggá alakítanak.

## Kernel

A Canonical a Linux 7.2-t tervezte, de ez a kernel korán megérkezett. Az Ubuntu 26.10 így a Linux 7.3-at használhatja, akkor is, ha az októberben még csak kiadásra jelölt változat.

## Mi következik

A vizuális változásoknak, például az új háttérképeknek és a Yaru témán végzett munkának a szeptember 10-i felhasználói felület-fagyasztásig kell elkészülniük, kivételek lehetségesek. A bétát 2026. szeptember 24-re, a végleges kiadást október 15-re tervezik.

## Miért fontos

Az olyan köztes kiadásokat, mint a 26.10, kilenc hónapig támogatják, és a következő LTS, az Ubuntu 28.04 tesztterepéül szolgálnak. Az olyan változások, mint a dbus-broker és a további Rust-komponensek, valószínűleg abba az LTS-be is bekerülnek, így a 26.10 megmutatja, merre tart az Ubuntu. A felhasználók számára a fagyasztás azt jelenti, hogy a funkciók listája már nagyjából eldőlt, a hátralévő hetek a stabilitásról szólnak.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/ubuntu-2610-hits-feature-freeze), 2026. augusztus 25.
