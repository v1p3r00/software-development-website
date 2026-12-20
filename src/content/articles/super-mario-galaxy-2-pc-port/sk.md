---
title: "Fanúšikovský projekt FaceShip prináša Super Mario Galaxy 2 na PC s path tracingom a DLSS"
description: "Neoficiálny open source port prekladá hru z Wii do jazyka Rust a pridáva path tracing, DLSS Ray Reconstruction, HDR a neobmedzené fps."
cover: "/images/library/lib-gaming-wii/cover.webp"
coverAlt: "Konzola Nintendo Wii s ovládačmi"
coverCredit: "Foto: Matthew Paul Argall / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo_Wii_Video_Game_Console_Pal.JPG"
tags: [it-správy, modding, gaming, nintendo]
date: 2026-12-20 07:43
image: /articles/super-mario-galaxy-2-pc-port/share-sk.jpg
---

Neoficiálny open source projekt FaceShip premenil Super Mario Galaxy 2, plošinovku Nintenda pre Wii z roku 2010, na natívnu hru pre PC. Port, ktorý na GitHube zverejňuje vývojár pod menom tangerineturtle1, prekladá pôvodný kód hry do jazyka Rust a pridáva funkcie, aké Wii nikdy nemalo: experimentálny path tracing, NVIDIA DLSS Ray Reconstruction, výstup v HDR a neobmedzený počet snímok za sekundu. O vydaní tento týždeň informovali Wccftech a DSOGaming.

## Ako port funguje

FaceShip využíva statickú rekompiláciu. Namiesto emulácie hardvéru Wii počas hrania projekt vopred preloží spustiteľný súbor hry pre procesor PowerPC do kódu v jazyku Rust. Výsledok beží na PC natívne, bez klasického emulátora. O grafiku sa stará vlastný renderer postavený na Vulkane.

Port neobsahuje žiadny obsah od Nintenda. Podľa Wccftech musia hráči použiť vlastnú kópiu pôvodného severoamerického vydania pre Wii, pretože projekt chránené herné súbory nedistribuuje. Aj DSOGaming uvádza, že port neobsahuje herné dáta. Verzia 1.0.1 už opravila niekoľko problémov s inštaláciou.

## Path tracing a moderná grafika

Hlavnou novinkou je experimentálny hardvérovo akcelerovaný path tracing. Rieši nepriame osvetlenie, odrazy, tiene počítané sledovaním lúčov a svietiace povrchy v celej hre. Podľa DSOGaming ho môže použiť každá grafická karta s podporou ray tracingu vo Vulkane. Majitelia kariet NVIDIA RTX dostávajú na odšumovanie DLSS Ray Reconstruction, ostatné karty používajú vlastný odšumovač portu.

Wccftech upozorňuje, že porovnania s path tracingom v predstavovacom traileri boli renderované offline v 4K pri 60 fps s DLSS Ray Reconstruction v režime Quality a štyrmi odrazmi svetla. Výkon v reálnom čase na bežnom hardvéri bude pravdepodobne nižší.

Ďalšie funkcie pripomínajú moderné vydanie pre PC:

- Upscaling cez NVIDIA DLSS, AMD FSR 3.1 a Intel XeSS a generovanie snímok cez DLSS a AMD.
- NVIDIA Reflex pre nižšiu odozvu.
- Výstup HDR10 a scRGB s kalibráciou.
- Neobmedzený počet snímok, pričom medzi pôvodné 60 Hz aktualizácie hernej logiky sa dopočítavajú ďalšie snímky.
- Podpora ultraširokých a superširokých monitorov až do pomeru 32:9, so širším záberom namiesto natiahnutia obrazu.
- Interné rozlíšenie vykresľovania až do 8K.
- Textúry vylepšené pomocou AI so štvornásobným rozlíšením v každej osi, generované lokálne z hráčových vlastných súborov.
- Podpora moderných ovládačov s úplným premapovaním a experimentálny režim kina vo VR cez OpenXR.

DSOGaming dopĺňa, že port cez SDL 3 podporuje klávesnicu a myš, XInput aj ovládače PlayStation a Switch a ponúka režim Co-Star pre druhého hráča.

## Platformy a plány

Hlavnou platformou je Windows. Existujú aj experimentálne verzie pre Linux a Macy s Apple Silicon, chýba im však niekoľko renderovacích funkcií z Windowsu a prešli menším testovaním. Vývojár plánuje online kooperáciu, VR so šiestimi stupňami voľnosti, ďalšiu prácu na path tracingu a editor úrovní na tvorbu a zdieľanie vlastných planét.

FaceShip nadväzuje na sériu fanúšikovských natívnych PC verzií starších hier od Nintenda, ktoré vznikajú pomocou dekompilácie a rekompilácie. Projekt bol prvýkrát predstavený na Reddite. Ani jeden zo zdrojov neuvádza žiadnu reakciu Nintenda.

## Čo to znamená pre vás

Ak vlastníte Super Mario Galaxy 2 pre Wii, FaceShip vám umožní hrať ho na PC vo vysokom rozlíšení a s vysokou snímkovou frekvenciou, s osvetlením, aké pôvodný hardvér nedokázal. Potrebujete vlastné legálne získané herné súbory a path tracing je zatiaľ experimentálny, preto počítajte s vysokými nárokmi na hardvér. Najúplnejšia je zatiaľ verzia pre Windows.

Zdroj: [Wccftech](https://wccftech.com/super-mario-galaxy-2-gets-a-native-pc-port-with-path-tracing-nvidia-dlss-ray-reconstruction-hdr-and-uncapped-fps/), [DSOGaming](https://www.dsogaming.com/news/super-mario-galaxy-2-remastered-on-pc-with-path-tracing/)
