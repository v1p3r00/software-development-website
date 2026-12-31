---
title: "Bezplatný nástroj zapína vypnuté jadrá v niektorých GTX 1650, v jednom teste až 2304"
description: "Nvidia predáva GTX 1650 s 896 jadrami CUDA. Majitelia po odomknutí hlásia 1536 alebo 2304 jadier a výsledok závisí od čipu, ktorý je na karte."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Grafická karta pre stolový počítač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-správy, hardware, modding]
date: 2026-12-31 07:29
image: /articles/gtx-1650-cuda-unlock-tool/share-sk.jpg
---

Majitelia základnej grafickej karty Nvidia GeForce GTX 1650 hlásia, že bezplatný nástroj zapol výpočtové jednotky, ktoré Nvidia z výroby vypla. Najväčší skok opisuje správa zverejnená na GitHube 30. decembra 2026. Karta podľa nej prešla z 896 jadier CUDA na 2304, teda na rovnaký počet, aký má RTX 2070. V inom prípade sa podarilo dosiahnuť 1536. Výsledky pochádzajú od používateľov a Notebookcheck, ktorý o väčšom odomknutí informoval, ho sám neskúšal.

## Prečo sa čísla líšia

Nvidia predávala GTX 1650 s tromi rôznymi čipmi. Z výroby má každý aktívnych 896 jadier, samotné čipy však nie sú rovnako veľké:

- **TU117:** najviac 1024 jadier, viac ich v čipe nie je
- **TU116:** najviac 1536 jadier
- **TU106:** najviac 2304 jadier, rovnaký čip majú aj RTX 2060 a RTX 2070

Vysvetľuje to však iba časť rozdielu. Čip TU106 má aj karta s 1536 jadrami, o ktorej píše Wccftech. Ide o model od MSI, ktorý na Reddite predstavil účet Bigmares. Úplné odomknutie tohto čipu priniesla až testovacia verzia nástroja z 30. decembra.

## Čo nástroj robí

Program sa volá NV UEFI Unlocker. Spúšťa sa z USB kľúča ešte pred operačným systémom a mení nastavenie čipu. Kartu neupraví natrvalo, preto treba postup po každom reštarte zopakovať. Písali sme o ňom už v súvislosti s [výpočtami pre AI](/sk/articles/nv-uefi-unlocker-rtx-tensor/) a podobný pokus nedávno pridal [256 jadier karte RTX 4080](/sk/articles/rtx-4080-hidden-cuda-cores/).

Secure Boot musí byť vypnutý, pokiaľ si program sami nepodpíšete pre svoj počítač. Podľa správy na GitHube sa ho takto neskôr podarilo spustiť.

## O koľko je karta rýchlejšia

Výsledky karty s 2304 jadrami zverejnil účet ZuzeTt. Merania vznikli na počítači s Linuxom:

- hrubý výpočtový výkon FP32 stúpol z 3,24 na približne 6 TFLOPS
- druhý test FP32 sa zlepšil o 32%
- test FP16, ktorý využíva tenzorové jadrá, vyskočil z 0,41 na 16,33 TFLOPS
- scéna v Blenderi sa vykreslila o 14% rýchlejšie

Rozdiel medzi prvým a posledným údajom veľa napovie. Karta má stále 4 GB pamäte a limit spotreby 90 W, a práve to ju pri skutočnej práci brzdí. Hry na nej nikto neskúšal.

Verziu s čipom TU116 vyskúšal kanál NJ Tech na YouTube v desiatich hrách pri rozlíšení 1080p. Podľa Notebookchecku nameral o 20 až 35% vyššiu priemernú snímkovú frekvenciu.

## Riziká

Časť jednotiek je vypnutá preto, že sú chybné. Po ich zapnutí môže počítač padať alebo počítať nesprávne. Režim spánku ani dlhodobá stabilita sa v teste ZuzeTt neoverovali a úplné odomknutie je zatiaľ hlásené iba z jednej karty.

## Čo to znamená pre vás

Bezplatný program GPU-Z ukáže, ktorý čip má vaša GTX 1650. Pri TU117 takmer nič nezískate. Pri TU116 alebo TU106 to môže byť zaujímavý pokus na náhradnom počítači, na stroji pre každodennú prácu však počkajte na stabilnú verziu. Za použitú kartu neplaťte viac len preto, že predajca sľubuje odomknutie.

Zdroj: [Notebookcheck](https://www.notebookcheck.net/Free-tool-unlocks-all-2-304-CUDA-cores-on-an-Nvidia-GTX-1650-as-many-as-the-RTX-2070-has.1492325.0.html), [GitHub](https://github.com/physicsdolphin/nv-uefi-unlocker/issues/449), [Wccftech](https://wccftech.com/nvidia-gpu-unlocking-craze-continues-gtx-1650-gets-71-more-cuda-cores-rtx-4050-laptop-gpu-doubles-ai-compute-throughput/)
