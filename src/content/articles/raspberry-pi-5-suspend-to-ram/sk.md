---
title: "Raspberry Pi 5, CM5 a Pi 500 dostávajú režim spánku do RAM v predbežnej verzii"
description: "S beta jadrom a prepísaným bootloaderom spí rodina Pi 5 pri zhruba 230 až 370 mW a pokračuje tam, kde prestala. Boot z USB a siete zatiaľ nie je odporúčaný."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Jednodoskový počítač Raspberry Pi 4"
coverCredit: "Foto: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-správy, maker, linux]
date: 2026-12-10 07:00
---

Raspberry Pi vydalo predbežnú verziu podpory režimu suspend-to-RAM, teda spánku s uložením stavu do pamäte, pre Raspberry Pi 5, Compute Module 5, Raspberry Pi 500 a Raspberry Pi 500+. Funkciu oznámil 7. decembra na spravodajskom webe Raspberry Pi príspevok, pod ktorým je uvedený Tim Gover. Dosky vďaka nej prejdú do úsporného spánku a potom obnovia všetky bežiace programy presne tam, kde skončili, podobne ako notebook po zatvorení veka. V spánku Pi 5 odoberá zhruba 230 až 370 mW. Funkcia vyžaduje beta softvér a nanovo zapísaný bootloader a Raspberry Pi ju označuje za predbežnú, nie hotovú.

## Ako to funguje

Pri uspávaní jadro Linuxu utlmí všetky ovládače a odovzdá riadenie firmvéru. Firmvér prepne SDRAM do režimu samoobnovy (self-refresh), v ktorom si pamäť pri spotrebe približne 25 mW zachová obsah, a vypne CPU aj periférie. Malá, stále napájaná časť čipu uchováva stav a čaká na signál na prebudenie. Pri prebudení firmvér obnoví napájanie a takty, vráti pamäť do činnosti a nechá CPU pokračovať v jadre, ktoré celý čas zostalo v RAM. Ovládače sa znovu inicializujú a používateľské programy pokračujú. Aplikácie zvyčajne nepotrebujú žiadne úpravy.

Veľká časť práce sa týkala ovládačov. Podľa príspevku mnohé z nich strácali konfiguráciu, keď sa počas spánku vypli. Na jadre a používateľskej časti pracoval letný stážista Peter Bailey. Postup spočíval v porovnaní hodnôt registrov pred spánkom a po ňom a v doplnení funkcií na uloženie a obnovu pre jednoduchšie ovládače. Testovalo sa s minimálnym obrazom na RAM disku a so sériovou konzolou.

Väčšinu zostávajúcej spotreby v spánku tvoria I/O radič RP1, procesor BCM2712 a Ethernet PHY. Pri meraní v zásuvke s napájacími zdrojmi Raspberry Pi s USB-C zostáva celková spotreba pod 600 mW, typicky 450 mW.

## Čo dosku prebudí

Dosku momentálne dokážu prebudiť:

- tlačidlo napájania, ktoré je zatiaľ jediným podporovaným signálom na prebudenie súvisiacim s GPIO a dá sa naň pripojiť externý senzor
- budík hodín reálneho času nastavený cez /sys/class/rtc/rtc0/wakealarm
- voliteľne HDMI CEC alebo udalosť pripojenia HDMI

Prebudenie z ľubovoľného GPIO pinu na RP1 zatiaľ k dispozícii nie je. Podľa Govera to „might come later", teda môže prísť neskôr, vyžadovalo by to však „some non-trivial updates to the RP1 firmware", teda netriviálne úpravy firmvéru RP1. Príspevok obsahuje aj príklad v Pythone s knižnicou picamera2, ktorý odfotí snímku, nastaví budík RTC o 60 sekúnd neskôr a uspí systém. Tento postup sa hodí na periodické úlohy, ktoré majú medzi behmi spotrebovať čo najmenej energie.

## Ako to vyskúšať

Predbežná verzia vyžaduje najnovší 64-bitový Raspberry Pi OS (Trixie) a dosku, ktorá štartuje z SD karty, eMMC alebo NVMe. Boot z USB a zo siete sa zatiaľ neodporúča. Bootloader treba úplne prepísať pomocou obrazu na obnovu zapísaného cez Raspberry Pi Imager a raz spusteného z náhradnej SD karty. Príspevok upozorňuje, že bežná aktualizácia bootloadera v režime A/B to neurobí.

Potom treba v raspi-config (Advanced Options, Beta access) zapnúť beta softvér, úplnou aktualizáciou systému nainštalovať predbežné jadro a systém uspať z ponuky vypnutia na pracovnej ploche alebo príkazom `systemctl suspend`. Podľa Goverovej odpovede v komentároch sa zmeny jadra dostanú do produkčného jadra „before too long", teda čoskoro, dátum však nezaznel.

Pred uspaním operačný systém zapíše dáta na disk, takže výpadok napájania počas spánku by nemal poškodiť súborový systém, neuložená práca v otvorených aplikáciách sa však môže stratiť. Hibernácia na disk je v aktívnom vývoji. Staršie modely, napríklad Pi 4, nedokážu rovnakým spôsobom vypnúť napájaciu oblasť VPU, preto nie sú súčasťou tejto predbežnej verzie.

## Čo to znamená pre vás

Pri projektoch napájaných z batérie alebo solárneho panelu mení spánok do RAM možnosti Pi 5. Fotopasca, meteostanica alebo zberač dát zo senzorov sa môže prebudiť na časovač alebo stlačenie tlačidla, za pár sekúnd urobiť svoju prácu s už načítaným softvérom a znova zaspať pri zlomku wattu, namiesto behu naprázdno alebo úplného štartu pri každom cykle. Používatelia stolových Pi 500 a 500+ dostávajú známe tlačidlo spánku. Keďže ide o beta softvér, ktorý prepisuje bootloader, vyskúšajte ho najprv na náhradnej doske alebo SD karte.

Zdroj: [Raspberry Pi](https://raspberrypi.com/news/suspend-to-ram-comes-to-raspberry-pi-5), [Phoronix](https://www.phoronix.com/news/Raspberry-Pi-5-Suspend-To-RAM)
