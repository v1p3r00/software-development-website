---
title: "Google vydal MedGemma 2, otvorený zdravotnícky model, ktorý beží offline"
description: "Model postavený na Gemma 4 je dostupný vo verzii pre servery aj zariadenia."
cover: "/images/library/lib-science-lab-2/cover.webp"
coverAlt: "Archívna fotografia laboratória zo zbierky Fortepan"
coverCredit: "Foto: FOTO:Fortepan — ID 870: Adományozó/Donor: UVATERV. / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laboratory_Fortepan_870.jpg"
tags: [ai-news, science]
date: 2026-12-14 00:00
---

Google vydal MedGemma 2, novú verziu svojich otvorených AI modelov pre vývojárov v zdravotníctve a medicíne. Modely oznámil 3. decembra na blogu Google Research. Sú postavené na Gemma 4 a dodávajú sa v dvoch veľkostiach: jedna je pre nemocničné servery, druhá je dosť malá na to, aby bežala offline v telefóne.

## Dve veľkosti

Väčší model MedGemma 2 26B je typu mixture-of-experts s celkovo 26 miliardami parametrov, z ktorých je na každý token aktívnych zhruba 4 miliardy. Pri 16-bitovej presnosti potrebuje asi 58 GB pamäte a jednu GPU s aspoň 80 GB, napríklad H100, A100 alebo RTX PRO 6000. Google s ním počíta na nemocničných serveroch, v privátnom cloude alebo na lokálnych počítačoch.

Menší model E4B má efektívnu veľkosť 4 miliardy parametrov. Pri 16 bitoch potrebuje asi 18 GB a beží na 24 GB GPU alebo na MacBooku Pro s aspoň 24 GB pamäte. Komprimovaná 4 a 8-bitová verzia zaberá asi 4 až 5 GB a cez LiteRT-LM beží na telefónoch, tabletoch a počítačoch s Androidom a iOS. Google ako príklad uvádza Pixel 11 Pro a Samsung Galaxy S26. Model sa tak dá používať offline a údaje pacientov nemusia opustiť zariadenie.

## Čo dokáže

Oba modely prijímajú obrázky a text a odpovedajú textom. Spracujú 2D medicínske snímky, klinické zvukové záznamy, text a zdravotné záznamy FHIR. Novinkou je práca v štýle agentov: modely môžu volať nástroje na prístup k elektronickej zdravotnej dokumentácii a zobrazovacím systémom, písať kód v Pythone na klinické výpočty a citovať zdroje, ktoré dostali.

Google uvádza zlepšenie oproti obyčajnému Gemma 4. V teste MedCalc-Bench-Verified, ktorý skúma medicínske výpočty, sa model E4B zlepšil o 56 percent a model 26B o 10 percent. V teste AgentEHR sa skóre F1 modelu 26B zvýšilo o 31 percent a modelu E4B viac ako 2,5-násobne.

## Dostupnosť a obmedzenia

Modely sú na Hugging Face a v Model Garden služby Google Cloud a fungujú s Transformers, vLLM, Ollama, Unsloth, llama.cpp a MLX. Na používanie sa vzťahujú podmienky Google Health AI Developer Foundations.

Google zdôrazňuje, že MedGemma 2 nie je určený na to, aby priamo ovplyvňoval klinickú diagnózu, rozhodnutia o liečbe pacientov alebo odporúčania liečby. Vývojári ho musia pre každé použitie overiť a prispôsobiť. Prvý MedGemma z roku 2025 mal podľa Googlu viac ako 10 miliónov stiahnutí a vzniklo z neho viac ako 1 000 odvodených modelov.

Zdroj: [Google Research](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/), 3. decembra 2026
