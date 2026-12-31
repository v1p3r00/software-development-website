---
title: "ReactOS uzatvára rok 2026 zmenou, ktorá mu má pomôcť so štartom na moderných PC"
description: "Otvorená alternatíva k Windowsu prijala 66 commitov na správu hardvérových prostriedkov. Počas roka pribudli aj USB 3.0 a ovládač NTFS."
cover: "/images/library/lib-hw-motherboard-2/cover.webp"
coverAlt: "Základná doska s komponentmi"
coverCredit: "Foto: Kurt Kaiser / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_motherboard_2.jpg"
tags: [it-správy, open-source, windows]
date: 2026-12-31 07:12
image: /articles/reactos-2026-modern-hardware/share-sk.jpg
---

ReactOS, operačný systém s otvoreným kódom, ktorý má spúšťať programy a ovládače pre Windows, uzatvára rok 2026 jednou z posledných veľkých zmien kódu v tomto roku. Phoronix 29. decembra 2026 informoval, že projekt prijal podporu takzvaných arbitrov. Zmena má systému pomôcť so štartom na modernom hardvéri a vyriešiť veľa problémov s ovládačmi.

Práca na nej trvala podľa Phoronixu roky. Tvorí ju 66 commitov, teda jednotlivých zmien kódu, a zasahuje do veľkej časti systému.

## Čo robí arbiter

Každé zariadenie v počítači potrebuje prostriedky, napríklad rozsahy pamäte a linky prerušení. Prerušenie je signál, ktorým si sieťová karta alebo klávesnica vyžiada pozornosť procesora. Dve zariadenia nesmú omylom dostať ten istý prostriedok.

Arbiter je časť systému, ktorá tieto prostriedky prideľuje a rieši konflikty. ReactOS tak už dokáže spravovať a prideľovať prostriedky skutočného hardvéru. Podpora pribudla do vrstvy HAL, ktorá stojí medzi systémom a počítačom.

## Prečo je to dôležité pre novšie počítače

Praktický prínos sa týka 64-bitových počítačov s viacerými jadrami. Tie rozdeľujú prerušenia medzi jadrá pomocou súčasti s názvom APIC. Phoronix píše, že príslušné verzie ReactOS sa vďaka zmene dokážu spustiť na skutočných 64-bitových viacjadrových počítačoch.

Samotný štart ešte neznamená, že je systém pripravený na každodenné používanie. Phoronix očakáva zlepšenie pri štarte a ovládačoch a zoznam počítačov, ktoré teraz fungujú, neuvádza.

## Plodný rok

Phoronix označuje rok 2026 pre projekt za úspešný a vymenúva viacero krokov:

- pokrok pri využívaní viac než jedného jadra procesora
- prvá sada ovládačov USB 3.0
- inštalácia a beh na disku NTFS s vlastným ovládačom projektu
- veľká aktualizácia súčastí DirectX, ktoré potrebujú hry
- viac funkčných programov a hier vrátane Half-Life 2

Kód pre USB 3.0 prišiel začiatkom novembra. Jeho autor ho označuje za „celkom stabilný“ a uvádza, že ho istý čas denne používa vo Windowse 11. Ďalší krok má pripraviť cestu pre USB4. Podpora sa zatiaľ opisuje ako počiatočná.

## Čím ReactOS je a čím nie je

ReactOS je samostatný systém, ktorý napodobňuje fungovanie Windowsu, aby na ňom existujúce programy a ovládače bežali bez kódu Microsoftu. Tým sa líši od Linuxu, ktorý programy pre Windows spúšťa cez pridanú vrstvu, napríklad [Wine](/sk/articles/wine-11-released/).

Vývojári sa preto musia vyhýbať uniknutému kódu Microsoftu. Téma sa vrátila, keď [unikol zdrojový kód Windowsu 3.1](/sk/articles/windows-3-1-source-code-leak/).

## Čo to znamená pre vás

ReactOS stojí za pozornosť, ak vás zaujíma, ako fungujú operačné systémy, alebo ak chcete pomôcť s testovaním. Rozumné miesto preň je virtuálny počítač alebo starý stroj bez dôležitých údajov.

- **Nenahrádzajte ním Windows.** Projekt ešte pracuje na základoch, ako sú USB 3.0 a podpora viacerých jadier.
- **Pri starom programe alebo stroji** ho môžete na skúšku spustiť vo virtuálnom počítači. Pôvodný systém si nechajte, kým si neoveríte, že všetko funguje.
- **Ak chcete z Windowsu odísť,** vyspelejšou voľbou je niektorá z bežných linuxových distribúcií.

Phoronix sa teší na ďalšie míľniky v roku 2027. Prvou skúškou zmeny bude, či používatelia ohlásia, že sa ReactOS spustil aj na počítačoch, kde to predtým nešlo.

Zdroj: [Phoronix](https://www.phoronix.com/news/ReactOS-2026-Arbiter), [Phoronix o USB 3.0](https://www.phoronix.com/news/ReactOS-Initial-USB-3.0)
