---
title: "Vyšiel Freenet 1.0, sieť bez serverov prepísaná do Rustu. Anonymitu nesľubuje"
description: "Prerobená sieť Iana Clarka prevádzkuje čety, fóra a hry na počítačoch používateľov. Projekt upozorňuje, že sa naň pri ochrane anonymity nemáte spoliehať."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router s externými anténami"
coverCredit: "Foto: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-správy, open-source]
date: 2027-01-01 07:12
image: /articles/freenet-1-0-rust-rewrite/share-sk.jpg
---

Freenet 1.0, sieť, ktorá spúšťa aplikácie na počítačoch používateľov namiesto centrálnych serverov, vyšiel 25. decembra 2026. Pôvodný Freenet založil Ian Clarke v roku 1999. Nová verzia je úplne prepísaná do jazyka Rust a vzdáva sa sľubu, ktorým sa tá stará preslávila. Anonymitu nezaručuje.

Hovorí to sám projekt. Podľa portálu gHacks sa v jeho častých otázkach píše, že Freenet sa nevydáva za systém na ochranu anonymity a ľudia sa naň takto nemajú spoliehať.

## Ako funguje

Každý používateľ spúšťa program nazývaný peer, ktorý poskytuje časť pripojenia, úložiska a výpočtového výkonu. Všetky aplikácie v sieti hostia tieto počítače spoločne. Keď je aplikácia obľúbená, jej dáta drží viac počítačov, takže kapacita má rásť spolu s dopytom.

Program je dostupný pre Windows, macOS a Linux. Mobilná aplikácia zatiaľ neexistuje. Verzia v prehliadači umožňuje rozhliadnuť sa bez inštalácie. Beží však na počítači projektu, ktorý uchováva aj vaše kľúče, kým si nenainštalujete vlastný peer.

## Čo už je k dispozícii

Katalóg Atlas, ktorý sám beží na Freenete, obsahuje viac ako 180 aplikácií a stránok. Patria k nim napríklad:

- **River**, oficiálny skupinový čet projektu
- **Fora** na fóra a obrázkové nástenky
- **Freebird**, mikroblogovacia služba
- **FreeHole** na posielanie šifrovaných súborov
- **FreeChess**, **FreePlace** a **VoxRedux**, teda šach, spoločné pixelové plátno a spoločný 3D svet

Verzia 1.0 prináša záväzok spätnej kompatibility pre aplikácie, vývojári teda môžu počítať s tým, že ich práca pobeží aj po aktualizáciách. Programy sa aktualizujú samy a staré verzie postupne prestanú fungovať. Telemetria je predvolene vypnutá. Projekt sieť stále označuje za experimentálnu a počíta s neobjavenými chybami.

## Dva projekty so spoločnou históriou

Clarke začal prvý Freenet na Edinburskej univerzite ako systém na anonymné publikovanie a čítanie. Bol napísaný v Jave. V marci 2023 sa oddelil a pokračuje pod názvom Hyphanet, kým meno Freenet prevzal nový projekt v Ruste. Staré články a návody preto opisujú iný program.

V novej sieti prechádzajú požiadavky reťazou počítačov a žiadny z nich nevidí celú cestu. gHacks to prirovnáva k sieťam Tor a I2P, zdôrazňuje však, že ide o dôsledok smerovania a nie o záruku. Silnejšiu ochranu môžu doplniť samotné aplikácie.

## Čo to znamená pre vás

Decentralizovaná služba nemá jediný server, ktorý by sa dal vypnúť alebo ktorý by uchovával dáta všetkých. Z rovnakého dôvodu sa ťažšie odstraňuje škodlivý obsah a po strate kľúča sa ťažko obnovuje účet.

Ak chcete Freenet vyskúšať, najjednoduchšie je začať verziou v prehliadači. Používajte ho na rozhovory, ktorých zverejnenie by nikomu neuškodilo. Po inštalácii vlastného programu si zálohujte kľúče a sledujte, koľko prenosu a miesta na disku spotrebuje.

Ľudia, ktorých bezpečnosť závisí od anonymity, napríklad zdroje novinárov, by si Freenet 1.0 na tento účel vyberať nemali. Neodporúča to ani samotný projekt.

Zdroj: [gHacks](https://www.ghacks.net/2026/12/27/freenet-1-0-decentralized-web-apps-anonymity/)
