---
title: "Nem hivatalos port: átlag 59,8 fps-sel fut a Super Mario Odyssey egy módosított PS4 Prón"
description: "Egy rajongói projekt emulátor nélkül viszi át a Switch játékát a Sony konzoljára. A sebességadat a fejlesztő saját, 47 perces méréséből származik."
cover: "/images/library/lib-gaming-switch-2/cover.webp"
coverAlt: "Nintendo Switch 2 konzol"
coverCredit: "Fotó: Kyu3a / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo_Switch_2_-_1.jpg"
tags: [it-hírek, gaming, modding]
date: 2026-12-31 07:19
image: /articles/super-mario-odyssey-ps4-pro/share-hu.jpg
---

Közel 60 képkockát ér el másodpercenként a Super Mario Odyssey nem hivatalos, rajongói portja egy módosított PlayStation 4 Prón. A ShiroKlein és iHaiDeeZ néven ismert fejlesztő 2026. december 29-én adta ki a 0.08-as verziót, a Notebookcheck egy nappal később számolt be róla.

A szám a fejlesztő saját naplójából származik. Egy 47 perces játékmenetben 59,8 fps volt az átlag, és a 2814 másodpercből 31-ben esett a sebesség 55 fps alá. Független mérésről nincs hír. A projektnek nincs köze sem a Nintendóhoz, sem a Sonyhoz, és kész, letölthető játékot sem ad.

## Hogyan kerül egy switches játék PS4-re

A projekt leírása szerint nincs benne emulátor. Egy emulátor játék közben utánozná a Switchet. Itt viszont a játék ARM processzorra írt programkódját egy PC-n előre C nyelvre fordítják, majd abból készül a PS4 Jaguar magjain futó program.

A Switchre írt grafikus parancsokat a Vulkan és a RADV játssza vissza. Az utóbbi az AMD grafikus chipjeinek nyílt forráskódú, Linuxról ismert meghajtója. A fényeket és az anyagokat számoló kis programok, a shaderek szintén előre, a PC-n készülnek el.

A játék 1600x900-as vagy 1280x720-as felbontásban fut, ezt nagyítja fel 1080p-re, igény szerint az AMD FSR 1 segítségével. A számított köztes képeket beszúró képkocka-generálás kísérleti, és alapból ki van kapcsolva.

## Ami nem működik

Hiányzik a rezgés, az amiibo-támogatás és minden online funkció. Más kérdések még nyitottak:

- **Egyetlen konzol.** A portot csak egy PS4 Prón próbálták ki, Boost Mode-ban. Az eredeti PS4-en nem tesztelték, a zsúfolt jelenetekben ott lassabb futás várható.
- **Metro Kingdom.** Ez a városi pálya a játék legnehezebben futó része. A régebbi verziók itt 45 fps körül jártak, az új verzió javulását pedig eddig csak PC-n mérték.
- **Stabilitás.** A fejlesztő a 0.04-es verzió óta 12 naplózott játékmenetet említ összeomlás nélkül, összesen nagyjából négy órát. Egy hosszú játéknál ez rövid próba.
- **Két játékos.** A mód megvan, de konzolon még nem próbálták.

## Csak forráskód

A tárhelyen a projekt forráskódja található, a Nintendo programkódja, grafikái és kulcsai nem. Aki használni szeretné, annak meg kell vennie a játékot, a saját példányából kell dolgoznia, és egy PC-n magának kell összeállítania a csomagot. A konzolt is módosítani kell, hogy a Sony által nem jóváhagyott programokat futtasson.

A Notebookcheck arra is felhívja a figyelmet, hogy a projektet el is távolíttathatják. Decemberben egy másik projekttel ez meg is történt: a Take-Two levetette a GitHubról a [GTA VI nem hivatalos PC-s változatát](/hu/articles/take-two-gta-6-pc-port-takedown/). A [Super Mario Galaxy 2 nem hivatalos PC-portja](/hu/articles/super-mario-galaxy-2-pc-port/) ugyanahhoz a hullámhoz tartozik, amelyben emulálás helyett lefordítják a konzolos játékokat.

## Mit jelent ez neked

A legtöbb játékosnak ez műszaki bemutató. A Super Mario Odysseyt továbbra is Switchen a legegyszerűbb jogszerűen játszani. Bánj óvatosan az ismeretlen forrásból származó, kész változatot ígérő fájlokkal, mert maga a projekt ilyet nem ad ki. A munka leginkább fejlesztőknek érdekes, hiszen megmutatja, meddig lehet eljutni egy 2016-os konzolon a kód előzetes fordításával.

Forrás: [Notebookcheck](https://www.notebookcheck.net/Super-Mario-Odyssey-hits-59-8-fps-on-a-modded-PS4-Pro.1492133.0.html)
