---
title: "C-Portify: nyílt készlet, amellyel USB-C-re cserélheted a régi, szögletes USB-B portot"
description: "Pasi Lassila apró áramköri lapja a régi USB-B csatlakozó helyére kerül. A tervek szabadon használhatók, a cseréhez viszont forrasztópáka és türelem kell."
cover: "/images/library/lib-maker-arduino/cover.webp"
coverAlt: "Arduino lapra rakott bővítőpanelek"
coverCredit: "Fotó: Kushagra Keshari / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Multiple_shields_stacked_on_an_Arduino_board.jpg"
tags: [it-hírek, maker, usb-c, open-hardware]
date: 2026-12-27 07:06
image: /articles/c-portify-usb-b-to-usb-c/share-hu.jpg
---

Sok régebbi eszközön még USB-B port van, az a majdnem négyzet alakú csatlakozó, amelyet nyomtatókon, hangkártyákon és fejlesztőlapokon láthatsz. A finn Pasi Lassila nyílt projektje, a C-Portify ezt cseréli USB-C-re. A tervek a GitHubon érhetők el, ahol a projekt eddig nagyjából 400 csillagot kapott. A lapot a PCBWay közösségi oldalán 2026 januárjában tették közzé.

A készlet olyan USB-B csatlakozókhoz való, amelyeknek a lábai átmennek az áramköri lapon. Az eredeti alkatrész helyére kerül, így nem áll ki semmi, mint egy átalakító dugónál.

## Mi van a készletben

A terv két kis áramköri lapból áll. A fő lap 15,3 x 16,3 mm-es, vastagsága a szokásos 1,6 mm. Az 1,2 mm-es előlap a nagyobb USB-B nyílás miatt maradó rést takarja el. Az előlapot el is hagyhatod.

A fő lapra mindössze három alkatrészt kell forrasztani:

- egy USB-C csatlakozót
- két 5,1 kiloohmos ellenállást

Az ellenállásoknak fontos feladatuk van. USB-C-nél ezek jelzik a túloldali töltőnek vagy számítógépnek, hogy eszköz csatlakozik, és áramot kér. Azok az olcsó kütyük, amelyekből kihagyják őket, gyakran nem működnek mindkét végén USB-C-s kábellel.

## Hogyan zajlik a csere

Először a készletet szereled össze. A csatlakozó és az ellenállások után az előlap következik, majd a két lapot összetartó forrasztások.

Ezután ki kell venni a régi USB-B csatlakozót, és meg kell tisztítani a furatait az óntól. A leírás azt javasolja, hogy az új lapnak először csak az egyik oldalsó furatát forraszd be. Így ellenőrizheted és igazíthatod a helyzetét, mielőtt a többivel végzel. A lap két oldalán ívek vannak, ezek maradhatnak, de szűk helyen le is vághatod őket.

Az ilyen javításoknál általában a régi csatlakozó kiszedése a legnehezebb, mert a fémlábai sok hőt vonnak el. Ha erőlteted, a rézréteg is leszakadhat a lapról.

## Hol szerezheted be

A lapokat megrendelheted a PCBWaytől, vagy elküldheted a gyártási fájlokat egy másik gyártónak. Lassila összeszerelhető készletet és kész darabot is kínál, de csak az EU-ban, e-mailes megkereséssel. Árat a GitHub-oldal nem ad meg.

A projekt Creative Commons licencű, a GitHubon CC BY-SA 4.0 szerepel. Módosíthatod, sőt a saját változatodat el is adhatod, ha megnevezed a szerzőt, és ugyanilyen feltételekkel osztod meg.

## Mit jelent ez neked

Az új porttól nem lesz gyorsabb az eszköz, az USB-sebessége a régi marad. A csere értelme az, hogy mindenhez elég egyféle kábel.

A dokumentációban nincsenek elektromos határértékek és kipróbált eszközök sem. Először valami olcsó készüléken próbáld ki, bekapcsolás előtt multiméterrel keress rövidzárlatot, és számolj azzal, hogy a szétszedés a garanciába kerülhet. Ha nem forrasztasz, egy USB-B és USB-C végű kábel szétszedés nélkül is megoldja ugyanezt.

Források: [GitHub](https://github.com/1c3d1v3r/C-Portify), [PCBWay](https://www.pcbway.com/project/shareproject/C_Portify_USB_B_to_USB_C_conversion_kit_7428d869.html)
