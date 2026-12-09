---
title: "GitHub: Copilot Fusion vedie rebríček programovacích agentov za tretinovú cenu"
description: "V indexe Artificial Analysis získal Fusion Max 60 bodov za 4,13 dolára na úlohu, Claude Code s Opus 5.5 stál podľa GitHubu 12,61 dolára."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, ai, vývojárske nástroje, github]
date: 2026-12-09 07:38
---

GitHub tvrdí, že jeho systém Copilot Fusion je teraz najlepšie hodnoteným programovacím agentom v nezávislom porovnaní a na jednu úlohu stojí približne tretinu toho, čo Claude Code od Anthropic s modelom Opus 5.5. Výsledky firma zverejnila na blogu 7. decembra 2026, asi šesť týždňov po tom, čo sa Fusion koncom októbra na konferencii GitHub Universe stal všeobecne dostupným.

## Čo Copilot Fusion robí

Copilot Fusion sa nespolieha na jediný AI model. Pri každom kroku programovacej úlohy vyberá a kombinuje modely. Systém vznikol z výskumnej ukážky Project HydraFusion zo septembra a spája ju s automatickým výberom modelu v Copilote. Podľa GitHubu Fusion „prideľuje rutinnú prácu efektívnym modelom a zložité kroky s veľkým dosahom posúva silnejším“.

Fusion používa tri typy postupov. V jednoduchom režime krok vybaví jeden model. V kaskádovom režime kontrola kvality buď prijme odpoveď lacnejšieho modelu, alebo ju posunie silnejšiemu. V kritickom režime jeden model posudzuje prácu druhého. Vývojári si volia úroveň úsilia Standard, High alebo Max. Podľa The New Stack môžu správcovia pri spustení obmedziť, ktoré modely smie Fusion používať, nastaviť pravidlá pre jednotlivé modely a rozhodnúť, či bude predvolený pre celú organizáciu.

## Čísla

GitHub sa odvoláva na verziu 2.1 indexu Artificial Analysis Coding Agent Index, ktorý otestoval 17 agentov. Copilot Fusion Max dosiahol 60 bodov pri priemernej cene 4,13 dolára, 7,7 milióna tokenov a 30 minútach na úlohu. Nasledoval Antigravity CLI od Google s modelom Gemini 4 Neon s 59 bodmi a cenou 6,86 dolára. Claude Code s Fable 5.2 získal 58 bodov za 15,47 dolára na úlohu a Claude Code s Opus 5.5 tiež 58 bodov za 12,61 dolára, pri 15,9 milióna tokenov a 66 minútach. Devin Fusion, ktorý kombinuje Opus 5.5 a GPT-6 Luna, mal 58 bodov za 8,75 dolára.

V porovnaní s Claude Code a Opus 5.5 je podľa GitHubu Fusion Max na úlohu asi o 67 percent lacnejší, spotrebuje približne polovicu tokenov a skončí za menej ako polovicu času. V rebríčku Terminal-Bench 4.1 dosiahol Fusion Max 71,2 percenta, o 5,4 bodu viac než Claude Code s Opus 5.5 Max alebo Fable 5.2 Max.

GitHub zverejnil aj interné údaje. V ostrom experimente klesol podiel krokov, pri ktorých sa menil hlavný model, z 52 na 37 percent. Fusion Max dosiahol v indexe 95-percentnú úspešnosť vyrovnávacej pamäte promptov. Použitie celej histórie konverzácie pri smerovaní znížilo odchod používateľov o 10,5 percenta pri o 7 percent vyšších nákladoch.

Ide o vlastné výsledky GitHubu založené na externom indexe. Rozdiely v skóre medzi prvými piatimi agentmi sú len jeden až dva body, rozdiely v cene sú oveľa väčšie.

## Dostupnosť a ceny

Fusion je k dispozícii vo všetkých plánoch Copilot. Používateľ aktualizuje klienta Copilot, vo výbere modelov zvolí Copilot Fusion a nastaví úroveň úsilia. Každý použitý model sa účtuje podľa štandardnej sadzby a platené plány majú do konca roka 2026 zľavu 30 percent na náklady za modely.

## Čo to znamená pre vašu firmu

Pre tímy, ktoré za AI programovanie platia podľa spotreby, sú hlavnou témou náklady. Ak čísla GitHubu platia aj v skutočných projektoch, presmerovanie väčšiny práce na lacnejšie modely môže znížiť účty za agentov na polovicu alebo viac s malou stratou kvality. Ukazuje to aj posun na trhu: výhoda sa presúva od vlastníctva najlepšieho modelu k rozhodovaniu, ktorý model použiť na ktorý krok. Pred prechodom sa oplatí vyskúšať Fusion na vlastnom kóde a sledovať, kedy skončí 30-percentná zľava.

Zdroj: [GitHub Blog](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/), [AlphaSignal](https://alphasignal.ai/news/github-s-copilot-fusion-tops-coding-agent-rankings-at-one-third-the-cost), [The New Stack](https://thenewstack.io/github-copilot-fusion/)
