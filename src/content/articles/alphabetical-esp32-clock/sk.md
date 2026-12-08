---
title: "ESP32 poháňa hodiny s číslami v abecednom poradí"
description: "Upravené hodiny z IKEA majú krokové motory, Hallove snímače a čas cez NTP."
cover: "/images/library/lib-maker-arduino/cover.webp"
coverAlt: "Rozširujúce dosky naskladané na doske Arduino"
coverCredit: "Foto: Kushagra Keshari / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Multiple_shields_stacked_on_an_Arduino_board.jpg"
tags: [it-správy, maker, elektronika]
date: 2026-12-07 03:15
---

Torsten Martinsen, člen hackerspace Hal9k v dánskom Aalborgu, postavil nástenné hodiny, na ktorých čísla nejdú od 1 do 12, ale v abecednom poradí. Nápad vzišiel z internetového mému a Hackaday o projekte napísal 6. decembra. Podľa článku bolo len otázkou času, kedy sa takéto hodiny dostanú z digitálneho sveta do fyzického.

## Dánska abeceda, nie anglická

Čísla sú zoradené podľa dánskych názvov čísel od jeden do dvanásť. Kto nehovorí po dánsky, tomu poradie pripadá náhodné. Hodinová ručička prechádza týmto abecedným poradím, minútová a sekundová ručička však obiehajú ciferník bežným spôsobom.

## Z puzdra IKEA hodiny s ESP32

Základom sú hodiny IKEA PLUTTIS, ktoré sa už nepredávajú. Martinsen ako podobný model odporúča TALLSPARV. Z originálu ponechal len puzdro a ručičky. Analógový strojček nahradil digitálny pohon riadený mikrokontrolérom ESP32.

Každá ručička má vlastný krokový motor. Prvé 10 mm motory boli príliš slabé, preto prešiel na 20 mm. Gumové remene s 3D tlačenými kladkami príliš preklzovali, takže finálna verzia používa kúpené plastové ozubené kolesá a závitovkové prevody. Každé koleso je pripevnené na 3D tlačené koliesko, ktoré sa otáča v guľôčkovom ložisku, a takzvané crush ribs rebrá zaisťujú pevné spojenie ložiska s ručičkou. Magnet v každom disku spína Hallov senzor SS49E, podľa ktorého hodiny nájdu východiskovú polohu ručičiek. Pohon hodinovej ručičky používa druhé ozubené koleso, aby hodiny neboli príliš hlboké.

## Softvér

Hodiny dostávajú presný čas cez WiFi zo servera SNTP. Malá webová stránka umožňuje ručné ovládanie a OLED displej ukazuje IP adresu. Martinsen navrhol diely v build123d, CAD knižnici pre Python.

Na [stránke Hal9k](https://www.hal9k.dk/alphaclock/) sú krátke videá hľadania východiskovej polohy a zmeny hodiny. Kód a CAD súbory sú na [GitHube](https://github.com/bullestock/alphaclock/), takže si vlastnú verziu môže postaviť ktokoľvek, aj s číslami zoradenými podľa iného jazyka.

Zdroj: [Hackaday](https://hackaday.com/2026/12/06/running-a-clock-alphabetically/), 6. decembra 2026
