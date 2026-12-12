---
title: "OpenAI vydal GPT-6.3 Astra v ChatGPT a Codexe, nový trvalý režim nechá agentov pracovať celé hodiny"
description: "Nový vlajkový model OpenAI GPT-6.3 Astra prichádza k platiacim používateľom ChatGPT a Codexu, rozumie zvuku a videu a zvládne aj niekoľkohodinové úlohy."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, ai, openai, chatgpt]
date: 2026-12-12 07:48
image: /articles/gpt-6-3-astra-chatgpt/share-sk.jpg
---

OpenAI v piatok 11. decembra začal sprístupňovať GPT-6.3 Astra, ktorý predstavuje ako „náš nový vlajkový model pre vašu najťažšiu prácu“ (our new flagship model for your hardest work). Model prichádza do ChatGPT a Codexu pre predplatiteľov Plus, Pro, Business, Edu a Enterprise a do API pod označením `gpt-6.3-astra`. Pre vývojárov je najdôležitejšou novinkou trvalý (persistent) režim v Codexe a Responses API, v ktorom model dokáže na jednej požiadavke pracovať celé hodiny.

Podľa 9to5Mac OpenAI opisuje nový model ako „inteligentnejší, rýchlejší a lepší spolupracovník“ (smarter, faster, and a better collaborator). Nadväzuje na GPT-6 Astra zo septembra a na GPT-6.2 Astra a Sol z novembra.

## Trvalý režim pre agentov v Codexe

V trvalom režime môže model venovať jednej požiadavke viac času než zvyčajne, a to aj pri maximálnej úrovni uvažovania. Podľa OpenAI Astra dokáže samostatne pracovať hodiny, niekedy aj viac než deň, pričom prehodnocuje svoje predpoklady a každý pokus využíva na zlepšenie ďalšieho. Medzi príkladmi firma uvádza vytvorenie vlastného renderera, ladenie osvetlenia animácie a simuláciu tisícov prechodov hrou s cieľom nájsť miesta, kde náročnosť prudko stúpa.

Funkcia nebola úplným prekvapením. Wccftech ešte pred oznámením napísal, že v kóde Codex Enterprise sa objavilo nastavenie „reasoning.persistent“, ktoré OpenAI neskôr odstránil, a verejné commity v Codexe naznačovali agentov, ktorí na viacstupňových úlohách pracujú až do ich dokončenia. Ten istý článok citoval používateľa X známeho ako PM, ktorý v minulosti správne predpovedal dátumy vydania modelov OpenAI aj Anthropicu a tentoraz uviedol 11. december.

## Zvuk, pohyb a lepšie programovanie

Astra po prvý raz priamo vníma pohyb a zvuk, takže dokáže sledovať, ako spolu súvisí reč, zvuk a dej. Porozumenie zvuku a videu je dostupné cez Responses API a Agents API.

Pri programovaní model podľa OpenAI lepšie dodržiava existujúce konvencie kódu a testovania v projekte a ak sa test nedá spustiť, s väčšou pravdepodobnosťou problém sám preskúma a opraví. Jeden z prvých testerov s ním jedinou požiadavkou vytvoril nástroj, ktorý prekladá shadery z DirectX a Vulkanu do formátu Metal od Apple. Pri návrhu webov hodnotitelia v porovnaní na 855 zadaniach takmer v štyroch prípadoch z piatich uprednostnili výstup GPT-6.3 Astra pred GPT-6.2 Astra.

OpenAI tiež tvrdí, že v teste Terminal-Bench 4.1 model dosahuje lepšie výsledky ako Gemini 4 Neon od Google a Claude Fable 5.2 od Anthropicu, pri cene 4,40 dolára za úlohu oproti 49,98 dolára pri modeli Fable. Ide o vlastné údaje OpenAI, nezávisle overené neboli.

## Ceny a limity

Ceny API zostávajú rovnaké ako pri GPT-6.2 Astra: 8 dolárov za milión vstupných tokenov, 0,40 dolára za milión vstupných tokenov z vyrovnávacej pamäte a 40 dolárov za milión výstupných tokenov. OpenAI zároveň o 25 percent zrýchľuje obsluhu API v štandardnom aj rýchlom režime. Predplatitelia Plus, Pro a Business dostanú trojnásobný limit používania Astra oproti GPT-6.2 Astra.

## Hardvérové plány OpenAI v Číne

Spolu s uvedením modelu sa objavili aj správy o prvom spotrebiteľskom zariadení OpenAI. Wccftech s odkazom na čínske firemné registre, o ktorých informoval Caijing a ktoré potvrdil Reuters, píše, že OpenAI 12. októbra založil spoločnosť Aolian (Shanghai) Supply Chain Management Co., Ltd. so základným imaním 500 000 jüanov. Firma sa zameriava na dodávateľský reťazec, nákup, priemyselný dizajn a predaj elektronického hardvéru. Mohla by pomôcť koordinovať výrobu s dodávateľmi Apple, firmami Luxshare a Goertek, pre zariadenie, ktoré OpenAI vyvíja s Jonym Iveom po akvizícii io Products za 6,5 miliardy dolárov. ChatGPT ani API OpenAI nie sú v pevninskej Číne dostupné.

## Čo to znamená pre vašu firmu

Firmy, ktoré už platia za ChatGPT Business alebo Enterprise, dostanú novú verziu bez príplatku a s vyššími limitmi. Keďže sa ceny API nemenia, nový model sa dá jednoducho otestovať na existujúcich úlohách. Trvalý režim je určený na dlhé úlohy bez dozoru, napríklad refaktoring či písanie testov, no celodenný beh môže spotrebovať veľa tokenov, preto si nastavte rozpočet a výsledky pred zlúčením skontrolujte. Výsledky benchmarkov pochádzajú od OpenAI, takže pred nasadením do produkcie si model otestujte na vlastnom kóde.

Zdroj: [9to5Mac](https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/), [Wccftech](https://wccftech.com/gpt-6-3-astra-is-tipped-to-land-today-with-a-new-persistent-mode-that-keeps-codex-agents-working-until-the-job-is-done-as-openai-turns-to-china-for-its-consumer-device/)
