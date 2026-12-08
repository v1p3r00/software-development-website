---
title: "Softvérové rádio beží na doske ESP32-P4"
description: "Projekt spája dotykovú dosku Waveshare s RTL-SDR a ESP32-C5 na príjem."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Domáci elektronický pracovný stôl s nástrojmi a súčiastkami"
coverCredit: "Foto: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-správy, maker, elektronika]
date: 2026-12-07 10:45
---

Bastlič známy ako thefatmoop postavil softvérovo definovaný rádiový prijímač (SDR) okolo dosky s mikrokontrolérom ESP32-P4. Projekt rf-scope-p4-c5 mení dotykový panel Waveshare na malý rádiový skener s vodopádovým zobrazením a demodulátormi. Jenny List o ňom písala na Hackaday 6. decembra.

https://www.youtube.com/watch?v=DcC7IONO_wA

## Ako je zostavený

SDR robí väčšinu rádiovej práce v softvéri. Jednoduchý rádiový vstup premieňa rádiové signály na digitálne vzorky a počítač ich filtruje a dekóduje. Týmto počítačom býva zvyčajne PC alebo jednodoskový počítač ako Raspberry Pi. Tu je to ESP32-P4, mikrokontrolér od Espressifu s dostatočným výkonom na ovládanie dotykovej obrazovky.

Ako upozorňuje Hackaday, P4 nie je vstupným dielom SDR, takže potrebuje externé rádio. Projekt používa ako rádiový vstup adaptér Nooelec RTL-SDR. ESP32-C5, ďalší čip Espressif s Wi-Fi, beží s firmvérom SDR a zabezpečuje spojenie medzi rádiom a doskou s displejom. Podľa Hackaday nie je jasné, či by fungovali aj iné dosky RTL-SDR.

## Čo dokáže

Na dotykovej obrazovke je vodopádové zobrazenie, teda posúvajúci sa graf sily signálu podľa frekvencie a času, ktorým používatelia SDR hľadajú vysielania. Analógové demodulátory umožňujú počúvať analógové vysielanie a zabudované dekodéry spracúvajú rôzne digitálne signály. Projekt obsahuje aj rozhranie pre agentov AI a kryt na 3D tlač.

Návrh stavia na viacerých existujúcich open source projektoch. Kód je zverejnený na GitHube, takže si ho môžu postaviť aj iní alebo ho prispôsobiť iným doskám.

## Prečo je to zaujímavé

Lacné adaptéry RTL-SDR, pôvodne určené na príjem televízie, už roky robia rádiové experimenty dostupnými. Keď softvérovú časť namiesto PC spúšťa mikrokontrolér, zostava je menšia, lacnejšia a prenosnejšia. Ručný skener postavený z dotykovej dosky a adaptéra sa dá vziať von aj bez notebooku.

Ukazuje to aj to, aké výkonné sa mikrokontroléry stali. ESP32-P4 patrí k novšej generácii čipov, ktoré zvládnu grafiku a spracovanie signálu v reálnom čase, na čo kedysi bol potrebný celý počítač.

Pozrite si [kód rf-scope-p4-c5 na GitHube](https://github.com/thefatmoop/rf-scope-p4-c5).

Zdroj: [Hackaday](https://hackaday.com/2026/12/06/sdr-software-running-on-a-microcontroller/), 7. decembra 2026
