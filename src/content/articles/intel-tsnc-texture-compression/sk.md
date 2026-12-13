---
title: "Intel zverejnil open source neurálnu kompresiu textúr TSNC, ktorá ich zmenší až 18-krát"
description: "Intel vydal Texture Set Neural Compression pod licenciou MIT. Celé sady PBR textúr ukladá do malej neurónovej siete a latentných plôch vo formáte BC1."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Grafická karta pre stolový počítač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-správy, open source, vývoj hier, grafika]
date: 2026-12-13 07:26
image: /articles/intel-tsnc-texture-compression/share-sk.jpg
---

Intel vydal Texture Set Neural Compression (TSNC), open source technológiu neurálnej kompresie pre renderovanie v reálnom čase, a označil ju za „predčasný vianočný darček pre vývojárov“. O vydaní informoval v piatok 11. decembra portál Phoronix. Kód je na GitHube pod licenciou MIT a podľa Intelu dokáže zmenšiť pamäťovú stopu textúr materiálov až 18-krát v porovnaní s nekomprimovanými textúrami.

## Celý materiál naraz

Moderné hry používajú fyzikálne založené renderovanie (PBR), pri ktorom každý materiál opisuje niekoľko textúrových máp: základná farba, normály, drsnosť, kovovosť, okolité zatienenie a ďalšie. Tieto sady zaberajú miesto na disku, prenosové pásmo pri streamovaní, videopamäť aj priepustnosť pamäte GPU.

Bežná bloková kompresia, napríklad formáty BC v DirectX, spracúva každú mapu zvlášť. Podľa vývojárskej stránky Intelu TSNC namiesto toho zakóduje celú sadu textúr do kompaktnej latentnej reprezentácie a malého viacvrstvového perceptrónu (MLP), teda jednoduchej neurónovej siete. Aplikácia počas behu vyhodnotí MLP a zrekonštruuje potrebné kanály. Latentné plochy sú uložené vo formáte BC1, takže GPU môže naďalej využívať existujúci hardvér na vzorkovanie a filtrovanie textúr.

## Čísla

Príklad od Intelu pracuje s tromi textúrami s rozlíšením 4096 x 4096, kompresia bežala na procesore Intel Core Ultra 9 285K:

- Bez kompresie: 192 MB
- Bežná kompresia BC7, BC5 a BC1: 40 MB, teda 4,8-krát menej
- TSNC s profilom „High“: 20 MB, teda 9,6-krát menej
- TSNC s profilom „Low“: 10,63 MB, teda približne 18-krát menej

Intel uvádza, že metóda zachováva „prakticky použiteľnú“ vizuálnu kvalitu, jeho stránka však neuvádza číselné merania kvality ani údaje o čase snímky.

## Čo obsahuje SDK

Vydanie obsahuje rozhrania v C a C++ na kompresiu a dekompresiu, rozhranie HLSL na dekompresiu priamo v shaderoch a tri nástroje pre príkazový riadok: `tsnc_encoder`, `tsnc_decoder` a `tsnc_dump`, ktorý zobrazí hlavičku balíka, parametre siete a latentné plochy. K dispozícii je aj grafický TSNC Editor na interaktívnu kompresiu, živý náhľad a diagnostiku.

Kód je navrhnutý ako multiplatformový, skripty na zostavenie však zatiaľ cielia na Windows 11 a Direct3D 12. Minimálnou požiadavkou je D3D12 so Shader Model 6.2, čo podľa Intelu pokrýva prakticky každé zariadenie s D3D12.

Hardvérovo akcelerovaná dekompresia využíva rozhranie D3D12 LinAlg na GPU s maticovými jednotkami, napríklad XMX od Intelu. Potrebuje DirectX 12 Agility SDK 1.621 a Shader Model 6.10. Intel sa sústreďuje hlavne na grafiky Arc série B, podľa firmy však vzorkovanie cez LinAlg overili aj na kartách NVIDIA RTX 4000 a 5000 a AMD RX 9000, pričom môže byť potrebná podpora v ovládačoch. Pre ostatný hardvér existuje záložná cesta založená na operáciách FMA. Podľa Phoronixu väčšina funkcií funguje aj na grafikách Arc série A.

Stránka Intelu ako súvisiacu prácu uvádza štúdiu autorov Belcour a Benyoub z roku 2025 o hardvérovo akcelerovanej neurálnej blokovej kompresii textúr.

## Čo to znamená pre vašu firmu

Pre herné štúdiá a každého, kto dodáva 3D softvér v reálnom čase, napríklad vizualizácie, digitálne dvojčatá či výcvikové aplikácie, tvoria textúry často najväčšiu časť sťahovaných dát a bývajú príčinou nedostatku videopamäte. Nástroj pod licenciou MIT sa dá vyskúšať a začleniť bez licenčných rokovaní. Pred nasadením je dobré otestovať TSNC na vlastných dátach, pretože Intel nezverejnil merania kvality ani výkonu, a overiť, ako sa réžia neurálneho dekodéra zmestí do rozpočtu snímky na GPU, ktoré používatelia naozaj majú.

Zdroj: [Phoronix](https://www.phoronix.com/news/Intel-Texture-Set-Neural-TSNC), [Intel](https://www.intel.com/content/www/us/en/developer/topic-technology/gamedev/tsnc.html)
