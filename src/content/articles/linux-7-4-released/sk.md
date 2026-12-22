---
title: "Vyšiel Linux 7.4: AMD HDMI 2.1 je predvolene zapnuté a pribudla podpora ovládačov Switch 2"
description: "Posledné jadro roku 2026 predvolene zapína HDMI 2.1 na kartách AMD, podporuje ovládače pre Switch 2 a headset Steam Frame a zrýchľuje Btrfs aj plánovač."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, amd, gaming]
date: 2026-12-22 07:42
image: /articles/linux-7-4-released/share-sk.jpg
---

Linux 7.4 je vonku od 20. decembra a je to posledná verzia jadra v roku 2026. Používatelia stolových počítačov si najskôr všimnú, že podpora HDMI 2.1 je na grafických kartách AMD odteraz predvolene zapnutá. Vydanie prináša aj podporu nových herných ovládačov, handheldov a notebookov a zrýchlenia od súborových systémov až po plánovač procesora.

Linus Torvalds v oznámení, ktoré cituje GamingOnLinux, píše o „dosť veľkom poslednom týždni“ na záver veľkého vydania. Väčšinu zmien v ňom tvorili sieťová časť a ovládače GPU, pribudli aj neskoré opravy virtualizácie KVM.

## HDMI 2.1 bez obchádzok

S HDMI 2.1 dokážu karty AMD na kompatibilných obrazovkách zobrazovať 4K pri 120 Hz. Podľa GamingOnLinux je súčasťou aj variabilná obnovovacia frekvencia cez HDMI, FreeSync a automatický režim nízkej odozvy (ALLM).

Niektorí čitatelia webu upozorňujú, že 4K pri 120 Hz používajú už roky. Iní v diskusii vysvetľujú, že to doteraz vyžadovalo obmedzenú farebnú informáciu, vlastné záplaty alebo adaptér z DisplayPortu na HDMI. Majiteľ webu Liam Squires-Hand uvádza ako dôvod dlhého čakania to, že HDMI Forum neschválilo otvorenú implementáciu.

## Ovládače, handheldy a VR

- **Nintendo Switch 2:** fungujú Joy-Con 2, Pro Controller aj ovládač GameCube, zatiaľ len cez USB. Prácu financovala firma Valve.
- **Steam Frame:** headset od Valve má základnú podporu vrátane Wi-Fi 7, Bluetooth a úložiska.
- **Handheldy:** pribudlo riadenie spotreby pre ROG Xbox Ally X, ovládanie nabíjania pre AYANEO 2S a OneXPlayer Apex a podpora modelu OneXPlayer 3.
- **Príslušenstvo:** nový ovládač zobrazuje stav batérie a nabíjania viacerých herných myší Pulsar.

## Výkon a nové čipy

AMD PerfOpt sa automaticky zapína na podporovaných integrovaných grafikách Radeon, kde znižuje réžiu pri prístupe do systémovej pamäte. Oprava plánovača rieši úlohy, ktoré uviazli na pomalších jadrách Ryzen, kým rýchlejšie nemali čo robiť. Btrfs rýchlejšie klonuje súbory a Ext4 má voliteľné zrýchlenie veľkých zápisov.

Phoronix vo vlastnom porovnaní nameral medzi dlhodobo podporovaným jadrom 5.10 a verziou 7.4 zlepšenie o 24 percent v geometrickom priemere, a to pri 83 percentách spotreby procesora. Nová verzia sa pripravuje aj na procesory AMD Zen 6 a obsahuje ranú podporu čipov Apple M4 a A18 Pro.

## Čo to znamená pre vás

Distribúcie s priebežnými aktualizáciami zvyčajne prinášajú nové jadro do niekoľkých týždňov, iné zostávajú pri staršej sérii a prenášajú do nej opravy. Ak máte kartu AMD pripojenú k televízoru, oplatí sa počkať práve na túto verziu. Ak potrebujete jadro s dlhoročnou podporou, dlhodobá verzia roku 2026 zatiaľ nie je oficiálne určená. Phoronix pripomína, že Greg Kroah-Hartman hovorí o 7.3 ako o pravdepodobnej voľbe.

Začleňovanie zmien do Linuxu 7.5 prebieha počas sviatkov a Torvalds má podľa oznámenia v schránke už asi sto žiadostí.

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-7.4-Released), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/linux-kernel-7-4-is-out-now-with-amd-hdmi-2-1-enabled-by-default-and-more-gaming-handheld-improvements/)
