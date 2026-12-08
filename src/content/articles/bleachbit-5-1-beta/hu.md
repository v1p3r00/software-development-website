---
title: "Sütikezelőt és szakértői módot kapott a BleachBit 5.1 bétája"
description: "A tisztítóprogram több böngészőt is támogat."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, nyílt forráskód, adatvédelem]
date: 2026-02-20 01:45
---

A BleachBit, a lemezterület felszabadítására és a használati nyomok törlésére szolgáló nyílt forráskódú eszköz, kiadta 5.1.0-s verziójának bétáját sütikezelővel és új szakértői móddal. Az OMG! Ubuntu 2026. február 19-én számolt be a bétáról. Windowsra és Linuxra is van belőle build, hivatalos csomagokkal Ubuntu 25.10-hez és Fedora 43-hoz.

## Sütikezelő

Az új sütikezelővel a felhasználó kiválaszthatja, mely sütiket tartsa meg a BleachBit a Chromium- és Firefox-alapú böngészők takarításakor. Így néhány kiválasztott oldalon bejelentkezve maradhat, a többit pedig törölheti. A funkció a HTTP és HTTPS sütikkel működik. A localStorage adatait még nem kezeli ugyanígy, de ezek a fájlok a megtartási listával védhetők.

## Szakértői mód

A szakértői mód új kapcsoló a Beállításokban. Ha ki van kapcsolva, egyes takarítási lehetőségeket csak előnézetben lehet megnézni, futtatni nem, és az egyéni törlési útvonalak le vannak tiltva. A kiadási közlemény szerint ez egy szélesebb körű biztonsági fejlesztés és erősebb védőkorlátok része.

## Több takarító és új nevek

A BleachBit 5.1 már a Zen böngészőt és a Chromium Flatpak változatait, köztük az ungoogled Chromiumot is tudja takarítani. A LibreOffice legutóbbi dokumentumainak listáját is törölheti, a dokumentumokhoz nem nyúl. A Chromiumhoz a Network Persistent State, DawnCache, GrShaderCache, GraphiteDawnCache és Code Cache adattípusokat adja hozzá. A Sync lehetőség takarítása mostantól figyelmeztet, hogy a webalkalmazások is törlődnek.

Az "Overwrite free space" új neve "wipe empty space", a "whitelist" pedig "allowlist" lett. A régi parancssori kapcsolók és takarító-azonosítók továbbra is működnek. Egyes felugró párbeszédablakokat információs sávok váltanak, és egy megszakított törlés után a BleachBit a következő indításkor felajánlja a megmaradt ideiglenes fájlok eltávolítását.

Linuxon a béta fstrim-támogatást ad a partíciók törléséhez, javítja a pacman gyorsítótár takarítását, elrejti a pacman és Snap takarítókat azokon a rendszereken, amelyek nem használják őket, és javítja a KDE 6 staterc fájljainak takarítását. Javít egy hibát is, amely miatt egy fájl megsemmisítése olyan adatokat is tönkretehetett, amelyek ugyanarra a tartalomra mutató hard linkeken keresztül még elérhetők voltak.

## Figyelmeztetés a bétához

A projekt egyértelművé teszi, hogy tesztszoftverről van szó. A közlemény szerint a béta hibás lesz, és törölhet olyat, amit a felhasználó nem kért, vagy nem törölheti azt, amit kért. Akik rendszeres takarításra használják a BleachBitet, érdemes megvárniuk a stabil 5.1-es kiadást.
Erről írt még: [BleachBit](https://www.bleachbit.org/news/bleachbit-510-beta)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/bleachbit-beta-cookie-manager-expert-mode), 2026. február 20.
