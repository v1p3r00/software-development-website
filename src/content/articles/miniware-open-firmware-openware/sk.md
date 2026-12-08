---
title: "OpenWare je otvorený firmvér pre spájkovačky Miniware"
description: "Beží na spájkovačke TS1C a ohrevnej doske MHP50 a pridáva vlastné profily ohrevu a ovládanie cez Web Bluetooth."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, reverzné inžinierstvo, maker]
date: 2026-12-07 00:15
---

OpenWare je nový open-source firmvér pre spájkovacie nástroje čínskeho výrobcu Miniware. Od nuly ho napísal Vladislav Zaytsev a zatiaľ beží na bezdrôtovej spájkovačke TS1C a mini ohrevnej doske MHP50, napísal Hackaday 6. decembra. Podľa stránky projektu je cieľom prepísať zlý firmvér výborného hardvéru Miniware.

## Dobrý hardvér, obmedzujúci softvér

Aj Hackaday súhlasí, že zariadenia Miniware sú kvalitné, no ich schopnosti svojvoľne obmedzuje dodávaný softvér. OpenWare vychádza pod licenciou MIT a snaží sa tieto obmedzenia odstrániť.

Na TS1C spájkovačka nabije svoj zabudovaný superkondenzátor z akejkoľvek 5 V nabíjačky a zahreje sa z kábla USB PD s 9 až 12 V. Stanica funguje s akýmkoľvek zdrojom USB-C, má sedem domovských obrazoviek a dá sa ovládať z telefónnej aplikácie v prehliadači cez Bluetooth.

Na MHP50, ktorú projekt ešte označuje ako skorú verziu, doska spúšťa profily ohrevu na pretavenie zapísané v textových súboroch G-code. Na USB disku dosky sa dá uložiť až šestnásť profilov a doska každú sekundu zapisuje teplotu do textového súboru. Obe zariadenia sa dajú plne ovládať cez USB príkazmi SCPI, ktoré používajú aj laboratórne prístroje.

## Najprv v prehliadači

Pred inštaláciou si skutočný firmvér možno vyskúšať vo webovom emulátore. Beží skompilovaný do WebAssembly vnútri kresby zariadenia. Telefónne aplikácie používajú Web Bluetooth a fungujú v Chrome na Androide a na počítači. Na iPhone projekt odporúča prehliadač Bluefy, pretože Safari Web Bluetooth nepodporuje.

Obe zariadenia sa dajú nahrať cez USB bez stláčania tlačidiel a pôvodný firmvér sa obnoví vlastným nástrojom Miniware. Verzia pre TS1C vie všetko, čo pôvodný firmvér. Verzia pre MHP50 je podľa projektu takmer hotová: napríklad obmedzuje USB PD na 20 V namiesto pôvodných 28 V a vlastná aplikácia Miniware sa k nej nepripojí.

## Ďalšie zariadenia v pláne

Na port čakajú ďalšie zariadenia Miniware, napríklad TS1M, TS21 a viacero napájacích zdrojov MDP, a používatelia za ne môžu hlasovať na GitHube. Dary idú na nákup nových zariadení, pre ktoré sa napíše firmvér. Na niektorých spájkovačkách Miniware beží aj iný otvorený firmvér, IronOS, no podporovaný hardvér oboch projektov sa podľa všetkého neprekrýva.

Stránka projektu je na [openware-project.github.io](https://openware-project.github.io/) a kód je na [GitHube](https://github.com/openware-project).

Zdroj: [Hackaday](https://hackaday.com/2026/12/06/open-firmware-for-miniware-soldering-gear/), 6. decembra 2026
