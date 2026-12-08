---
title: "AMD NPU-használatot is mér a Resources 1.10 Linuxon"
description: "A Ryzen AI terhelése a CPU és GPU adatai mellett látszik."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, nyílt forráskód, AMD]
date: 2026-02-01 18:15
---

A Resources, a nyílt forráskódú rendszerfigyelő, amely a 26.04-es verziótól az Ubuntu alapértelmezett eszköze lesz, mostantól az AMD Ryzen chipekben lévő neurális feldolgozóegységek működését is mutatja. Az OMG! Ubuntu 2026. február 1-jén arról írt, hogy a Resources 1.10 valós idejű NPU-figyelést hoz, és változik a memóriahasználat kijelzése, az alkalmazások felismerése és az akadálymentesség is.

## NPU-figyelés

Sok újabb AMD Ryzen laptopprocesszorban van NPU, egy külön egység az AI-feladatok hatékony futtatására. Linuxon eddig kevés mód volt annak ellenőrzésére, használja-e valami. A Resources 1.10 az AMD XDNA illesztőprogramján keresztül olvassa ki az NPU statisztikáit, és valós időben mutatja őket, ugyanúgy, mint a processzor, a memória és a videókártya grafikonjait. Ehhez 6.14-es vagy újabb Linux-kernel és frissített AMD NPU-firmware kell.

## Memória és alkalmazásfelismerés

A folyamatonkénti memóriahasználat mostantól a VmRSS, vagyis a ténylegesen memóriában lévő terület alapján jelenik meg. A számok nagyobbnak tűnnek, mint korábban, de az OMG! Ubuntu szerint pontosabbak. A Resources mostantól felismeri az appimaged által kezelt AppImage-alkalmazásokat, a Portable eszközzel kezelt programokat és az LXC hídhálózati csatolóit is. A keresőmezőben függőleges vonallal egyszerre több folyamatnévre is lehet keresni.

## Akadálymentesség és teljesítmény

Az oszlopneveket mostantól a képernyőolvasók is felolvassák, és javult a billentyűzetes navigáció az Alkalmazások és a Folyamatok nézetben. Az adatokat gyűjtő segédfolyamat kevesebb processzoridőt használ, és hibakereséshez naplózás is bekapcsolható.

## Beszerzés

A Resources Rust nyelven, GTK4-gyel és libadwaitával készül, fejlesztése a GitHubon, a nokyan fiók alatt folyik. Az Ubuntu 26.04 LTS-ben előre telepítve lesz, ott a GNOME rendszerfigyelőt váltja. A korábbi Ubuntu-verziók és más disztribúciók felhasználói a Flathubról telepíthetik a frissítést.

Erről írt még: [Resources 1.10 kiadási jegyzetek](https://github.com/nokyan/resources/releases/tag/v1.10.0)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/resources-amd-npu-monitoring-linux), 2026. február 1.
