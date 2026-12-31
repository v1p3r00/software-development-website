---
title: "Marlin-4B: otvorený model s veľkosťou 2,6 GB má podľa autorov predbehnúť aj väčšie"
description: "Simeron Technologies ho vydal pod licenciou Apache 2.0. Výsledky pochádzajú z vlastných testov firmy a Gemma 4 12B je aj podľa nich lepšia."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Skrine superpočítača vo výpočtovom centre"
coverCredit: "Foto: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [it-správy, ai]
date: 2026-12-31 07:21
image: /articles/marlin-4b-open-model/share-sk.jpg
---

Spoločnosť Simeron Technologies vydala Marlin, rodinu malých otvorených modelov AI, spolu s kódom a odbornou štúdiou. Hlavný model Marlin-4B má v komprimovanej podobe 2,6 GB a je určený aj na beh v notebooku. Štúdia, ktorú podpísali Konstantinos Sarantinos a Gregory Sarantinos, pribudla na arXiv 23. decembra 2026.

Všetky údaje o výkone pochádzajú od vývojárov. Do 30. decembra sme nenašli žiadny nezávislý test týchto modelov.

## Tri modely

Simeron vychádzal z existujúcich otvorených modelov a dotrénoval ich vlastnou metódou:

- **Marlin-4B** vychádza z Qwen3.5-4B, zvládne kontext do 256-tisíc tokenov a má licenciu Apache 2.0.
- **Marlin-9B** vychádza z Qwen3.5-9B, komprimovaný má 5,3 GB a rovnakú licenciu.
- **Marlin-4B-Dory** vychádza z modelu Dory 2.0-4B od NVIDIA, má približne 2,5 GB a licenciu OpenMDW-1.1.

Apache 2.0 povoľuje komerčné použitie aj úpravy.

## Čo tvrdia vývojári

Marlin-4B má podľa stránky projektu v šiestich testoch priemer 66 percent. V HumanEval, čo je sada programátorských úloh, dosiahol 86,6 percenta, v matematickom teste MATH-500 71,8 percenta a v GPQA Diamond s prírodovednými otázkami na vysokoškolskej úrovni 54 percent. V náročnejšom programátorskom teste LiveCodeBench v6 získal 27,4 percenta.

Tento model by tak podľa vývojárov v priemere predbehol Ministral 3 14B aj Devstral Small 2 24B. Gemma 4 12B je však podľa tej istej stránky so 78 percentami jasne lepšia.

Pri rýchlosti uvádzajú 114,9 tokenu za sekundu na Apple M4 Max a približne 60 na grafickej karte T4 v bezplatnej službe Google Colab.

## Ako to funguje

Metóda je určená pre takzvané slučkové jazykové modely. Tie nepridávajú ďalšie vrstvy, ale prechádzajú s tokenom viackrát cez tie isté, čím šetria pamäť. Podľa štúdie také modely zlyhávajú pri otázkach s dvoma nadväzujúcimi krokmi, ak majú odpovedať hneď a bez rozpísaného postupu. Príkladom takejto otázky je, kde sa narodil autor určitej knihy.

Marlin ukladá výsledok každého prechodu do malej samostatnej pamäte, z ktorej číta ďalší prechod. Nové parametre na to nepotrebuje. Po krátkom dotrénovaní autori uvádzajú presnosť 95,5 až 99,6 percenta pri dvojkrokových otázkach, ktoré model predtým nevidel, a to na štyroch otvorených slučkových modeloch.

## Na čo si dať pozor

Stránka projektu neobsahuje časť o obmedzeniach. Porovnanie prebehlo v jednom konkrétnom nastavení, v ktorom modely odpovedali priamo a bez režimu uvažovania. Väčšie modely môžu byť pri inom nastavení lepšie. Štúdie na arXiv navyše nemusia prejsť nezávislým odborným posúdením.

## Čo to znamená pre vašu firmu

Model tejto veľkosti môže bežať na vašom počítači, takže zadaný text nemusí opustiť firmu. Hodí sa na jednoduché úlohy, napríklad na triedenie e-mailov, návrhy krátkych odpovedí alebo vyberanie údajov z dokumentov.

- **Najprv ho vyskúšajte.** Stránka projektu odporúča počítačový program LM Studio a ponúka aj demo a zápisník v Colabe.
- **Otestujte ho na vlastných úlohách.** Vezmite 20 skutočných príkladov vrátane slovenských. Zverejnené výsledky o jeho slovenčine nič nehovoria.
- **Overujte fakty.** Malý model toho vie menej ako veľký. Dajte mu zdrojový text a výsledok nechajte skontrolovať človekom.

Zdroj: [Simeron na GitHube](https://github.com/simeronAI/marlin), [arXiv](https://arxiv.org/abs/2612.39723)
