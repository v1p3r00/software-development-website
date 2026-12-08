---
title: "Linux 7.3 pridáva skorú podporu AMD Zen 6"
description: "Jadro prináša aj natívne ovládanie RGB pre Ryzen AI Halo a opravy pre notebooky."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, jadro, čipy]
date: 2026-08-31 16:15
---

Linux 7.3 pripravuje prvé základy pre procesory AMD novej generácie Zen 6. Zmeny ovládačov začlenené do nového jadra pridávajú podporu čipov Zen 6 do ovládačov AMD na správu systému a riadenie napájania. Server Wccftech o zmenách informoval 31. augusta 2026 na základe správ servera Phoronix.

## Čo je v jadre

Podporu Zen 6 dostávajú dva ovládače AMD. Ovládač HSMP (Host System Management Port) teraz podporuje verziu 7 protokolu, ktorú používajú procesory Zen 6 z rodiny 1Ah, model 80h. HSMP umožňuje softvéru v systéme čítať a upravovať nastavenia, ako sú limity spotreby a správanie boostu procesorov AMD, najmä na serveroch.

Ovládač PMF, teda Platform Management Framework od AMD, tiež dostáva doplnky pre rovnakú rodinu procesorov. PMF pomáha notebookom vyvažovať výkon, teplotu a výdrž batérie. Získava aj nové rozhranie ioctl, ktoré sprístupňuje metriky zariadenia programom v používateľskom priestore.

## Prečo je skorá podpora dôležitá

AMD a Intel zvyčajne posielajú podporu nových procesorov do jadra Linuxu mesiace pred uvedením. Distribúcie vydané okolo dňa uvedenia tak už nové čipy poznajú a servery aj notebooky môžu Linux správne používať od prvého dňa. Práca na Zen 6 v Linuxe 7.3 naznačuje, že hardvér sa blíži k trhu, no zmeny v jadre dátum uvedenia neprezrádzajú. Súvisiace správy hovoria o produktoch Zen 6, ako sú APU Medusa, v roku 2027.

## Ďalší hardvér v Linuxe 7.3

Rovnaký balík zmien platformových ovládačov prináša nový ovládač LED pre mini PC Ryzen AI Halo, ktorý ovláda jeho LED a RGB osvetlenie. Notebooky Asus, LG, HP, Lenovo, Samsung a Uniwill dostávajú opravy a nové funkcie a lepšiu podporu majú aj handheldy MSI Claw a OneXPlayer X2 Mini Pro.

## Čo príde ďalej

V niekoľkých ďalších vydaniach jadra sa očakávajú ďalšie časti podpory Zen 6, napríklad monitorovanie výkonu, hlásenie teplôt a grafická podpora pre APU. Používatelia pocítia prínos, keď distribúcie vydajú jadrá s týmto kódom, približne v čase, keď bude hardvér Zen 6 v predaji.

## Prečo je to dôležité

Linux poháňa väčšinu serverov na svete a serverové čipy AMD EPYC tvoria veľkú časť tohto trhu. Skorá podpora priamo v hlavnej vetve jadra znamená, že dátové centrá môžu nové čipy nasadiť rýchlejšie a používatelia Linuxu na desktopoch nemusia dlho čakať na ovládače, ako to bývalo pred rokmi.

Zdroj: [Wccftech](https://wccftech.com/linux-7-3-introduces-early-zen-6-support/), 31. augusta 2026
