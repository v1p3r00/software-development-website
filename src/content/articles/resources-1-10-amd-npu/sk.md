---
title: "Resources 1.10 sleduje na Linuxe vyťaženie NPU od AMD"
description: "Záťaž Ryzen AI je vedľa údajov o CPU a GPU."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, open source, AMD]
date: 2026-02-01 18:15
---

Resources, open source monitor systému, ktorý bude od verzie 26.04 predvoleným nástrojom v Ubuntu, teraz dokáže zobraziť aj činnosť neurálnych procesorov v čipoch AMD Ryzen. OMG! Ubuntu 1. februára 2026 informoval, že Resources 1.10 pridáva monitorovanie NPU v reálnom čase a mení aj zobrazenie pamäte, rozpoznávanie aplikácií a prístupnosť.

## Monitorovanie NPU

Mnohé novšie procesory AMD Ryzen pre notebooky obsahujú NPU, samostatnú jednotku na efektívny beh AI úloh. Používatelia Linuxu doteraz mali málo možností, ako zistiť, či sa vôbec využíva. Resources 1.10 číta štatistiky NPU cez ovládač AMD XDNA a zobrazuje ich v reálnom čase, podobne ako grafy pre procesor, pamäť a grafickú kartu. Vyžaduje to jadro Linux 6.14 alebo novšie a aktualizovaný firmvér AMD NPU.

## Pamäť a rozpoznávanie aplikácií

Spotreba pamäte jednotlivých procesov teraz vychádza z VmRSS, teda z pamäte, ktorú proces skutočne zaberá. Čísla budú vyzerať vyššie ako v starších verziách, no podľa OMG! Ubuntu sú presnejšie. Resources teraz rozpozná aj aplikácie AppImage cez appimaged, programy spravované nástrojom Portable a sieťové rozhrania mostov LXC. Do vyhľadávania možno zadať zvislú čiaru a hľadať tak naraz viac názvov procesov.

## Prístupnosť a výkon

Názvy stĺpcov teraz čítajú aj čítačky obrazovky a zlepšila sa navigácia klávesnicou v zobrazeniach Aplikácie a Procesy. Pomocný proces, ktorý zbiera údaje, spotrebuje menej výkonu procesora a na riešenie problémov sa dajú zapnúť ladiace záznamy.

## Kde ho získať

Resources je napísaný v jazyku Rust s GTK4 a libadwaita a vyvíja sa na GitHube pod účtom nokyan. V Ubuntu 26.04 LTS bude predinštalovaný a nahradí tam GNOME System Monitor. Používatelia starších verzií Ubuntu a iných distribúcií môžu aktualizáciu nainštalovať z Flathubu.

Písali o tom aj: [Resources 1.10, poznámky k vydaniu](https://github.com/nokyan/resources/releases/tag/v1.10.0)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/resources-amd-npu-monitoring-linux), 1. februára 2026
