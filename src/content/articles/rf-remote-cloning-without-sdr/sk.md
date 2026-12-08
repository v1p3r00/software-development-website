---
title: "Diaľkové ovládanie svietidla naklonovali bez SDR"
description: "Henrik použil rádiá nRF24 a CC2500 s ESP32, skopíroval 2,4 GHz ovládač a zapojil lampu do Home Assistant."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, reverzné inžinierstvo]
date: 2026-11-24 17:15
---

Projekt s prezývkou autora HenrikBiscuit spätne analyzuje 2,4 GHz diaľkový ovládač stropného svietidla a pripája lampu k Home Assistantu pomocou lacných rádiových modulov namiesto softvérového rádia (SDR). O projekte informoval Hackaday 24. novembra 2026 v článku s podpisom Tom Nardi.

## Cieľ

Ide o stropné svietidlo Lindby Velua s vlastným 2,4 GHz ovládačom. Cieľom bolo ovládať ho z Home Assistantu, open-source platformy na automatizáciu domácnosti, spolu s ďalšími inteligentnými zariadeniami. Bežným spôsobom analýzy neznámych rádiových signálov je SDR s nástrojom ako Universal Radio Hacker, no ten nebol poruke.

## Hardvér

Projekt používa tri lacné súčiastky. Rádiový modul nRF24L01+ v takzvanom promiskuitnom režime počúva pakety, modul CC2500 ich vysiela a mikrokontrolér ESP32 všetko spája. Všetky tri sú bežne dostupné hobby súčiastky za pár eur.

## Hľadanie chyby

Zachytené pakety z nRF24L01+ odhalili synchronizačné slovo B9 A1 99. S takto nastaveným CC2500 prehrávanie zachytených paketov fungovalo, no len občas. Svietidlo prijalo len asi 30 percent príkazov, čo najprv naznačovalo plávajúci kód, bezpečnostnú funkciu, ktorá pri každom stlačení posiela iný kód. Po analýze niekoľkých desiatok paketov však vyšlo najavo, že úmyselné kryptografické zabezpečenie sa nepoužíva.

Úprava jedného z nastavení vysielania CC2500 pomohla len trochu. Zlom prišiel, keď sa ukázalo, že prehrávaným paketom chýba preambula, krátky vzor na začiatku vysielania, podľa ktorého sa prijímač naladí na signál. S doplnenou preambulou prešiel každý príkaz. Trochu ďalšieho kódu potom svietidlo prepojilo s Home Assistantom.

## Prečo na tom záleží

Podľa Hackaday môže byť zdokumentovaný postup užitočnejší než samotný výsledok, pretože veľa lacných inteligentných svietidiel a zariadení používa podobné 2,4 GHz čipy. Kód je na GitHube. V diskusii sa jeden čitateľ pýtal, či by novší ESP32-C5, ktorý pokrýva 2,4 aj 5 GHz, zvládol to isté s firmvérom v štýle SDR.

Písali o tom aj [HenrikBiscuit na GitHube](https://github.com/HenrikBiscuit/lindby-velua-rf-bridge).

Zdroj: [Hackaday](https://hackaday.com/2026/11/24/rf-remote-cloning-without-the-benefit-of-an-sdr/), 24. novembra 2026
