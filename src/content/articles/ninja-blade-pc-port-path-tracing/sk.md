---
title: "Ninja Blade od FromSoftware sa vracia na PC ako neoficiálny port s path tracingom"
description: "Fanúšikovská statická rekompilácia verzie pre Xbox 360 prináša path tracing, 5K rozlíšenie, vysoké snímkovanie, DLSS aj FSR. Potrebujete vlastný disk."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Herné PC so svietiacimi komponentmi za skleneným bokom"
coverCredit: "Foto: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-správy, modding, gaming, path tracing]
date: 2026-12-20 07:17
image: /articles/ninja-blade-pc-port-path-tracing/share-sk.jpg
---

Ninja Blade, akčná hra z roku 2009 od štúdia FromSoftware, autora Elden Ringu, sa dá opäť hrať na moderných počítačoch, a to s path tracingom. Fanúšikovský projekt Ninja Blade Enhanced Edition Recomp, ktorý je na GitHube pod menom OriginalSwayze, mení verziu pre Xbox 360 na natívny program pre Windows s modernými grafickými možnosťami. Web DSOGaming o vydaní informoval 18. decembra.

## Hra, ktorú už nebolo možné kúpiť

Ninja Blade vyšla v roku 2009 pre Xbox 360 a PC. Patrí medzi menej známe tituly FromSoftware, je to rýchla akčná hra postavená na boji nindžu a množstve rýchlych interaktívnych scén (QTE). Verzia pre PC zmizla z predaja v roku 2022 a odvtedy ju na PC nie je možné legálne kúpiť.

Nový projekt nestavia na starej PC verzii, ale na verzii pre Xbox 360. Hráči musia mať vlastný obraz disku z vydania World, pričom podľa stránky projektu sa iné regionálne verzie nemusia spustiť. Balík neobsahuje grafiku, zvuk, video ani dáta úrovní a stránka žiada používateľov, aby obrazy diskov nežiadali ani nezdieľali.

## Ako port funguje

Ide o statickú rekompiláciu. Pôvodný kód pre Xbox 360 sa prekladá do natívneho kódu pre PC, ktorý beží na vlastnom behovom prostredí s rendererom Direct3D 12 napísaným pre tento projekt. Žiadny emulátor sa nepoužíva. Podľa stránky na GitHube bolo všetkých 3 412 shaderov hry vopred prevedených do Direct3D 12. Práca stavia na nástrojoch XenonRecomp a XenosRecomp od hedge-dev a čerpá z emulátora Xenia a z ReXGlue.

## Path tracing a moderné nastavenia

Hlavnou novinkou je path tracing. Podľa DSOGaming pridáva do celej hry raytracované tiene, okolité svetlo, odrazené svetlo a odrazy. Klávesom F2 sa dá prepínať medzi novým osvetlením a pôvodným vzhľadom z Xboxu 360.

Interné rozlíšenie siaha až po 5120 × 2880, zatiaľ čo konzola mala 1280 × 720. Port podporuje obrazovky 21:9 aj 32:9 s upraveným rozložením HUD. Snímkovanie sa dá nastaviť na 60, 120, 144, 165 a 240 FPS alebo bez obmedzenia, hoci hodnoty nad 30 FPS sú stále experimentálne. K dispozícii sú NVIDIA DLSS a DLAA, AMD FSR, generovanie snímok aj HDR.

Medzi ďalšie novinky patrí podpora klávesnice a myši, úplné premapovanie ovládania, dlhšie okná pre QTE s možnosťou držania tlačidla, fotorežim, všetkých 50 achievementov, galéria nepoužitého obsahu vytiahnutého z vlastného disku a podpora vlastných balíkov textúr.

## Požiadavky a výhrady

Port vyžaduje 64-bitový Windows 10 alebo 11, procesor s AVX a grafickú kartu s DirectX 12. Ray tracing a path tracing potrebujú podporu DXR 1.1, DLSS vyžaduje kartu NVIDIA RTX a generovanie snímok DLSS kartu série RTX 40 alebo novšiu. Inštalácia zaberie približne 4 GB.

Stránka projektu otvorene uvádza, že práca stále prebieha. Port je zatiaľ otestovaný na jedinom počítači s RTX 4090 a celá hra ešte nie je na porte dohraná. Projekt hľadá testerov. Je to bezplatné fanúšikovské dielo bez prepojenia na FromSoftware či Microsoft a bez ich schválenia.

## Čo to znamená pre vás

Ak ešte máte Ninja Blade pre Xbox 360, je to najjednoduchší spôsob, ako si ju zahrať na súčasnom PC, a navyše s oveľa lepším vzhľadom ako originál. Počítajte s chybami, port je nový a málo otestovaný. Bez disku sa dnes k hre legálne nedostanete.

Zdroj: [DSOGaming](https://www.dsogaming.com/news/fromsoftwares-ninja-blade-gets-unofficial-pc-port-with-path-tracing/), [GitHub](https://github.com/OriginalSwayze/ninja-blade-enhanced-edition-recomp)
