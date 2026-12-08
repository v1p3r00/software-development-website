---
title: "Átflashelt USB-C hub működik Nintendo Switch 2 dokkolóként"
description: "Nozomi elérte, hogy a hub elvégezze a dokkoló DisplayPort-kézfogását a TV-módhoz. A HDR fakó lett, a VRR nem működött."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, visszafejtés, játékok]
date: 2026-11-12 17:15
---

Egy Nozomi néven ismert blogger a firmware újraírásával egy hétköznapi USB-C hubból működő Nintendo Switch 2 dokkolót csinált. A trükkről Al Williams írt a Hackadayn 2026. november 12-én.

## Miért nem működik egy sima hub

Nozomi Switch 2-vel utazik, és a hivatalos dokkolót túl nagynak találta a cipeléshez. Kézenfekvő pótlás lenne egy HDMI- vagy DisplayPort-kimenetes kis USB-C hub, de ezek alapból nem működnek a konzollal. A Hackaday szavaival a hub nem működik, legalábbis egy kis hackelés nélkül.

## A hiányzó lépés nyomában

Az első tesztek szerint sok minden már működött. A hub töltötte a Switch-et, tehát az USB Power Delivery egyeztetés rendben volt. Egy protokollfigyelő azt mutatta, hogy a DisplayPort inicializálása is lezajlott. A Nintendo saját protokollja hiányzott, egy plusz kézfogás, amelyet a konzol a saját dokkolójától vár, mielőtt tévés módba vált.

A módosított firmware-rel flashelt hub elvégezte ezt a kézfogást, és a Switch 2 tévés módba váltott. A hub egy másik chipjéhez is javítás kellett. A Hackaday nem nevezi meg a hub gyártóját vagy típusát, és a kézfogást sem részletezi.

## HDR és a maradék gondok

Először a HDR-kép fakónak tűnt, amit Nozomi eltérő színtérnek tulajdonított. Egy újabb flashelés kikényszerítette a megfelelő színcímkét a tévés HDR-hez. Egy olvasói hozzászólás szerint ez a javítás a hub HDMI-kimenetére vonatkozik, a DisplayPort-kimenetre nem, ahhoz még nincs HDR-javítás. A változó képfrissítés nem működik.

A részletek Nozomi blogbejegyzésében olvashatók. A Hackaday szerint a cikk szerzői nem találták a javítás kódját, de egy olvasó belinkelt egy switch2-hub-patcher nevű GitHub-projektet.

## Miért fontos

A konzolgyártók gyakran saját ellenőrzésekkel kötik a kiegészítőket a saját hardverükhöz. Az ilyen munkák megmutatják, hogy a korlát néha csak egy rövid kézfogás, nem valódi hardveres különbség, és könnyebb megoldást adnak az utazóknak. Egy hub firmware-ének flashelése viszont kockázatos, és ha valami félresikerül, használhatatlanná teheti az eszközt.

Erről írt még [Nozomi blogja](https://blog.nozomi.space/posts/sw2_dock/).

Forrás: [Hackaday](https://hackaday.com/2026/11/12/usb-c-hub-or-nintendo-switch-2-dock-relax-its-both/), 2026. november 12.
