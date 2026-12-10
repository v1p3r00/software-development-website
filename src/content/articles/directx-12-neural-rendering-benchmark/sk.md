---
title: "Benchmark Evolve ukazuje až 9,6-krát rýchlejšie neurónové vykresľovanie v DirectX 12 na GPU NVIDIA, AMD a Intel"
description: "Traverse Research testovala neural radiance caching cez nové DirectX API LinAlg. NVIDIA vedie v podpore ovládačov, AMD a Intel majú ešte medzery."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Pasívne chladená grafická karta s výstupom HDMI"
coverCredit: "Foto: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-správy, hardvér, hry]
date: 2026-12-10 07:13
---

Spoločnosť Traverse Research, ktorá vyvíja GPU benchmark Evolve, zverejnila výsledky testov neurónového vykresľovania cez DirectX 12 na kartách viacerých výrobcov. Podľa výsledkov zverejnených 7. decembra je beh malej neurónovej siete cez nové API Linear Algebra (LinAlg) od Microsoftu 4,1 až 9,6-krát rýchlejší než rovnaká práca s bežnými shadermi na súčasných grafických kartách NVIDIA, AMD a Intel. Wccftech o zisteniach informoval 9. decembra.

## Čo sa testovalo

Microsoft pridal LinAlg do DirectX 12 spolu so Shader Model 6.10 a Agility SDK 1.621. Vývojári hier tak dostávajú jednotný spôsob nezávislý od výrobcu, ako využiť maticový hardvér moderných GPU, napríklad Tensor jadrá od NVIDIA, na úlohy strojového učenia v rámci jednej snímky.

Traverse Research ho použila na Neural Radiance Caching (NRC), techniku, ktorú NVIDIA Research prvýkrát publikovala v roku 2021. Malá neurónová sieť sa počas vykresľovania učí odhadovať nepriame osvetlenie, čím znižuje náklady na výpočet ďalších odrazov svetla. Hybridný renderer v Evolve štandardne beží v 1440p, globálne osvetlenie a odrazy v polovičnom rozlíšení. Skóre NRC meria len inferenciu, ktorá prebieha trikrát za snímku, tréning nezahŕňa.

LinAlg ponúka tri rozsahy s názvami Thread, ThreadGroup a Wave. Líšia sa tým, ako sa práca rozdeľuje na GPU, a nie každý výrobca ich zatiaľ podporuje všetky.

## Čísla

Tabuľka porovnáva medián času inferencie na snímku pri bežnej softvérovej implementácii a pri najrýchlejšom režime LinAlg na danej karte:

| GPU | Bežné shadery | Najrýchlejší LinAlg | Zrýchlenie |
|---|---|---|---|
| NVIDIA GeForce RTX 5070 Ti | 2,306 ms | 0,240 ms | 9,6x |
| NVIDIA GeForce RTX 4090 | 1,240 ms | 0,163 ms | 7,6x |
| Intel Arc B390 (integrovaná) | 17,066 ms | 2,421 ms | 7,0x |
| AMD Radeon RX 9070 XT | 1,546 ms | 0,379 ms | 4,1x |

Wccftech upozorňuje, že tieto čísla opisujú jednu úlohu vykresľovania, nie celkový počet snímok za sekundu v hrách.

## Nerovnomerná podpora ovládačov

Podľa Traverse Research vývojársky ovládač NVIDIA 635.05 podporuje všetky tri rozsahy LinAlg. Intel podporuje Wave, nepodporuje ThreadGroup a v režime Thread mu chýbajú dve tréningové operácie, preto benchmark na hardvéri Intel Thread vypína. AMD podporuje Wave a Thread, nie však ThreadGroup, a jeho režim Thread je pomalý. Pri inferencii je len asi 1,1-krát rýchlejší než softvérová cesta a spätný krok tréningu trval približne 40 ms na snímku oproti 0,151 ms s bežnými shadermi.

Ovládače sa rýchlo menia. Ovládač AMD 26.20.12.04, ktorý zatiaľ nie je na bežných stránkach na stiahnutie, zrýchlil inferenciu v režime Thread približne 1,7-krát oproti staršiemu 26.20.12.01. Pri NVIDIA prechod z ovládača 621.40 na 635.05 zrýchlil ThreadGroup asi o 7 percent, ale Thread spomalil zhruba o 10 percent. Traverse Research uzatvára, že najlepší rozsah závisí od výrobcu a ovládača, a odporúča benchmark po aktualizácii ovládačov spustiť znova. Pripravuje aj ďalší príspevok s podrobnosťami implementácie.

## Čo to znamená pre vás

Pre hráčov na PC sa zo dňa na deň nič nemení. Hry musia najprv prejsť na Shader Model 6.10 a techniky ako NRC, a ovládače použité v testoch sú vývojárske verzie, nie bežné vydania. Výsledky však ukazujú, že rovnaký kód neurónového vykresľovania teraz môže bežať na vyhradenom AI hardvéri všetkých troch výrobcov GPU cez jedno štandardné API, bez rozšírení konkrétnych výrobcov. Podľa Wccftech by API mohlo poslúžiť aj na neurónovú kompresiu textúr, neurónové materiály a AI odšumovače pre ray tracing. Majitelia kariet AMD a Intel budú na plný prínos potrebovať aktualizácie ovládačov. Kto je zvedavý, môže si Evolve stiahnuť a porovnať vlastné výsledky v rebríčkoch.

Zdroj: [Wccftech](https://wccftech.com/directx-12-neural-rendering-delivers-up-to-9-6x-faster-ai-inference-across-nvidia-amd-intel-gpus-in-new-evolve-benchmarks/), [Traverse Research](https://www.evolvebenchmark.com/blog-posts/neural-radiance-caching-linear-algebra/), [Microsoft DirectX blog](https://devblogs.microsoft.com/directx/agility-sdk-1-621-retail-and-shader-model-6-10/)
