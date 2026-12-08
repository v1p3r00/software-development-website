---
title: "Ručné SDR poslalo TCP/IP 161,7 km cez hory"
description: "Protokol FART od Vlastimila Slintáka bežal na rádiu LinHT s výkonom 2 W a anténami Yagi."
cover: "/images/library/lib-maker-arduino-2/cover.webp"
coverAlt: "Doska Arduino prepojená s nepájivým poľom"
coverCredit: "Foto: Valerio Bozzolan / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Linux_Day_Ivrea_2021_-_talk_FabLab_Arduino_sensore_qualit%C3%A0_aria.jpg"
tags: [it-správy, maker, elektronika]
date: 2026-11-28 23:15
---

Rádioamatéri z projektu M17 poslali prenos TCP/IP na vzdialenosť 161,7 km medzi kopcami v Česku a Rakúsku pomocou dvoch ručných softvérových rádií s výkonom 2 W. Test opisuje Vlastimil Slinták (OK5VAS) v príspevku z 27. novembra 2026, Hackaday o ňom informoval o deň neskôr v článku s podpisom Tyler August.

## Spojenie

Jedna stanica (Vlastimil Slinták, OK5VAS) stála na rozhľadni Mokrá pri Brne, druhá (Andreas, OE3ANC) na vrchu Reisalpe v Dolnom Rakúsku, juhozápadne od Viedne. Obe strany používali ručné rádiá LinHT Rev C postavené na vysielači a prijímači SX1255, na 437 MHz v amatérskom pásme 70 cm, každá s anténou Yagi. Podľa príspevku projektu kopce Leiser Berge okolo 80. kilometra čiastočne zakrývajú prvú Fresnelovu zónu, takže trasa nebola ani zďaleka ideálna.

## Protokol FART

Prenos využíval protokol FART (Fast Amateur Radio Transport). Prenáša IP pakety rádiom a Linux ho vidí ako bežné sieťové rozhranie. Podľa Hackaday sa modem v notebooku hlási ako sieťový adaptér cez USB. Úzke profily používajú 25 kHz s moduláciami od GMSK po 256-QAM a v laboratóriu dosiahli 14 až 88 kbit/s. Široké profily s približne 110 kHz zvládli 142 až 400 kbit/s.

V teréne vyšlo na úzkych profiloch asi 12 a 25 kbit/s a na širokom profile 16-QAM 142 kbit/s. Medián odozvy pingu bol na tomto profile 121 ms. Tím skúšal ping, posielanie správ cez netcat a hru Quake III. Na celú vzdialenosť sa hra kvôli oneskoreniu dala použiť len ako chat. Ukázalo sa aj, že nabíjanie cez USB pridáva šum: so zapnutou nabíjačkou potreboval GMSK asi o 5 dB silnejší signál pre rovnakú stratu rámcov.

## Čo bude ďalej

Kód zatiaľ nie je verejný. Podľa príspevku ho tím zverejní ako open source spolu s dokumentáciou protokolu a výsledkami testov, keď bude pripravený. V pláne je podpora Raspberry Pi s doskou SX1255 HAT, aby si FART mohli vyskúšať aj ľudia bez LinHT, ktorý sa zatiaľ bežne nepredáva.

Písali o tom aj [M17 Project](https://m17project.org/2026/11/27/tcp-ip-over-the-air-with-linht/).

Zdroj: [Hackaday](https://hackaday.com/2026/11/28/farting-packets-over-the-mountains-with-linht-sdr/), 28. novembra 2026
