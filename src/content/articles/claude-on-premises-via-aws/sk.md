---
title: "AWS umožní firmám prevádzkovať Claude vo vlastných dátových centrách"
description: "Cez AI Factories a Bedrock zostanú vstupy a výstupy skryté pred Amazonom aj Anthropicom."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-20 16:00
---

Firmy môžu po prvý raz prevádzkovať Clauda od Anthropicu vo vlastných dátových centrách. AWS a Anthropic túto možnosť oznámili 1. decembra na konferencii AWS re:Invent, napísal TechCrunch. Claude je na vlastnej infraštruktúre dostupný cez AWS AI Factories a Amazon Bedrock.

## Ako fungujú AI Factories

AI Factories je systém plne spravovaný AWS, ktorý beží v budove zákazníka. Kedysi sa označoval ako privátny cloud. Zákazník zabezpečí elektrinu a priestor v dátovom centre a všetko ostatné dodá a spravuje Amazon: čipy AWS Trainium, grafické procesory Nvidia alebo oboje, ako aj siete, úložiská, databázy a ďalšie služby AWS. Ponuka je určená organizáciám z najcitlivejších a najprísnejšie chránených oblastí, ktoré tak môžu využívať cloudové služby AWS bez toho, aby s niekým zdieľali fyzický hardvér.

Spolu s tým AWS oznámil službu Claude Managed Agents for Amazon Bedrock, ktorá firmám umožňuje prevádzkovať agentov postavených na Claudovi vo vlastnej infraštruktúre AWS.

## Dáta zostávajú mimo dosahu tvorcu modelu

Kľúčovou súčasťou dohody je Nitro v7, nová verzia serverového hardvéru Amazonu, ktorá izoluje úlohy tak, aby ani poskytovateľ modelu, ani AWS nevideli dáta zákazníka. Patria sem požiadavky, výstupy aj nahrané súbory. Podľa Amazonu je to jeden z dôvodov, prečo Anthropic súhlasil s prevádzkou Clauda u zákazníkov. Znamená to aj, že Amazon ani Anthropic nemôžu tento „kontextový výfuk“ použiť na trénovanie modelov alebo tvorbu konkurenčných produktov.

TechCrunch poznamenáva, že mnohé veľké firmy sa obracajú k modelom s otvorenými váhami, ktoré môžu prevádzkovať na vlastnom hardvéri, práve kvôli ochrane dát. Sprístupnením Clauda v dátových centrách zákazníkov sa Anthropic dostane k regulovaným organizáciám, ako sú banky, nemocnice či štátne úrady, ktoré by sa inak uzavretému modelu z cloudu vyhli. Amazon na tej istej konferencii predstavil vlastný model s otvorenými váhami Ergo. Ani jedna firma neuviedla dátum všeobecnej dostupnosti, regióny, ceny ani presné verzie Clauda.

Zdroj: [TechCrunch](https://techcrunch.com/2026/12/01/aws-is-making-anthropic-claude-available-on-premises-for-the-first-time/), 1. decembra 2026
