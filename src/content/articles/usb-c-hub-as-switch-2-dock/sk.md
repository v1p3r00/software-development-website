---
title: "Preflashovaný USB-C hub funguje ako dok pre Nintendo Switch 2"
description: "Nozomi prinútil hub dokončiť DisplayPort handshake pre TV režim. HDR bolo vyblednuté a VRR nefungovalo."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, reverzné inžinierstvo, hry]
date: 2026-11-12 17:15
---

Blog Nozomi opisuje, ako sa obyčajný USB-C hub po prepísaní firmvéru zmenil na funkčný dok pre Nintendo Switch 2. O triku informoval Hackaday 12. novembra 2026 v článku s podpisom Al Williams.

## Prečo bežný hub nefunguje

Nozomi cestuje so Switchom 2 a oficiálny dok je na nosenie priveľký. Malé USB-C huby s výstupom HDMI alebo DisplayPort by boli prirodzenou náhradou, no s konzolou hneď nefungujú. Podľa Hackaday hub nefunguje, aspoň nie bez trochy hackovania.

## Hľadanie chýbajúceho kroku

Prvé testy ukázali, že veľa už fungovalo. Hub Switch nabíjal, takže dohoda cez USB Power Delivery bola v poriadku. Sledovač protokolu ukázal, že prebehla aj inicializácia DisplayPortu. Chýbal vlastný protokol Nintenda, dodatočné overenie, ktoré konzola očakáva od svojho doku pred prepnutím do režimu TV.

Po nahratí upraveného firmvéru hub toto overenie zvládol a Switch 2 prešiel do režimu TV. Záplata bola potrebná aj pre ďalší čip v hube. Hackaday neuvádza výrobcu ani model hubu a overenie podrobne neopisuje.

## HDR a zvyšné problémy

Spočiatku obraz v HDR pôsobil vyblednuto, čo podľa domnienky na blogu Nozomi spôsobil nesúlad farebného priestoru. Ďalšie nahratie firmvéru vynútilo správne farebné označenie pre HDR na televízore. Podľa komentára čitateľa platí táto oprava pre výstup HDMI, nie pre výstup DisplayPort, pre ktorý záplata HDR zatiaľ neexistuje. Premenlivá obnovovacia frekvencia nefunguje.

Podrobnosti sú v príspevku na blogu Nozomi. Podľa Hackaday autori článku kód záplaty nenašli, no čitateľ odkázal na projekt switch2-hub-patcher na GitHube.

## Prečo na tom záleží

Výrobcovia konzol často viažu príslušenstvo na vlastný hardvér pomocou proprietárnych kontrol. Takéto projekty ukazujú, že prekážkou môže byť krátke overenie a nie skutočné rozdiely v hardvéri, a cestovateľom dávajú ľahšiu možnosť. Prepisovanie firmvéru hubu je však riskantné a pri chybe môže zariadenie znefunkčniť.

Písali o tom aj [blog Nozomi](https://blog.nozomi.space/posts/sw2_dock/).

Zdroj: [Hackaday](https://hackaday.com/2026/11/12/usb-c-hub-or-nintendo-switch-2-dock-relax-its-both/), 12. novembra 2026
