---
title: "SDR nélkül klónozták egy mennyezeti lámpa távirányítóját"
description: "Henrik nRF24 és CC2500 rádiókkal és ESP32-vel másolta le a 2,4 GHz-es távirányítót, így a lámpa a Home Assistantbe került."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, visszafejtés]
date: 2026-11-24 17:15
---

Egy HenrikBiscuit néven ismert barkácsoló visszafejtette egy mennyezeti lámpa 2,4 GHz-es távirányítóját, és a lámpát Home Assistanthez kötötte, szoftverrádió (SDR) helyett olcsó rádiómodulokkal. A projektről Tom Nardi írt a Hackadayn 2026. november 24-én.

## A cél

A lámpa egy Lindby Velua mennyezeti lámpa saját 2,4 GHz-es távirányítóval. A cél az volt, hogy a nyílt forrású Home Assistant otthonautomatizálási platformról lehessen vezérelni, a többi okoseszköz mellett. Az ismeretlen rádiójelek elemzésének szokásos módja egy SDR és például a Universal Radio Hacker, de ilyen nem volt kéznél.

## A hardver

A projekt három olcsó alkatrészt használ. Egy nRF24L01+ rádiómodul úgynevezett promiszkusz módban hallgatja a csomagokat, egy CC2500 modul adja őket, egy ESP32 mikrovezérlő pedig összefogja az egészet. Mindhárom széles körben kapható hobbialkatrész, darabjuk néhány euró.

## A hiba nyomában

Az nRF24L01+-szal rögzített csomagokból kiderült a B9 A1 99 szinkronszó. A CC2500-at erre beállítva a rögzített csomagok visszajátszása működött, de csak néha. A lámpa a parancsoknak csak nagyjából 30 százalékát fogadta el, ami először gördülő kódra utalt, vagyis olyan biztonsági funkcióra, amely minden gombnyomásnál más kódot küld. Néhány tucat csomag elemzése után azonban a következtetés az lett, hogy nincs szándékos kriptográfiai védelem.

A CC2500 egyik adási beállításának javítása csak kicsit segített. Az áttörés akkor jött, amikor kiderült, hogy a visszajátszott csomagokból hiányzik a preambulum, az adás elején lévő rövid minta, amellyel a vevő ráhangolódik a jelre. A preambulummal minden parancs átment. Egy kis további kóddal a lámpa bekerült a Home Assistantbe.

## Miért fontos

A Hackaday szerint a dokumentált módszer hasznosabb lehet, mint maga az eredmény, mert sok olcsó okoslámpa és kütyü hasonló 2,4 GHz-es chipeket használ. A kód a GitHubon érhető el. A hozzászólásokban egy olvasó azt kérdezte, hogy az újabb, 2,4 és 5 GHz-et is lefedő ESP32-C5 SDR-szerű firmware-rel elvégezhetné-e ugyanezt.

Erről írt még a [HenrikBiscuit a GitHubon](https://github.com/HenrikBiscuit/lindby-velua-rf-bridge).

Forrás: [Hackaday](https://hackaday.com/2026/11/24/rf-remote-cloning-without-the-benefit-of-an-sdr/), 2026. november 24.
