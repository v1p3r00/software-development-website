---
title: "AI roboty na programovanie spustili príkazy zo škodlivého pull requestu"
description: "Novee Security testoval predvolené nastavenia troch dodávateľov a roboty výstup aj zverejnili."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, AI, vývoj]
date: 2026-07-29 09:15
---

Agent umelej inteligencie na písanie kódu môže prejsť všetkými bezpečnostnými kontrolami a aj tak vyzradiť tajné údaje. Vyplýva to z výskumu firmy Novee Security, o ktorom 29. júla 2026 písal Help Net Security. Za výskumom stojí Elad Meged z tímu zakladajúcich inžinierov Novee. Testy sa týkali agentov umelej inteligencie, ktoré Anthropic, Google a OpenAI používajú vo vlastných repozitároch na GitHube v predvolenom nastavení, a pri všetkých troch sa našiel spôsob, ako získať tajné údaje.

## Útok

Metóda sa začína nenápadným príspevkom. Útočná strana otvorí pull request alebo issue so starostlivo napísaným hlásením chyby. Bot s umelou inteligenciou, ktorý pomáha spravovať repozitár, ho prečíta. V hlásení sú skryté pokyny, ktoré bota dovedú k tomu, aby vytiahol príkazy, nechal ich schváliť bežným postupom a výstup potom zverejnil v otvorenom vlákne. Prompt injection, teda text, ktorý model považuje za pokyny, je len prostriedkom doručenia. Skutočná slabina je podľa Megeda inde.

## Zistenia podľa firiem

- Anthropic, Claude Code Action: V niekoľkých kolách bolo nahlásených viacero zistení. Všetky boli opravené a Anthropic vyplatil odmeny za nájdené chyby. V poslednom kole sa tajné údaje aj tak podarilo získať cez kanál, ktorý nepotreboval odchádzajúce spojenie, zápis ani záznamy. Podľa Megeda opravy od Anthropicu samy osebe neboli nedostatočné.
- Google, Gemini CLI: V repozitári google-gemini/gemini-cli s viac ako 100 000 hviezdičkami fungoval reťazec útoku aj pri bezpečnostnej konfigurácii CI, ktorú odporúča Google. Obmedzenie nastavené prevádzkovateľom sa pri spúšťaní príkazov neuplatnilo. Chyba má označenie GHSA-wpqr-6v78-jr5g a dostala najvyššie hodnotenie na stupnici CVSS.
- OpenAI, Codex CLI: V pracovných postupoch, kde viac krokov zdieľa jeden pracovný priestor, stav zapísaný jedným krokom ďalší krok považuje za dôveryhodný. Predvolený sandbox chráni pevný zoznam ciest, pretože predpokladá, že práve tie sú dôležité, a iné vynecháva.

## Hranicou je obal okolo modelu

Hlavný argument výskumu znie, že model len vytvára zámer. Skutočnou bezpečnostnou hranicou je obal okolo neho: logika schvaľovania, oprávnenia, obmedzenia ciest a spracovanie výstupu. Vo všetkých troch prípadoch tieto obrany existovali. Zlyhali na miestach odovzdania, kde výstup jedného kroku použil iný krok s inými oprávneniami.

## Čo robiť

Výskum odporúča overovať dôveru znova tam, kde sa výstup používa, nielen tam, kde sa rozhoduje. Tímy by mali sledovať každú cestu, kde sa výstup agenta alebo ním ovplyvnený stav dostane do neskoršieho kroku s vyššími oprávneniami. Príkladom je zverejnenie vydania, načítanie súboru ako konfigurácie alebo odovzdanie dát nástrojom so širším prístupom.

Pre projekty, ktoré nechávajú agentov umelej inteligencie pracovať s verejnými pull requestmi a issues, je praktickým poučením brať všetko, čo môže napísať ktokoľvek zvonka, ako nedôveryhodný vstup, aj keď to už prešlo agentom a jeho schvaľovacími krokmi. Tajné údaje v prostrediach CI by sa mali obmedziť na to, čo konkrétna úloha potrebuje.

Výskum má byť predstavený v auguste na konferencii Black Hat USA 2026.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/07/29/ai-agent-security-safety-check/), 29. júla 2026
