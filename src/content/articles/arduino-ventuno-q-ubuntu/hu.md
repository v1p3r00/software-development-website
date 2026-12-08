---
title: "Ubuntut futtat az Arduino Ventuno Q MI-s lapja"
description: "40 TOPS teljesítményt és 16 GB RAM-ot kínál, ár és dátum még nincs."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, hardver, maker, AI]
date: 2026-03-11 01:45
---

Az Arduino bemutatta a VENTUNO Q-t, egy peremhálózati AI-feladatokra szánt egykártyás számítógépet, amelyen előre telepített Ubuntu fut. Az OMG! Ubuntu 2026. március 10-én, a németországi Nürnbergben rendezett Embedded World vásár első napján számolt be a kártyáról, amelyet az Arduino március 10. és 12. között mutatott be. Az ár és az elérhetőség még nincs megerősítve.

## A hardver

A VENTUNO Q a Qualcomm Dragonwing IQ-8275 processzorára épül, amely CPU-t, GPU-t és AI-feladatokra szolgáló NPU-t egyesít. Az Arduino azután lett a Qualcomm része, hogy a chipgyártó 2025-ben megállapodott a felvásárlásáról.

A fő adatok:

- akár 40 TOPS AI-teljesítmény nagy nyelvi modellek, látás-nyelvi modellek és gépi látás futtatására az eszközön
- 16 GB LPDDR5 RAM, kétszer annyi, mint az NVIDIA hasonló Jetson Orin Nano Super kártyáján
- 64 GB eMMC tároló és M.2 foglalat NVMe meghajtóhoz
- Wi-Fi 6, Bluetooth 5.3 és 2,5 Gb-es Ethernet
- 40 tűs GPIO csatlakozó, amely kompatibilis az Arduino UNO shieldekkel, a Raspberry Pi HAT-ekkel és az Arduino Modulino moduljaival

## Szoftver

Az Ubuntu előre telepítve érkezik. Az Arduino App Lab a fő környezet sketchek és Python-kód írására, valamint előre elkészített AI-modellek beépítésére, de használata nem kötelező. A szokásos linuxos eszközök, például a VS Code és a Docker is futnak a kártyán.

Cindy Goldberg, a Canonical szilíciumpartnerségekért felelős alelnöke szerint a cél az, hogy egy sikeres prototípusból biztonságosan tervezett ipari megoldás lehessen, tízéves biztonsági karbantartással. Az Ubuntu hosszú távú támogatása fontos része az ajánlatnak azoknak a cégeknek, amelyek évekig üzemeltetnek eszközöket.

Fabio Violante, az Arduino alelnöke és ügyvezetője szerint a hardver és az Ubuntu kombinációja lehetővé teszi, hogy az AI-alapú döntések azonnal fizikai cselekvéssé váljanak.

## Kinek szól

A VENTUNO Q a robotikát, az ipari automatizálást és a gépi látást célozza. Sok Arduino kártyával ellentétben kevésbé a hobbistáknak, inkább azoknak a fejlesztőknek és cégeknek szól, akik felhő helyett helyben futó AI-termékeket építenek. A modellek eszközön futtatása csökkenti a késleltetést, ami a gyorsan reagáló gépeknél, például robotoknál számít.

## Tágabb kép

A kártyával az Arduino közvetlen versenybe száll az NVIDIA peremhálózati AI-fejlesztésben meghatározó Jetson kártyáival és a csúcskategóriás Raspberry Pi megoldásokkal.

Az érdeklődők az Arduino weboldalán iratkozhatnak fel értesítésre az elérhetőségről.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/arduino-ventuno-q-ubuntu-edge-ai-board), 2026. március 11.
