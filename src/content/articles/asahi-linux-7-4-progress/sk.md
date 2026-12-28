---
title: "Asahi Linux končí rok 2026 rýchlymi virtuálnymi strojmi na M3 a prvým kódom pre M5"
description: "Koncoročná správa prináša zrýchlené virtuálne stroje na M3, lepšie rozpoznanie dlane, zvuk 192 kHz a ovládač, ktorý pri videu odľahčí grafiku."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, apple]
date: 2026-12-28 07:31
image: /articles/asahi-linux-7-4-progress/share-sk.jpg
---

Projekt Asahi Linux, ktorý prináša Linux na procesory od Applu, zverejnil 27. decembra poslednú správu roka. Hlavnou novinkou je, že na Macoch s čipom M3 môžu virtuálne stroje bežať s hardvérovou akceleráciou. Do hlavného jadra Linuxu smerujú aj prvé úpravy pre M5.

Autorom správy je James Calligeros a viaže sa na jadro Linux 7.4.

## Virtuálne stroje na M3

KVM je časť Linuxu, ktorá spúšťa virtuálne stroje takmer plnou rýchlosťou. Na čipoch Applu vyžaduje osobitnú starostlivosť, pretože radič prerušení a počítadlá výkonu celkom nezodpovedajú špecifikácii Arm. Michael Reeves predkladá pre M3 náhradné riešenia, ktoré už sú vo vlastnom jadre projektu Asahi. Podľa Phoronixu sa týkajú všetkých zariadení s čipmi M3.

Pre vývojárov je to praktický posun. Kontajnery, testovacie systémy a emulátory Androidu často závisia od virtuálnych strojov a bez hardvérovej pomoci sú na každodennú prácu príliš pomalé.

## M5 je len na začiatku

Prvé opisy hardvéru pre M5 sú podpísané menom Yureka. Linux sa s nimi spustí a dokáže zobraziť obraz na displeji. Phoronix dodáva, že na použiteľný notebook či stolový počítač to ešte nestačí. Mac s M5 si preto kvôli Linuxu zatiaľ nekupujte.

O úpravách pre dekodér videa, zvukový ovládač a USB na M3 sa ešte diskutuje v e-mailovej konferencii jadra.

## Zvuk a video

Reproduktory teraz zvládnu zvuk do 96 kHz a slúchadlá do 192 kHz. Zmena odhalila aj problém na niektorých počítačoch s M1. Pri 96 kHz tam padal program, ktorý chráni reproduktory pred poškodením. Príčinou bola chyba v ovládači zosilňovača TAS2770. Oprava je súčasťou Linuxu 7.4 a v jadre Asahi je od verzie 7.3.7.

Pokračuje aj práca na prehrávaní videa. Dekodér od Applu obraz iba rozbalí. Zmenu veľkosti, otočenie a prevod farieb má na starosti samostatný blok MSR. Ovládač preň je podpísaný menom Sofus. Je už napojený na vrstvu VA-API, ktorú používajú prehrávače, takže grafika má menej práce.

## Lepší trackpad

Yicong Hui pracuje na trackpade. Ovládač teraz hlási dotyk dlane, takže pri písaní by malo byť menej nechcených pohybov. Odfiltruje aj dotyky, ktoré nie sú zámerným kliknutím. Vlastný ovládač má aj Taptic Engine, vibračný motor, ktorý napodobňuje kliknutie. Sila kliknutia sa bude dať nastaviť, keď to podporí knižnica libinput.

## Čo sa podarilo v roku 2026

Správa vyberá tieto výsledky roka:

- podpora M3 a hardvérové dekódovanie videa
- experimentálny DisplayPort a Thunderbolt
- 120 Hz na displejoch MacBookov Pro
- snímač svetla, lepšie reproduktory a mikrofóny, dlhšia výdrž batérie
- pokusy s premenlivou obnovovacou frekvenciou a HDR

Členovia projektu sú aj na hackerskom kongrese 40C3. Lukas Radermacher tam má prednášku o virtualizácii SPTM, ochrannej vrstvy od Applu. Testovací hardvér sa platí z darov cez OpenCollective a GitHub Sponsors.

O projekte [Aurora Silicon](/sk/articles/aurora-silicon-linux-apple-m6/) sme písali 24. decembra. Ide o samostatný projekt.

## Čo to znamená pre vás

Ak už Asahi používate na M1 alebo M2, inštalujte bežné aktualizácie. Opravy zvuku a trackpadu dostanete, keď ich prevezme vaša distribúcia. Ak máte M3, virtuálne stroje sú dobrý dôvod pozrieť sa naň znova, najprv si však overte presný model v zozname podporovaných funkcií. Externé displeje a Thunderbolt sú stále experimentálne, čo je dôležité, ak pracujete s dokovacou stanicou.

Zdroje: [Asahi Linux](https://asahilinux.org/2026/12/progress-report-7-4/), [Phoronix](https://www.phoronix.com/news/Asahi-Linux-EOY2026)
