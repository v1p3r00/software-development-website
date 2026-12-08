---
title: "Kézi SDR-rel 161,7 km-re küldtek TCP/IP-csomagokat a hegyek fölött"
description: "Vlastimil Slinták FART protokollja egy LinHT rádión futott 2 W-tal és Yagi-antennákkal."
cover: "/images/library/lib-maker-arduino-2/cover.webp"
coverAlt: "Próbapanelhez kötött Arduino lap"
coverCredit: "Fotó: Valerio Bozzolan / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Linux_Day_Ivrea_2021_-_talk_FabLab_Arduino_sensore_qualit%C3%A0_aria.jpg"
tags: [it-hírek, maker, elektronika]
date: 2026-11-28 23:15
---

Az M17 projekt rádióamatőrei két kézi szoftverrádióval, 2 W teljesítménnyel 161,7 km-re küldtek TCP/IP forgalmat Csehország és Ausztria hegycsúcsai között. A kísérletet Vlastimil Slinták (OK5VAS) írta le 2026. november 27-én, a Hackadayn Tyler August egy nappal később számolt be róla.

## Az összeköttetés

Slinták a Brno melletti Mokrá kilátótoronyból dolgozott, Andreas (OE3ANC) pedig az alsó-ausztriai Reisalpén, Bécstől délnyugatra. Mindketten LinHT Rev C kézi rádiót használtak, amely az SX1255 adó-vevőre épül, a 70 cm-es amatőrsávban, 437 MHz-en, mindkét oldalon Yagi-antennával. A projekt bejegyzése szerint a Leiser Berge dombjai nagyjából 80 km-nél részben kitakarják az első Fresnel-zónát, így az útvonal messze nem volt ideális.

## A FART protokoll

A forgalom a FART (Fast Amateur Radio Transport) protokollon ment. Ez IP-csomagokat visz rádión, a Linux pedig közönséges hálózati interfésznek látja. A Hackaday szerint a modem a laptopon USB-s hálózati adapterként jelenik meg. A keskeny profilok 25 kHz-et használnak GMSK-tól 256-QAM-ig terjedő modulációkkal, laborban 14 és 88 kbit/s között mértek. A széles, kb. 110 kHz-es profilok 142 és 400 kbit/s között teljesítettek.

Terepen a keskeny profilokon kb. 12 és 25 kbit/s, a széles 16-QAM profilon 142 kbit/s jött ki. Ezen a profilon a ping medián körbejárási ideje 121 ms volt. A csapat pinget, netcat üzenetküldést és a Quake III-at próbálta ki. A teljes távon a játék a késleltetés miatt csak csevegőként volt használható. Kiderült az is, hogy az USB-töltés zajt kelt: bekapcsolt töltővel a GMSK-nak kb. 5 dB-lel erősebb jel kellett ugyanakkora keretvesztéshez.

## Mi jön ezután

A kód még nem nyilvános. A bejegyzés szerint a csapat akkor teszi közzé nyílt forráskódként a protokoll dokumentációjával és a mérési eredményekkel együtt, amikor megosztható állapotba kerül. Tervben van a Raspberry Pi támogatása SX1255 HAT-tal, így a FART-ot LinHT nélkül is ki lehet majd próbálni, mert a rádió még nem kapható széles körben.

Erről írt még az [M17 Project](https://m17project.org/2026/11/27/tcp-ip-over-the-air-with-linht/).

Forrás: [Hackaday](https://hackaday.com/2026/11/28/farting-packets-over-the-mountains-with-linht-sdr/), 2026. november 28.
