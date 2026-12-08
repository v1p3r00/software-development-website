---
title: "A rendszermeghajtó túlzott írását javítja az AMD 26.11.1-es drivere"
description: "A hiba rövidíthette az SSD-k élettartamát."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Régi processzorok gyűjteménye"
coverCredit: "Fotó: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-hírek, hardver, PC-alkatrészek, játékok]
date: 2026-11-12 19:45
---

Az AMD kiadta az opcionális Adrenalin Edition 26.11.1 Radeon drivert, amely kijavít egy hibát: a legutóbbi driverek nagy mennyiségű adatot írtak a rendszermeghajtóra, még tétlen gépen is. A kiadásról a DSOGaming számolt be 2026. november 12-én, a TechPowerUp pedig az AMD kiadási jegyzetei alapján írt a javításról.

## A hiba

A TechPowerUp szerint az AMD a 26.10.1-es és 26.10.2-es driverek External Events Client Module (atieclxx.exe) komponensében találta meg a hiba okát. A felhasználói jelentések szerint az írási sebesség 0,3 és 5 MB/s között volt. Egy tétlen gépen ez naponta nagyjából 26 és 432 GB közötti írást jelent, ami idővel érezhetően rövidítheti egy SSD élettartamát. Eddig az érintettek csak úgy kerülhették meg, ha kikapcsolták az External Events Utilityt vagy a Resizable BAR-t, vagy egy közösségi, nyílt forrású eszközt használtak.

## A javítás

A 26.11.1 kiadási jegyzetei két javítást sorolnak fel. Az első a Radeon RX 7000-es és újabb kártyákon tétlen rendszer mellett jelentkező túlzott rendszermeghajtó-írást orvosolja. A második az alkalmazásablakok mozgatása vagy átméretezése közbeni túlzott írást. Nem világos, hogy a régebbi kártyákat érintette-e a hiba.

Az AMD arra is figyelmeztet, hogy Windows 10-en a telepítés után a Smart Access Memory kikapcsolhat. Akik kerülőmegoldásként letiltották a Resizable BAR-t, kapcsolják vissza.

## Ismert hibák

A driver még több ismert hibát sorol fel. Az Assassin's Creed Black Flag Resynced RX 7000-es kártyákon összeomolhat vagy időtúllépést okozhat. A War Thunder RX 5000-es kártyákon akadhat el, ezekhez az AMD a 26.9.1-es drivert javasolja. Egyes RX 9000-es felhasználóknál a Cyberpunk 2077 összeomolhat, ha a képkocka-generálás be van kapcsolva, miközben egy második kijelzőn videó fut, a Phantom Blade Zero pedig RX 9000-en hajhibákat mutat, ha nincs kikapcsolva a High-Quality Hair. További bejegyzések a Call of Duty: Modern Warfare Remasteredet és a Gears of War: Reloadedot érintik Ryzen AI-os laptopokon.

## Mit tegyünk

Az RX 7000-es és RX 9000-es kártyák tulajdonosainak, akik nagy lemezaktivitást észleltek, érdemes frissíteniük. Mivel a 26.11.1 opcionális driver, a stabilitást előnyben részesítők a következő ajánlott kiadást is megvárhatják, amely várhatóan ugyanezt a javítást tartalmazza.

Erről írt még a [TechPowerUp](https://techpowerup.com/354756/amd-patches-radeon-ssd-write-bug-in-adrenalin-26-11-1-optional-driver).

Forrás: [DSOGaming](https://www.dsogaming.com/news/amd-adrenalin-edition-26-11-1-driver-available-for-download/), 2026. november 12.
