---
title: "Linuxot és DOOM-ot futtat egy régi FortiGate 60 tűzfal"
description: "Matt Williams az eredeti firmware visszafejtéséből tudta meg, hogyan kell elindítani a beforrasztott 128 MB memóriát."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, visszafejtés]
date: 2026-11-17 17:15
---

Matt Williams egy régi Fortinet FortiGate 60 tűzfalat talált a szemétben, és Doomot futtatni képes kis linuxos számítógépet csinált belőle. A projektről Maya Posch írt a Hackadayn 2026. november 17-én.

## A hardver

A FortiGate 60 a 2000-es évekből származó hardveres tűzfal és router. Belül egy VIA C3 alaplap van, egy egymagos, 400 MHz-es, x86-kompatibilis processzorral. Valójában tehát álcázott kis PC. A panelen belső IDE-csatoló, CompactFlash kártyahely és DE-9-es soros port is van, amelyek lehetőséget adnak más szoftver indítására és a folyamat megfigyelésére.

## A nehéz rész: a memória

A fő akadály a memória volt. A Hackaday szerint a 128 MB SDRAM a panelre volt forrasztva, nem szabványos DIMM-foglalatokban ült. Egy normál PC BIOS így nem tudta volna, hogyan állítsa be. A RAM helyes inicializálásához az egyetlen támpont a Fortinet eredeti firmware-e volt, ezért Williams visszafejtette, hogy megtalálja a megfelelő beállításokat.

## Linux és Doom

A működő memóriával és némi további hangolással a tűzfal elindította a Linux 2.4-et, egy a hardverrel egykorú kernelverziót. A framebuffer driverrel olyan alkalmazások futnak rajta, mint a Doom. A kép zöld, mert a VGA-csatlakozónak csak a zöld tüskéjét azonosították, a vörös és kék csatorna még nincs bekötve. A firmware és a jegyzetek a GitHubon érhetők el.

## Miért fontos

A régi hálózati eszközöket gyakran működőképesen dobják ki, mert a gyártó már nem támogatja őket, és az eredeti szoftverük biztonsági kockázattá válik. Sokuk belül közönséges számítógép. Az ilyen projektek második életet adnak nekik tanulóeszközként, és megmutatják, mennyi mindent lehet elérni gondos visszafejtéssel még olyan hardveren is, amelyet sosem szántak másra. A Doom futtatása régóta a hobbiközösség kedvenc bizonyítéka arra, hogy egy eszköz bármire rávehető, amit új gazdája akar.

Erről írt még [Matt Williams a GitHubon](https://github.com/seishuku/FortiGate_Firmware).

Forrás: [Hackaday](https://hackaday.com/2026/11/17/custom-firmware-for-fortinet-fortigate-60-firewall-router/), 2026. november 17.
