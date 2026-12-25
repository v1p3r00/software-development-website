---
title: "Nástroj Pectin nainštaluje macOS 27.2.1 na Raspberry Pi 5 jedným príkazom"
description: "Bezplatný nástroj potrebuje na prípravu obrazu skutočný Mac. Zvuk, 2D grafika a sieť fungujú, Apple Pay a Neural Engine patria k medzerám."
cover: "/images/library/lib-maker-raspberry-2/cover.webp"
coverAlt: "Doska Raspberry Pi zhora"
coverCredit: "Foto: Lucasbosch / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_B%2B_top.jpg"
tags: [it-správy, maker, raspberry-pi]
date: 2026-12-25 07:27
image: /articles/macos-raspberry-pi-5-pectin/share-sk.jpg
---

Bezplatný nástroj Pectin dokáže jedným príkazom nainštalovať macOS 27.2.1 na Raspberry Pi 5. Vyskúšal ho portál Notebookcheck, ktorý 24. decembra informoval, že jednodoskový počítač sa dostal až na plochu macOS. Prvé spustenie na modeli s 8 GB pamäte trvalo 13 minút.

## Čo na to potrebujete

Za jednoduchým príkazom sa skrýva niekoľko podmienok. Inštalačný obraz treba pripraviť na skutočnom Macu, na ktorom musí byť približne 100 GB voľného miesta. Systém sa potom nahrá na SD kartu, USB disk alebo NVMe SSD s kapacitou aspoň 32 GB.

Okrem Raspberry Pi 5 nástroj podporuje aj Raspberry Pi 500+ a Compute Module 5 na oficiálnej doske IO. Na module Compute Module 5 sa macOS rozbehol aj so 4 GB pamäte.

Pectin stavia na príbuznom projekte ProjectMalum, ktorý spúšťa macOS na Pi 5 bez virtuálneho stroja. Prekladá volania jadra a dopĺňa ovládače pre hardvér, ktorý macOS nepozná.

## Čo funguje a čo nie

Základ funguje vrátane zvuku, 2D grafiky a siete. V jednej ukážke doska obsluhovala 4K monitor pri 60 Hz a 1440p monitor pri 144 Hz. Xcode pritom ladil aplikáciu SwiftUI na emulovanom telefóne iPhone 18 Pro Max.

V ukážke bežalo pretaktované Pi. Píše to vývojár a bloger Jeff Geerling, ktorý so správcami oboch projektov spolupracuje na podpore Xcode a simulátora iPhonu.

Podľa portálu Notebookcheck funguje len čiastočne alebo vôbec:

- Neural Engine, ktorý využívajú aplikácie s AI
- aplikácie vyžadujúce Secure Enclave vrátane Apple Pay
- niektoré funkcie grafického rozhrania Metal
- časti prehliadača Safari

Geerling dodáva, že Apple TV, Správy a Apple Music zatiaľ nefungujú, aplikácie sa spúšťajú pomaly a Apple nič z toho nepodporuje. Vypnúť treba aj System Integrity Protection, jednu zo základných ochrán systému macOS.

## Cena v porovnaní so skutočným Macom

Raspberry Pi 5 stojí v súprave, na ktorú Notebookcheck odkazuje, približne 200 dolárov. MacBook Neo, jeden z najlacnejších počítačov Apple, má cenníkovú cenu 699 dolárov a v akcii stál 629 dolárov. Skutočný rozdiel je menší, pretože k Pi potrebujete ešte monitor, klávesnicu a úložisko a na inštaláciu aj prístup k Macu.

## Čo to znamená pre vás

Ide o projekt pre nadšencov. Môžete si vyskúšať, kam až sa dá zájsť s malou doskou Arm, a Geerling vidí možné využitie aj v izolovaných testovacích strojoch s macOS na zostavovanie softvéru. Dôležité dáta na ňom neuchovávajte, pretože podstatná ochrana je vypnutá a výrobca neposkytuje podporu. Notebookcheck uzatvára, že kto potrebuje pri práci plnú kompatibilitu, nezaobíde sa bez skutočného Macu.

Rovnaký základ beží aj na oveľa väčšom hardvéri, ako ukazuje náš článok o [Arm Hackintoshi s grafikou AMD](/sk/articles/arm-hackintosh-amd-metal-driver/).

Zdroje: [Notebookcheck](https://www.notebookcheck.net/Pectin-runs-macOS-27-2-1-on-200-Raspberry-Pi-5-with-one-command.1487747.0.html), [Jeff Geerling](https://www.jeffgeerling.com/blog/2026/thelio-astra-hackintosh-with-amd-gpu/)
