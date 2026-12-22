---
title: "Anthropic vydáva modely Claude Opus 5.6 a Sonnet 5.6 za nezmenené ceny tokenov"
description: "Nové modely stoja rovnako ako verzie 5.5. Anthropic uvádza lepšie výsledky pri programovaní aj práci s dokumentmi, časť citlivých otázok ide starším modelom."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, ai, anthropic, ai-modely]
date: 2026-12-22 07:33
image: /articles/claude-opus-5-6-sonnet-5-6/share-sk.jpg
---

Spoločnosť Anthropic vydala 21. decembra dva nové modely umelej inteligencie, Claude Opus 5.6 a Claude Sonnet 5.6. Cena za token je pri oboch rovnaká ako pri predchádzajúcich verziách 5.5. Platené programy Claude dostávajú oba modely, pre bezplatných používateľov claude.ai je predvolený Sonnet 5.6. Údaje o výkone v tomto článku pochádzajú z oznámenia samotnej firmy Anthropic.

## Ceny a dostupnosť

Opus 5.6 stojí 4 doláre za milión vstupných tokenov a 20 dolárov za milión výstupných. Pri modeli Sonnet 5.6 sú to 2 a 10 dolárov. Okrem vlastnej platformy firmy Anthropic sú modely dostupné aj v službách AWS, Google Cloud a Microsoft Foundry.

Rovnaká cena tokenov neznamená vždy rovnaký účet. Podľa firmy Anthropic je Sonnet 5.6 v nástroji Claude Code pri predvolených nastaveniach asi o 10 percent drahší, pretože používa viac nástrojov. Vývojári by mali počítať aj s tým, že premýšľanie je v oboch modeloch stále zapnuté a požiadavky na API, ktoré ho chcú vypnúť, skončia chybou.

## Čo ukazujú testy

V teste Terminal-Bench 4.1, ktorý meria prácu v príkazovom riadku, uvádza Anthropic 73,0 percenta pre Opus 5.6 a 67,9 percenta pre Sonnet 5.6. Model GPT-6.3 Astra od OpenAI má v tej istej tabuľke 67,3 percenta a Gemini 4 Neon od Googlu 65,2 percenta. V programátorskom teste FrontierCode 2.0 dosahuje Opus 5.6 57,6 percenta a GPT-6.3 Astra 44,1 percenta.

Nové modely nevedú všade. V teste AutomationBench 1.5 má Gemini 4 Neon 71,0 percenta, Opus 5.6 63,0 percenta a Sonnet 5.6 50,0 percenta.

Anthropic opisuje aj kontrolu 540 strán firemných dokumentov. Sonnet 5.6 v nich našiel 94 percent zámerne vložených chýb, Sonnet 5.5 iba 65 percent. Ohlasy zákazníkov v oznámení sú väčšinou kladné, jeden z testov však ukázal, že Opus 5.6 síce našiel viac známych zraniteľností než jeho predchodca, ale mal aj viac falošných poplachov.

## Obmedzenia pri citlivých témach

Rizikové požiadavky sledujú klasifikátory, okrem iného v oblasti kybernetickej bezpečnosti, biológie a kryptoanalýzy. Vo viacerých oblastiach putuje označená požiadavka k staršiemu modelu a používateľ sa o tom dozvie. Podľa firmy Anthropic sa kontroly spustia pri kybernetickej bezpečnosti a biológii v menej ako 0,5 percenta relácií, pri kryptoanalýze v menej ako 0,1 percenta.

Firma tvrdí, že verejné vydanie modelu Opus 5.6 odložila, aby splnila prísnejšie bezpečnostné požiadavky v biológii. Najmenej o šesť týždňov posunula aj ďalšie veľké predtrénovanie. Medzi externými testermi boli britský AI Security Institute a organizácia METR. Poznámka pod čiarou uvádza, že títo testeri nekontrolovali oznámenie ani systémovú kartu modelov a s tvrdeniami nemusia súhlasiť.

## Čo to znamená pre vašu firmu

Ak už Claude používate cez API, vyhraďte si pred prechodom čas na krátky test. Porovnajte celkovú cenu typickej úlohy, nielen cenu tokenov, a overte, či váš kód nevypína premýšľanie. Merania výrobcu sú dobrý začiatok, preto modely vyskúšajte aj na vlastných dokumentoch alebo kóde. Firmy z oblasti bezpečnosti, kryptografie a vied o živote by mali zistiť aj to, ako často systém presmeruje ich oprávnené požiadavky.

Zdroj: [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
