---
title: "Výskumníci sprístupnili meranie vzdialenosti cez wifi na lacnom ESP32-C3"
description: "Prednáška na 40C3 ukazuje, ako prečítať nanosekundové časové značky wifi, ktoré uzavretý firmvér skrýva. Kód je verejne dostupný."
cover: "/images/library/lib-maker-solder/cover.webp"
coverAlt: "Elektronický pracovný stôl so spájkovacou stanicou"
coverCredit: "Foto: Windell Oskay from Sunnyvale, CA, USA / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg"
tags: [it-správy, reverse-engineering, wifi, bezpečnosť]
date: 2026-12-29 07:04
image: /articles/esp32-c3-wifi-distance-40c3/share-sk.jpg
---

Bezpečnostní výskumníci našli spôsob, ako čítať presné časové značky wifi v čipe ESP32-C3. Tento lacný čip používajú mnohé zariadenia pre inteligentnú domácnosť aj amatérske projekty. Prácu predstavujú Daniel von Kirschten a maxdos v prvý deň 40. Chaos Communication Congress (40C3), informuje Hackaday 28. decembra 2026. Pomocou takýchto značiek vedia dve zariadenia odhadnúť, ako ďaleko sú od seba.

## Ako wifi meria vzdialenosť

Rádiové vlny sa šíria rýchlosťou svetla, za jednu nanosekundu prejdú asi 30 centimetrov. Ak dve zariadenia presne zaznamenajú odoslanie a prijatie správy, z času prenosu sa dá vypočítať vzdialenosť.

Wifi má na to štandardnú funkciu Fine Timing Measurement, skrátene FTM. Jedno zariadenie pošle správu s časovou značkou a druhé odpovie vlastnou. Na ESP32-C3 robí výpočet firmvér výrobcu. Vývojár dostane odhad vzdialenosti, no pôvodné časové údaje zostávajú skryté v uzavretom softvéri.

## Čo sa tímu podarilo

Tím spätnou analýzou zisťuje, ako softvér wifi pracuje s časom. Podľa odborného článku čip vytvára presné značky aj pri bežných wifi rámcoch, nielen pri správach FTM. Výsledkom je rozšírenie, ktoré tieto údaje sprístupní akémukoľvek programu.

Vývojári tak môžu merania filtrovať po svojom, vkladať do správ vlastný obsah a pridať kryptografické overenie. Hackaday spomína aj určovanie polohy v budovách, pri ktorom ten istý signál zachytáva viac prijímačov na známych miestach.

Článok s názvom „Timestamps Unchained“ vyšiel na konferencii ACM WiSec '26 v júli 2026. Medzi autormi sú výskumníci z Technickej univerzity v Mníchove.

## Ukážka na kongrese

Tím predvádza systém, ktorý sa odomkne, keď je nablízku správne zariadenie. Podobne funguje odomykanie počítača hodinkami Apple Watch. Obe strany majú dokázať, kto sú a že sa naozaj nachádzajú blízko.

Vzdialenosť je dôležitá, lebo jednoduché bezdrôtové kľúče sa dajú oklamať prenosom ich signálu na väčšiu diaľku. Nameraný čas sa falšuje ťažšie, pretože obchádzkou signál dorazí neskôr.

## Presnosť a obmedzenia

Rozlíšenie jednej nanosekundy zodpovedá asi 30 centimetrom. Je to veľkosť jedného kroku v údajoch a neznamená, že každý výsledok je takto presný. Článok je opatrnejší: pri priamej viditeľnosti považuje za možné rozhodovanie s presnosťou rádovo na metre. Steny, ľudia a odrazy meranie sťažujú.

Softvér je výskumný kód. Jeho opis označuje niektoré skripty za chaotické a sériová komunikácia nie je úplne spoľahlivá. V ukážke môže trvať až 30 sekúnd, kým sa väčšia vzdialenosť prejaví v grafe. Na vyskúšanie potrebujete aspoň dve dosky ESP32-C3.

## Čo bude ďalej

Podľa Hackaday sa výskum rozširuje na ďalšie čipy vrátane súčiastok Broadcom, ktoré sú vo väčšine telefónov s Androidom. Ak sa to podarí, telefóny by sa mohli zapojiť bez ďalšieho hardvéru. Termín nie je známy.

## Čo to znamená pre vašu firmu

Nič nemusíte narýchlo aktualizovať. Práca odkrýva skrytú funkciu a neopisuje útok na vaše zariadenia. Zaujímavá je pre vás, ak vyvíjate prístupové systémy, sledovanie majetku alebo inteligentné zariadenia, lebo dosky sú lacné a kód si môžete prezrieť.

Skutočný dverový zámok na tejto ukážke nestavajte. Blízkosť berte ako jeden z viacerých signálov, ponechajte druhé overenie, napríklad PIN, a testujte priamo v budove, kde bude systém slúžiť.

Zdroje: [Hackaday](https://hackaday.com/2026/12/28/40c3-liberating-distance-measurement-on-the-esp32-c3/), [Technická univerzita v Mníchove](https://www.sec.in.tum.de/i20/publications/timestamps-unchained-toward-secure-distance-bounding-on-commodity-wi-fi-hardware), [kód projektu](https://github.com/tum-itsec/timestamps-unchained)
