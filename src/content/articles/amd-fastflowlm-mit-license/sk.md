---
title: "AMD FastFlowLM 1.0.17 má celý kód pod licenciou MIT"
description: "Nástroj, ktorý spúšťa jazykové modely na NPU v notebookoch Ryzen AI, končí so zmiešanými licenciami a pridáva 17 modelov vrátane Gemma 4 26B."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Notebook otvorený na servis"
coverCredit: "Foto: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-správy, open-source, ai, amd]
date: 2026-12-22 07:10
image: /articles/amd-fastflowlm-mit-license/share-sk.jpg
---

FastFlowLM od AMD, program na spúšťanie jazykových modelov na jednotke NPU v procesoroch Ryzen AI, je odteraz celý pod licenciou MIT. Zmenu prináša verzia 1.0.17, ktorá vyšla 21. decembra, informuje Phoronix. Vydanie pridáva aj podporu 17 ďalších modelov, medzi nimi Gemma 4 26B.

## Čo FastFlowLM robí

Novšie notebookové čipy Ryzen AI obsahujú NPU, samostatnú jednotku na výpočty AI. FastFlowLM je behové prostredie, vďaka ktorému jazykové modely bežia na tejto jednotke priamo v počítači používateľa. Vychádza z univerzitného výskumu a jeho vývojári prešli v lete do AMD. Od augusta je súčasťou ROCm, súboru softvéru AMD na výpočty na GPU a pre AI.

Podľa Phoronixu je to práve FastFlowLM, vďaka čomu sa dá NPU v čipoch Ryzen AI tento rok v Linuxe zmysluplne využiť. Používa ho aj server Lemonade AI a najnovšie Unsloth Desktop.

## Od uzavretých častí k MIT za jeden mesiac

Projekt sa označoval za otvorený už predtým, niektoré časti však boli dostupné iba ako skompilované súbory. Týkalo sa to knižníc jadra programu, kódu bežiaceho na NPU a súčastí na prácu s váhami modelov.

Prvý krok prišiel začiatkom decembra s verziou 1.0.15. Poznámka zo 4. decembra uvádza, že „návrh backendu FLM pre NPU je teraz úplne otvorený“. Chýbajúce časti sú v priečinku flm-dev-kit aj s návodom na zostavenie. Michael Larabel z Phoronixu píše, že na poznámku natrafil web až pri prezeraní vydania, pretože samotné oznámenie ju nespomínalo.

Licencie však zostali zmiešané, osobitné podmienky platili pre binárne súbory a pre behové prostredie. Verzia 1.0.17 tento rozdiel odstraňuje a licencia MIT platí pre celý kód.

Jedna uzavretá časť zostáva mimo projektu. Firmvér samotnej NPU je naďalej binárny súbor, ktorý linuxové distribúcie dodávajú v balíku linux-firmware.

## Čo je ešte nové

Experimentálna súčasť OGA-HIPEP, ktorá na zrýchlenie využíva GPU, po aktualizácii podporuje najnovšie možnosti Linuxu. Na Linux sa prvýkrát dostala vo verzii 1.0.16.

## Čo to znamená pre vašu firmu

Licencia MIT dovoľuje komerčné použitie, úpravy aj zabudovanie do uzavretých produktov. Hlavnou podmienkou je, že text o autorských právach a licencii zostane pri softvéri. Ak chcete do vlastného programu zabudovať lokálnu funkciu AI, už nemusíte skúmať rozdielne podmienky pre jednotlivé súbory.

Keď model beží v notebooku, dokumenty netreba posielať do cloudovej služby. To môže uľahčiť prácu s dôvernými materiálmi, prístupové práva a údaje uložené v zariadení však treba strážiť aj naďalej.

Pred nákupom alebo začiatkom projektu si overte dve veci. FastFlowLM je určený pre NPU v čipoch Ryzen AI, na inom hardvéri teda nepomôže. Jazykové modely majú vlastné licencie a licencia MIT samotného programu sa na ne nevzťahuje. Údaje o rýchlosti novej verzie Phoronix neuvádza, najlepším podkladom na rozhodnutie je preto skúška s vlastnými dokumentmi.

Zdroj: [Phoronix](https://www.phoronix.com/news/AMD-FastFlowLM-1.0.17), [Phoronix (2026-12-07)](https://www.phoronix.com/news/FastFlowLM-Fully-Open-Source)
