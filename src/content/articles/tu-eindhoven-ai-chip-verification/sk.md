---
title: "AI agenti Technickej univerzity v Eindhovene preveria celý návrh neuromorfného čipu za menej ako tri hodiny"
description: "Výskumníci použili AI agentov s otvorenými modelmi na vlastnom klastri Spike-1 na návrh a overenie RISC-V čipu inšpirovaného mozgom. Výroba sa plánuje na začiatok 2027."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Kremíkový wafer s dúhovými odleskami"
coverCredit: "Foto: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-správy, hardvér, umelá inteligencia]
date: 2026-12-11 07:15
image: /articles/tu-eindhoven-ai-chip-verification/share-sk.jpg
---

Výskumníci z Technickej univerzity v Eindhovene (TU/e) v Holandsku navrhli kompletný čip inšpirovaný mozgom, pričom im AI agenti pomáhali v každom kroku, od logického opisu až po záverečné kontroly vyrobiteľnosti. Po každej zmene návrhu dokážu agenti znova overiť celý čip za menej ako tri hodiny. Podľa univerzity takáto práca špecialistovi zvyčajne trvá mesiace. TU/e výsledok oznámila vo štvrtok 10. decembra a portál Wccftech o ňom informoval v ten istý deň.

Agenti bežali na Spike-1, vlastnom AI superpočítači TU/e, a namiesto komerčných cloudových služieb používali modely s otvorenými váhami. Citlivé dáta o návrhu tak nikdy neopustili prostredie univerzity. Projekt vedie Federico Corradi, docent neuromorfného počítania na TU/e, v spolupráci s inštitútom Eindhoven AI Systems Institute (EAISI). Podľa univerzity bude práca budúci týždeň ocenená na medzinárodnej konferencii o čipoch.

## Čip, ktorý sa ťažko overuje

Ide o systém na čipe s architektúrou RISC-V, ktorý spája malé procesorové jadro RV32I s asynchrónnym akcelerátorom impulzovej (spiking) neurónovej siete priamo na čipe, konkrétne s impulzovou dlaždicou 64 × 64 × 64. Je postavený na 130-nanometrovom procese SG13S od IHP a určený na rýchle a úsporné spracovanie AI blízko miesta, kde vznikajú dáta, napríklad na spracovanie zvuku, udalostné senzory a sledovanie biomedicínskych signálov.

Neuromorfné čipy napodobňujú mozog: krátke elektrické impulzy vysielajú len vtedy, keď prídu nové dáta na spracovanie. Vďaka tomu sú energeticky úspornejšie než čipy s pevným taktom, no ťažšie sa navrhujú a obzvlášť ťažko overujú, pretože chýba stály takt, ktorý by časovanie usporiadal.

Návrh prešiel kontrolou návrhových pravidiel (DRC) a porovnaním layoutu so schémou (LVS), ako aj časovou simuláciou na úrovni hradiel v troch výrobných rohoch, ktorá preveruje rýchlosť a spoľahlivosť pri rôznych výrobných podmienkach. Čip zatiaľ nebol vyrobený. Tape-out, teda odoslanie finálneho návrhu do výroby, je naplánovaný na začiatok roka 2027 a potom nasledujú laboratórne testy.

## Čo agenti robia a čo nie

TU/e opisuje úlohu agentov opatrne. Preberajú únavnú prácu s veľkým objemom, napríklad hľadajú vo veľmi dlhých záznamoch simulácií miesto, kde obvod zlyhá, a súčasne testujú mnoho možných opráv. Všetky kritické rozhodnutia robia ľudskí experti a aj Wccftech zdôrazňuje, že kľúčové architektonické voľby zostávajú na ľuďoch. Agenti zatiaľ nenavrhujú lepšie čipy ako experti. Či to raz dokážu, je podľa Corradiho "otvorená otázka, alebo len otázka času" (an open question, or just a matter of time). Tím plánuje kontrolovanú štúdiu, ktorá zmeria, koľko času AI postup skutočne ušetrí.

"Navrhovanie pokročilých čipov čoraz viac závisí od prístupu k výkonným výpočtovým zdrojom" (Designing advanced chips increasingly depends on access to powerful computing resources), uviedol Corradi. Vedecký riaditeľ EAISI Wim Nuijten dodal: "Toto ukazuje, prečo sme investovali do pokročilej výpočtovej infraštruktúry" (This demonstrates why we invested in advanced computing infrastructure).

## Klaster Spike-1

Spike-1 tvoria štyri systémy NVIDIA DGX B200 s celkovo 32 GPU Blackwell. Stojí v dátovom centre vo Fínsku, používa sa od roku 2025 a prevádzkujú ho TU/e Supercomputing Center a EAISI. Podľa univerzity patrí medzi prvé, ktoré na vlastnom klastri prevádzkujú otvorené modely špičkovej kvality.

Projekt zapadá do širšieho trendu. Wccftech pripomína AlphaChip od Google, ktorý navrhuje pôdorysy obvodov za hodiny namiesto mesiacov, Nvidiu, ktorá pomocou AI nástrojov vylepšuje základné obvody svojich GPU, a správy, podľa ktorých OpenAI s vlastnými modelmi a firmou Broadcom skrátil návrh inferenčného čipu na deväť mesiacov.

## Čo to znamená pre vašu firmu

Najľahšie prenosnou časťou projektu nie je samotný čip, ale celé nastavenie: skromný GPU klaster s otvorenými modelmi, vďaka ktorému sa dôverné návrhy nikdy nedostanú k externému poskytovateľovi AI. Firmy v strojárstve, výrobe či iných odvetviach s citlivým duševným vlastníctvom môžu rovnako nasadiť AI agentov na opakované overovanie a analýzu záznamov. Za pozornosť stojí aj opatrnosť TU/e: úspora času je dosť veľká na to, aby o nej univerzita informovala, no pred ďalšími tvrdeniami ju chce najprv poriadne zmerať.

Zdroj: [TU Eindhoven](https://www.tue.nl/en/news-and-events/news-overview/10-12-2026-tue-designs-a-complete-brain-inspired-chip-with-ai-agents-on-its-own-supercomputer), [Wccftech](https://wccftech.com/ai-agents-on-eindhoven-universitys-supercomputer-now-verify-a-notoriously-hard-chip-design-in-under-3-hours-smashing-a-job-that-takes-human-specialists-months/)
