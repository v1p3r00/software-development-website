---
title: "M5Stack CoreP4X je vývojová súprava s dotykovým displejom za 59 dolárov"
description: "Doska je určená na projekty inteligentnej domácnosti a IoT."
cover: "/images/library/lib-maker-solder/cover.webp"
coverAlt: "Elektronický pracovný stôl so spájkovacou stanicou"
coverCredit: "Foto: Windell Oskay from Sunnyvale, CA, USA / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg"
tags: [it-správy, maker, elektronika]
date: 2026-12-07 08:45
---

Čínsky výrobca modulárnych vývojových dosiek M5Stack predstavil CoreP4X, kompaktnú vývojovú súpravu s 2,64-palcovou dotykovou obrazovkou za 59 dolárov. Súprava je určená na projekty inteligentnej domácnosti a IoT, napríklad ako malý ovládací panel na stenu, informoval Notebookcheck 7. decembra.

## Čo je vnútri

CoreP4X je postavená na čipe ESP32-P4 od Espressifu vo verzii ESP32-P4NRW32X. Podľa stránky obchodu M5Stack má dve 32-bitové jadrá RISC-V s taktom 400 MHz a úsporné jadro s taktom 40 MHz. Doska má 16 MB flash a 32 MB PSRAM.

Štvorcový 2,64-palcový LCD displej má rozlíšenie 480 x 480 pixelov a je pripojený cez MIPI-DSI. Dotyková vrstva rozpozná až päť bodov naraz. Displej sedí v hliníkovom ráme frézovanom na CNC. Celá jednotka meria 54 x 54 x 23,5 mm a váži 51,7 g.

## Pripojenie

ESP32-P4 nemá zabudované bezdrôtové rádio, takže Wi-Fi zabezpečuje voliteľný prídavný modul s ESP32-C6, ktorý sa predáva samostatne. Káblový Ethernet 10/100 Mb/s funguje hneď. Sú tu tri porty USB, dva USB-C a jeden USB-A, slot na microSD, port typu Grove a zbernica M5-Bus pre rozširujúce dosky. Dvojlinkový konektor MIPI-CSI umožňuje pripojiť kameru, tá však v balení nie je.

Súprava je dobre vybavená pre hlasový alebo ovládací panel. Má zvukový kodek, 1 W reproduktor a dva mikrofóny s potlačením ozveny. Zabudovaný je aj 6-osový snímač pohybu, hodiny reálneho času a infračervený vysielač a prijímač, ktorým možno ovládať televízory alebo klimatizácie.

## Napájanie a softvér

CoreP4X sa napája z USB, z 3,7 V batérie alebo z rozširujúcej dosky na M5-Bus. M5Stack poskytuje dokumentáciu pre Arduino, framework ESP-IDF od Espressifu a vlastné nástroje UiFlow. Notebookcheck zdôrazňuje, že doska po softvérovej stránke nie je hotový systém, takže používatelia si softvér musia nainštalovať a nastaviť sami.

Pre bastličov, ktorí si stavajú vlastné panely Home Assistant alebo zariadenia IoT, CoreP4X spája obrazovku, zvuk, snímače a káblovú sieť v jednej malej krabičke. Je už dostupná v obchode M5Stack.

Pozrite si [stránku v obchode M5Stack](https://shop.m5stack.com/products/m5stack-corep4x-dev-kit-with-2-64-inch-display-esp32-p4).

Zdroj: [Notebookcheck](https://www.notebookcheck.net/CoreP4X-Compact-59-Dev-Kit-with-Touchscreen-launches-for-Smart-Home-and-IoT-Projects.1470415.0.html), 7. decembra 2026
