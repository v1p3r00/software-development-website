---
title: "Google Research testuje Model Specializer, systém agentov, ktorý dolaďuje jazykové modely pre odborníkov"
description: "Štyria spolupracujúci agenti kontrolujú dáta, vyberajú medzi dolaďovaním a optimalizáciou promptov a overujú každú metriku. V simulácii pomohli v 76 % behov."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, ai, programovanie]
date: 2026-12-21 07:22
image: /articles/google-model-specializer-fine-tuning/share-sk.jpg
---

Google Research predstavil Model Specializer, experimentálny systém AI agentov, s ktorým môžu odborníci prispôsobiť jazykové modely vlastným dátam tak, že bežným jazykom opíšu, čo potrebujú. Výskumníci Peggy Bui a Andy Gao ho opisujú v blogovom príspevku Google Research z 18. decembra, ktorý sprevádza štúdia na arXiv. Systém je výskumnou ukážkou s prístupom len v rámci predbežného programu.

## Ako to funguje

Podľa MarkTechPost beží Model Specializer ako hierarchia štyroch agentov v izolovanom sandboxe, ktorý prevádzkuje Google. Agent Processor spracúva dáta a informácie od používateľa. Researcher vyhľadáva štúdie, benchmarky a osvedčené postupy. Coder píše kód. Auditor porovnáva každú uvádzanú metriku s potvrdeniami o behu zo sandboxu a môže vetovať výsledky, za ktorými nie je skutočný výstup kódu. Google uvádza, že to znižuje skreslenie, ktoré vzniká, keď model hodnotí vlastnú prácu.

Stavový automat určuje poradie krokov. Systém musí analyzovať dáta, rozdeliť ich, zvoliť metriky a spustiť základnú verziu, až potom vyberá stratégiu. Následne volí medzi učením s učiteľom, teda SFT, automatickou optimalizáciou promptov a klasickými modelmi strojového učenia. Ak ladenie neprekoná základnú verziu, ponechá sa neladený model.

Blog ani MarkTechPost presne neuvádzajú, podľa čoho systém volí medzi SFT a optimalizáciou promptov. Jeden príklad z blogu však logiku ukazuje: pri úlohe postavenej na medicínskych prehľadoch Cochrane systém zvolil optimalizáciu promptov namiesto pretrénovania, pretože dolaďovanie hrozilo pretrénovaním na štýl písania alebo vymýšľaním údajov.

## Výsledky v simulovanom prostredí

Google testoval systém v simulovanom prostredí s verejnými aj internými anonymizovanými dátami. Na 13 dátových súboroch dodržal správnu prax strojového učenia v 98 percentách prípadov. Na piatich hlavných úlohách a v 50 behoch ladenie zlepšilo výkon na odložených testovacích dátach v 76 percentách behov. Priemerné zlepšenie bolo 11,7 bodu pri modeloch s otvorenými váhami a 7,5 bodu pri modeloch cez API.

Ako modely s otvorenými váhami slúžili Gemma 3 4B IT a MedGemma 1.5 4B IT, cez API Gemini 3.1 Flash Lite. Najväčší posun priniesla úloha Civil Comments zameraná na toxicitu, 29,37 bodu pri otvorenom modeli, potom ako systém odstránil duplikáty a prešiel na metriku macro-F1. Pri úlohe MedFact stúplo macro-F1 z 53,0 na 72,6 percenta. Najmenší posun bol 0,39 bodu pri ChemProt.

Celý beh trval zhruba päť kôl konverzácie a v priemere menej ako 1,5 hodiny, pri niektorých úlohách len okolo 45 minút. V 150 záťažových testoch so simulovanými používateľmi, napríklad začiatočníkom a skeptickým odborníkom, klesla miera zlyhaní zo 14,7 na 5,3 percenta. U začiatočníkov znížil Auditor zlyhania z 24 na 4 percentá.

## Dostupnosť a obmedzenia

Verejné API ani verzia na vlastných serveroch neexistuje. Prístup sa žiada cez formulár a Google predbežné používanie obmedzuje na výskum s neklinickými alebo anonymizovanými dátami. Blog zdôrazňuje, že nástroj nie je zdravotníckou pomôckou a že všetky doterajšie výsledky pochádzajú zo simulácie.

## Čo to znamená pre vašu firmu

Dolaďovanie modelov stále vyžaduje inžinierov strojového učenia, ktorých veľa firiem nemá. Systém, ktorý skontroluje dáta, vyberie metódu a odmietne nepreukázané výsledky, môže odborníkom z praxe umožniť rýchlejšie budovať špecializované modely. Pre tímy je už dnes užitočný samotný návrh: oddelení agenti na prácu a na kontrolu a pravidlo, že vyhráva neladená základná verzia, pokiaľ ju ladenie jasne neprekoná.

Zdroj: [Google Research](https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/), [MarkTechPost](https://www.marktechpost.com/2026/12/19/oogle-research-model-specializer-agentic-llm-fine-tuning/)
