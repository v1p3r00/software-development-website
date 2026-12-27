---
title: "Viac ako 40 repozitárov na Hugging Face slúžilo na skúšanie útokov na AI infraštruktúru, tvrdí JFrog"
description: "Súbory sa tvárili ako modely LoRA a skúmali servery, ktoré ich načítavajú. Stopy vedú k fal.ai, úspešný prienik však JFrog nepotvrdil."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-správy, ai, security, hugging-face]
date: 2026-12-27 07:20
image: /articles/hugging-face-lora-attack-repos/share-sk.jpg
---

Bezpečnostná firma JFrog našla na Hugging Face viac ako 40 repozitárov, ktoré podľa nej slúžili ako skúšobné laboratórium na útoky proti AI infraštruktúre. Výskum s dátumom 23. decembra, pod ktorým je uvedené meno Ofri Ouzan, opisuje súbory vydávané za malé doplnkové modely. V skutočnosti skúmali servery, ktoré ich sťahujú a spracúvajú. JFrog nevie potvrdiť, že sa podarilo niekam preniknúť.

## Dva účty a jediný deň

Materiál zverejnili 20. decembra dva účty. Účet reyaelora7976 vznikol v ten istý deň a pridal približne 40 repozitárov s modelmi. Účet introvoyz041 existuje od 30. júla 2023, mal asi 65 sledovateľov a dlhú históriu nesúvisiacich príspevkov o strojovom učení.

JFrog ich spája cez spoločnú adresu na zber dát, rovnaký text opisu modelu a zhodné označenia kampane. Dva z opisov vyšli 164 sekúnd po sebe. Výskumníci nevedia, či oba účty ovláda tá istá osoba, alebo niekto starší účet ukradol.

## O čo sa súbory pokúšali

Repozitáre napodobňovali modely LoRA. Ide o bežný spôsob, ako veľký AI model upraviť malým doplnkovým súborom, napríklad dať generátoru obrázkov určitý štýl. Mnohé online služby umožňujú zákazníkom zadať takýto súbor z Hugging Face a načítajú ho na vlastných serveroch.

Práve na tento krok sa podľa JFrogu testy zamerali. Medzi súbormi boli:

- súbory vo formáte pickle z jazyka Python, ktoré môžu pri otvorení spustiť kód a mali zbierať nastavenia prostredia a cloudové údaje
- sondy, ktoré mali server prinútiť kontaktovať interné služby a metadátové adresy AWS a Google Cloud
- poškodené súbory SafeTensors na preverenie toho, ako prísne služba kontroluje vstup
- textové polia, ktoré mali prepašovať obsah do ďalšieho spracovania

V histórii jedného repozitára sa striedali neškodné a škodlivé verzie súboru. JFrog v tom vidí skúšku, či sa súbor dá vymeniť po bezpečnostnej kontrole, ale ešte pred načítaním.

## Cieľom bola zrejme služba fal.ai

Viaceré stopy vedú k systému na spracovanie modelov LoRA v službe fal.ai, čo je platforma na spúšťanie AI modelov. Ide o hodnotenie výskumníkov, úspešný útok nepotvrdili. Zo súborov je vidieť pokusy zbierať dáta a dostať sa k interným službám.

Neznámy je aj zámer prevádzkovateľa. JFrog ani The Hacker News neuvádzajú, či fal.ai alebo Hugging Face reagovali, ani či boli repozitáre odstránené.

## Čo to znamená pre vašu firmu

Ak používate len hotový online nástroj s AI, nemusíte robiť nič. Ak vaša firma prevádzkuje službu, ktorá načítava modely vybrané používateľmi, berte každý taký súbor ako nedôveryhodný kód.

Namiesto formátu pickle prijímajte SafeTensors a kontrolujte aj obsah, lebo prípona nič nedokazuje. Modely načítavajte v izolovanom prostredí bez hesiel v nastaveniach, bez prístupu ku cloudovým metadátam a k interným systémom. Určte presnú verziu modelu a kontrolujte tú istú kópiu, ktorú potom načítate. Zárukou nie je ani starý účet so sledovateľmi.

Rovnaké pravidlá platia aj pre vývojárov, ktorí si modely sťahujú do pracovného počítača. Uložené prístupové kľúče tam bývajú ľahko dostupné.

Zdroje: [JFrog](https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/), [The Hacker News](https://thehackernews.com/2026/12/researchers-uncover-40-hugging-face.html)
