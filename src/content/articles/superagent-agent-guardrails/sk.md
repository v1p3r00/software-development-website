---
title: "Superagent je open source rámec na obmedzenia AI agentov"
description: "Vývojári môžu riadiť, k čomu majú agenti prístup a čo robia."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, AI, open source]
date: 2025-12-29 08:45
---

Superagent je open-source framework na tvorbu, spúšťanie a kontrolu AI agentov, v ktorom je bezpečnosť súčasťou pracovného postupu. Help Net Security projekt predstavil 29. decembra 2025. Je zadarmo dostupný na GitHube pod organizáciou superagent-ai.

## Problém

AI agenti čoraz častejšie sami volajú API, čítajú dátové zdroje a používajú externé služby. Majú tak viac možností napáchať škodu, napríklad únikom citlivých dát alebo vykonaním nepovolenej akcie. Superagent je určený pre prostredia, kde agenti potrebujú jasné hranice.

## Roly, oprávnenia a obmedzenia

Vývojári definujú agentov s konkrétnymi rolami a oprávneniami. Obmedzenia určujú, ktoré API môže agent volať, ku ktorým dátam má prístup a aké cesty vykonávania smie použiť. Nastavujú sa v konfigurácii a vynucujú sa za behu. Framework podporuje volanie nástrojov, pamäť a koordináciu viacerých agentov, funguje s bežnými poskytovateľmi modelov a dá sa rozšíriť vlastnými nástrojmi.

## Safety Agent

Komponent Safety Agent posudzuje akcie agenta ešte pred vykonaním podľa pravidiel o citlivosti dát, používaní nástrojov a prevádzkových hraniciach. Pri porušení pravidla môže akciu zablokovať, upraviť alebo len zaznamenať. Interakcie agentov sa dajú logovať, čo pomáha pri ladení, audite a riešení incidentov.

Zdrojový kód je na github.com/superagent-ai/superagent.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2025/12/29/superagent-framework-guardrails-agentic-ai/), 29. decembra 2025
