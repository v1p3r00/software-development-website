---
title: "Killzone 3 má neoficiálny PC port, v 4K dosahuje 120 fps"
description: "K3XPC prekladá strieľačku z PS3 na natívny program pre Windows. Potrebujete vlastnú kópiu disku a online režim pre viacerých hráčov chýba."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, gaming, modding]
date: 2026-12-31 07:17
image: /articles/killzone-3-unofficial-pc-port/share-sk.jpg
---

Strieľačka Killzone 3, ktorú Sony vydalo iba pre PlayStation 3, sa dá hrať na počítačoch s Windowsom. Umožňuje to neoficiálny fanúšikovský projekt K3XPC, o ktorom 29. decembra 2026 informoval DSOGaming. Port zverejnil vývojársky účet dodoflump, z ktorého v decembri vyšla aj [podobná verzia Killzone 2](/sk/articles/killzone-2-unofficial-pc-port/).

Podľa DSOGaming dostal tento mesiac neoficiálnu PC verziu aj prvý Killzone. Všetky tri číslované diely série sa tak dajú na počítači hrať bez emulátora PS3.

## Preložená hra s pôvodným vzhľadom

Stránka projektu uvádza, že K3XPC nie je emulátor. Kód z PS3 sa prekladá na inštrukcie bežných procesorov v PC a obraz sa vykresľuje cez grafické rozhranie Vulkan. Port používa vlastné shadery hry, nejde teda o remaster. Tiene, dohľadnosť a zorné pole sú predvolene nastavené ako na PS3.

Hráč si ich potom môže zvýšiť:

- **Obraz:** rozlíšenie až 4K, ultraširoké formáty do 32:9, HDR a 3D režim hry
- **Rýchlosť:** limit od 30 do 120 fps, prispôsobenie monitoru alebo režim bez obmedzenia
- **Ovládanie:** myš a klávesnica s voľným priradením klávesov, ďalej ovládače Xbox, DualShock 4 a DualSense s vibráciami
- **Efekty:** rozmazanie pohybu, filmové zrno, hĺbka ostrosti a ďalšie sa dajú vypnúť po jednom

Filmové scény môžu bežať pri 30 fps alebo rýchlosťou hry. Port má aj trofeje uložené v PC, kooperáciu na rozdelenej obrazovke a 20 jazykov.

## Výkon na troch zostavách

Údaje, ktoré uvádza DSOGaming, naznačujú mierne nároky. Počítač s GeForce RTX 3080 a Core i7-13700KF udržal 120 fps v 4K. To isté zvládla zostava s Radeonom RX 6700 XT a Ryzenom 7 5800X3D, ktorá v rozlíšení 1440p bez limitu dosiahla 150 až 180 fps.

Prenosný počítač ROG Ally mal pri spotrebe 25 wattov 60 až 70 fps v 1080p a pri 15 wattoch rovnakú rýchlosť v 900p. Podľa stránky projektu je port otestovaný iba na týchto troch zariadeniach. Grafiku Intel zatiaľ nikto nevyskúšal.

## Čo chýba

Online režim pre viacerých hráčov port nemá. Režim BOTZONE proti počítačovým súperom funguje, a to aj s balíkmi máp, ak ich hráč vlastní. Ovládače z PS3 a PlayStation Move podporované nie sú a neexistuje ani verzia pre Linux či Steam Deck.

Stiahnutý balík neobsahuje žiadnu časť hry. Potrebný je vlastný disk Killzone 3 v americkom, európskom alebo ázijskom vydaní a aktualizácia 1.14, ktorej dva súbory treba dešifrovať samostatnými nástrojmi. Európske a ázijské vydanie sú otestované menej.

Stránka uvádza, že Killzone je ochranná známka Sony Interactive Entertainment a že projekt nevytvorili ani nepodporujú Sony či Guerrilla Games. O reakcii Sony nepíše ani jeden zo zdrojov. Fanúšikovské porty môžu rýchlo zmiznúť. Spoločnosť Take-Two dala v decembri z GitHubu odstrániť [neoficiálnu PC verziu GTA VI](/sk/articles/take-two-gta-6-pc-port-takedown/).

## Čo to znamená pre vás

Potrebujete 64-bitový Windows 10 alebo 11, grafickú kartu s aktuálnym ovládačom Vulkan a procesor s podporou AVX2, teda približne z roku 2013 alebo novší. Okrem herných súborov rátajte s asi 1,5 GB miesta. Windows vás môže pri spustení varovať, pretože program nemá platený podpis. Aj preto sťahujte súbory iba zo stránky projektu a pred prvým spustením ich skontrolujte antivírusom.

Zdroj: [DSOGaming](https://www.dsogaming.com/pc-ports/ps3-exclusive-killzone-3-gets-unofficial-pc-port/), [K3XPC na GitHube](https://github.com/dodoflump/K3XPC)
