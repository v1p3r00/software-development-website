---
title: "Windows 11 dostane natívny ovládač NVMe, najprv pre testerov Insider"
description: "Ovládač, ktorý už používa Windows Server, mieri do kanála Canary. V serverových testoch zrýchlil malé náhodné čítanie až o 65 percent."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "Disk SSD NVMe"
coverCredit: "Foto: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-správy, hardware, windows]
date: 2026-12-25 07:35
image: /articles/windows-11-native-nvme-driver/share-sk.jpg
---

Microsoft pripravuje natívny ovládač úložísk NVMe aj pre Windows 11. Ako prví ho majú dostať testeri v kanáli Canary programu Windows Insider. Tom's Hardware o pláne informuje 24. decembra na základe prednášky, ktorú mal v auguste na konferencii Future of Memory and Storage Greg Garbern, vedúci manažér softvérového vývoja v Microsofte. Záznam vyšiel až pred niekoľkými týždňami.

## Zatiaľ nie je v každom zostavení

Podľa prednášky má ovládač prísť do kanála Canary ešte tento rok, v zostavení 29500 alebo vyššom. Canary je už v rozsahu 29700, preto Tom's Hardware upozorňuje, že nasadenie na bežné počítače môže meškať. Pre verejnú verziu Windows 11 termín nie je známy.

## Prečo je starší spôsob pomalší

NVMe je protokol moderných diskov SSD, navrhnutý na spracovanie mnohých paralelných radov požiadaviek. Windows ich doteraz cez softvérový most prekladal na príkazy SCSI, teda na starší protokol pre úložiská. Tento krok obmedzuje výhody paralelných radov a zaťažuje procesor. Prvá špecifikácia NVMe pritom vyšla pred viac ako 15 rokmi.

Windows Server dostal natívnu podporu asi pred rokom. Uvádzaný prínos bol až o 78 percent vyšší výkon pri náhodnom čítaní a až o 47 percent nižšie zaťaženie procesora.

## Kde sa rozdiel prejaví

Merania StorageReview, ktoré článok cituje, ukazujú, že prínos výrazne závisí od typu práce:

- **náhodné čítanie 4K:** zo 6,1 na 10,06 GiB/s, približne o 65 percent viac
- **náhodné čítanie 64K:** zo 74,3 na 91,2 GiB/s, približne o 23 percent viac
- **sekvenčný zápis 64K:** zo 44,7 na 50,1 GiB/s, približne o 12 percent viac
- **sekvenčné čítanie 64K:** prakticky bez zmeny
- **sekvenčný zápis 128K:** o 0,8 percenta pomalší

Pri kopírovaní veľkých súborov by sa teda zmenilo len málo. Rozdiel vidno pri množstve malých, rozptýlených čítaní.

## Trik s registrom už nefunguje

Krátko po vydaní pre servery našli používatelia úpravu registra, ktorá rovnaký ovládač zapla aj v bežnom Windows. Jeden z testov nameral na disku Crucial T705 v niektorých úlohách zlepšenie až o 85 percent, iný až o 22 percent rýchlejší náhodný zápis. Microsoft tento postup do niekoľkých mesiacov zablokoval.

Firma pracuje aj na tom, aby Windows lepšie zaobchádzal s rýchlou vyrovnávacou pamäťou SLC v diskoch SSD, a na značkách Dataset Management. Tie disku hovoria, ktoré dáta patria k sebe. Ak ich firmvér radiča využije, môže sa znížiť opotrebenie disku.

## Čo to znamená pre vašu firmu

Dnes nemusíte nič kupovať ani inštalovať. Zostavenia Canary slúžia na testovanie, na pracovné počítače ich nedávajte. Ak vo firme prevádzkujete na počítačoch s Windows databázy, virtuálne stroje alebo kompilujete veľký softvér, po vydaní stabilnej verzie sa oplatí urobiť vlastné merania. Nákup hardvéru pre bežnú kancelársku prácu podľa týchto čísel neplánujte, pochádzajú zo serverových testov a skorých pokusov.

Zdroj: [Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders)
