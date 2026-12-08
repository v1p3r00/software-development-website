---
title: "Claude Ship kontroluje a schvaľuje pull requesty"
description: "Spája Code Review s dvoma beta agentmi, ktorí môžu schváliť zmeny podľa súboru s pravidlami."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [ai-news, developer-tools]
date: 2026-12-24 08:00
---

Anthropic spustil v beta verzii službu Claude Ship. Umožňuje Claudovi kontrolovať pull requesty, opravovať ich a rozhodovať, ktoré sú pripravené na zlúčenie, podľa pravidiel, ktoré si napíše každý tím sám. Claude Ship spája tri časti.

Code Review, ktorý je už všeobecne dostupný, porovná pull request s celým kódom projektu, overí a roztriedi zistenia a uverejní ich v pull requeste. Tímy si pre každý repozitár môžu zvoliť rýchlu, štandardnú alebo hĺbkovú kontrolu. PR Steward v beta verzii sa snaží udržať pull request v poriadku: rieši zlyhané kontroly CI, konflikty pri zlučovaní a pripomienky recenzentov. Nič neschvaľuje ani nezlučuje. Po každom nahratí zmien napíše, čo zmenil a ako to vrátiť, a vývojári ho môžu usmerňovať cez @claude alebo zastaviť príkazom @claude stop. Claude Approvals, tiež v beta verzii, uplatňuje schvaľovaciu politiku uloženú ako súbor v repozitári. Rutinné zmeny môže schváliť, inde vyžaduje podpis človeka. Anthropic odporúča najprv ho spustiť len v režime pozorovania.

Vývojári môžu proces spustiť aj príkazom /ship v Claude Code. Claude Ship je dostupný v plánoch Team a Enterprise, len pre repozitáre na GitHube, a účtuje sa podľa spotreby tokenov s limitmi, ktoré nastavia správcovia. Nie je dostupný pre organizácie s nulovým uchovávaním dát alebo vlastnými šifrovacími kľúčmi.

Zdroj: [Anthropic](https://claude.com/resources/articles/introducing-claude-ship), 23. novembra 2026
