---
title: "A usb-rea a rögzített USB-forgalomból drivervázat készít"
description: "Emir Mrkaljević eszköze megjelölt műveletekkel rögzíti az USB-forgalmat, és jelentést, Python-drivervázat és Wireshark-dissectort ad."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, visszafejtés, nyílt forráskód]
date: 2026-11-15 17:15
---

Egy új, nyílt forrású parancssori eszköz, az usb-rea megkönnyítené az USB-eszközök visszafejtését: a rögzített forgalomból jelentést, Python driver-vázat és Wireshark-dissectort készít. Az eszközről Elliot Williams írt a Hackadayn 2026. november 15-én.

## Milyen problémát old meg

Sok USB-s kütyühöz, például RGB-vezérlőkhöz, processzorhűtőkhöz és gamer egerekhez csak Windowsos vagy macOS-es gyártói alkalmazás jár. Ahhoz, hogy Linuxon is működjenek, valakinek ki kell derítenie, mit küld az alkalmazás az eszköznek. Ez általában USB-forgalom rögzítését, hexadecimális adatok bámulását és találgatást jelent arról, melyik bájt mit csinál.

## Hogyan működik

Az Emir Mrkaljević által írt usb-rea a Linux usbmon modulján keresztül rögzíti az USB-forgalmat. A felhasználó elindít egy rögzítést, például az `usb-rea capture start -o lamp.pcapng` paranccsal, majd a szokott módon használja a gyártói alkalmazást. Közben az `usb-rea mark` paranccsal jegyzeteket fűz hozzá, például hogy pirosra váltotta a színt, így a későbbi elemzés tudja, melyik csomag melyik művelethez tartozik.

A rögzítésből az eszköz háromféle dolgot készít: összefoglaló Markdown-jelentést, Python driver-vázat egy csereillesztőprogram elindításához, és Lua-dissectort a Wiresharkhoz, hogy a forgalom ott olvasható legyen. Egy keresőparancs megnézi, szerepel-e már az eszköz gyártói és termékazonosítója az adatbázisában. A bejegyzések többsége eddig processzorhűtő, RGB-vezérlő és más periféria. Az eszközhöz MCP-fájl is tartozik, így a munka MI-asszisztenseknek is átadható.

## Korlátok

A Hackaday egyértelműen fogalmaz: az usb-rea nem csodaszer, amely feltámasztja az elhagyott perifériákat. A gyártó szoftverének a rögzítés alatt futnia kell, így egy olyan eszköz, amelynek alkalmazása már nem működik, így nem elemezhető. A hozzászólásokban a szerző azt írta, hogy érdekli a CAN-busz támogatása, de nincs hozzá hardvere és tesztfelvétele.

## Miért fontos

A jobb eszközök csökkentik a belépési küszöböt azoknak, akik működőképesen akarják tartani a hardvert, miután a gyártó elvesztette iránta az érdeklődést. A rögzítéstől a driver-vázig tartó strukturált munkafolyamat több eszköznek hozhat közösségi Linux-támogatást.

Erről írt még az [usb-rea a GitHubon](https://github.com/emirmrkaljevic/usb-rea/tree/main).

Forrás: [Hackaday](https://hackaday.com/2026/11/15/reverse-engineer-that-usb-device-in-style/), 2026. november 15.
