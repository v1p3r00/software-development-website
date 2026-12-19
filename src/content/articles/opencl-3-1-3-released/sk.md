---
title: "Khronos vydáva OpenCL 3.1.3 s rozšírením cooperative matrix pre úlohy AI a HPC"
description: "OpenCL 3.1.3 je malá aktualizácia špecifikácie. Jej jediné nové rozšírenie cl_khr_cooperative_matrix prináša maticové operácie podobné Vulkanu."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-správy, open source, opencl, gpu]
date: 2026-12-19 07:01
image: /articles/opencl-3-1-3-released/share-sk.jpg
---

Konzorcium Khronos Group zverejňuje OpenCL 3.1.3, najnovšiu opravnú verziu otvoreného štandardu pre paralelné programovanie na GPU, CPU a ďalších akcelerátoroch. Špecifikácia bola na GitHube označená 17. decembra 2026 a Phoronix o vydaní informuje 18. decembra. Väčšina zmien sú drobné spresnenia, aktualizácia však prináša jeden výrazný prírastok: rozšírenie cl_khr_cooperative_matrix zamerané na inferenciu strojového učenia a vysokovýkonné výpočty (HPC).

## Na čo slúži cooperative matrix

Moderné GPU obsahujú vyhradený hardvér na násobenie malých matíc, čo je základná operácia neurónových sietí aj mnohých vedeckých programov. Rozšírenia cooperative matrix dávajú programátorom prenosný spôsob, ako tento hardvér využiť. Namiesto toho, aby každé vlákno spracúvalo vlastný kúsok dát, skupina vlákien spolupracuje na jednej dlaždici matice a ovládač operáciu priradí maticovým jednotkám daného čipu.

Phoronix opisuje nové rozšírenie OpenCL ako podobné rozšíreniu VK_KHR_cooperative_matrix vo Vulkane, ktoré vývojári pre Vulkan používajú už istý čas. Verzia pre OpenCL prijíma aj kód SPIR-V cooperative matrix, takže kompilátory, ktoré už generujú SPIR-V pre výpočty vo Vulkane, môžu s rovnakými stavebnými prvkami cieliť aj na OpenCL.

Phoronix o práci na cooperative matrix pre OpenCL informoval už skôr v roku 2026. Verziou 3.1.3 sa rozšírenie stáva oficiálnou súčasťou zverejnenej špecifikácie. Pokračuje aj práca na kompilátoroch: RFC na komunitnom fóre LLVM navrhuje zmeny vo front-ende Clang pre rozšírenie cooperative matrix v jazyku OpenCL C.

## Malá opravná verzia

Phoronix poznamenáva, že OpenCL 3.1.3 prináša oproti predchádzajúcej verzii len niekoľko zmien. Predošlá aktualizácia OpenCL 3.1.2 povýšila rozšírenie cl_khr_command_buffer, ktoré slúži na zaznamenanie a opakované prehrávanie sekvencií príkazov. Samotné vydanie na GitHube obsahuje len riadok „OpenCL 3.1 Specification v3.1.3“ a súbory špecifikácie, dlhý zoznam zmien teda neexistuje.

## Kde je OpenCL dnes

V oblasti AI OpenCL zatienili platformy konkrétnych výrobcov, najmä CUDA od NVIDIE, štandard je však stále široko implementovaný a v open source prostredí má dôležité miesto. Medzi nedávne míľniky, o ktorých Phoronix píše, patrí PoCL 7.2 so splnením testov zhody OpenCL 3.0 na procesoroch RISC-V a x86_64 a prvá certifikovaná implementácia OpenCL 3.1, ovládač Rusticl z Mesy na čipoch Apple M1 a M2 pod Asahi Linuxom.

Phoronix neuvádza žiadneho výrobcu, ktorý by už podporu cl_khr_cooperative_matrix dodával v ovládači. Ako pri väčšine rozšírení od Khronosu bude podpora závisieť od toho, kedy ju výrobcovia GPU a open source projekty ovládačov v nasledujúcich mesiacoch pridajú.

## Čo bude ďalej

Rozhodujúce bude rozšírenie v praxi. Open source ovládače, napríklad Rusticl, by ho mohli sprístupniť na hardvéri, ktorý už podporuje cooperative matrix vo Vulkane, keďže základné operácie sú podobné. Pre vývojárov bude dôležité, keď sa objaví vo vydaných ovládačoch a v kompilátoroch, ktoré generujú kód pre OpenCL.

## Čo to znamená pre vašu firmu

Firmy, ktoré prevádzkujú inferenciu alebo numerické výpočty na rôznorodom hardvéri, alebo sa nechcú viazať na jedného výrobcu GPU, dostávajú štandardný spôsob, ako cez OpenCL využiť hardvér na zrýchlenie maticových operácií. Praktický prínos je ešte vzdialený, pretože ovládače musia dobehnúť špecifikáciu. Tímy, ktoré udržiavajú kód OpenCL pre AI alebo HPC, by mali sledovať, ktorí výrobcovia rozšírenie pridajú, a s príchodom podpory ho otestovať.

Zdroj: [Phoronix](https://www.phoronix.com/news/OpenCL-3.1.3-Released), [Khronos Group na GitHube](https://github.com/KhronosGroup/OpenCL-Docs/releases/tag/v3.1.3)
