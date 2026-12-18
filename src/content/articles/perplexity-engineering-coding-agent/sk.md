---
title: "Kódovací agent od Perplexity vie počas úlohy prepnúť AI model"
description: "Perplexity for Engineering je v aplikácii pre Mac a v CLI pre predplatiteľov Pro a Max, s prepínaním modelov, vzdialenými strojmi a agentmi, čo pracujú ďalej."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, programovanie, umelá-inteligencia]
date: 2026-12-18 07:28
image: /articles/perplexity-engineering-coding-agent/share-sk.jpg
---

Perplexity vydala Perplexity for Engineering, kódovacieho AI agenta, ktorý beží v aplikácii firmy pre Mac a v nástroji Perplexity pre príkazový riadok. Spustenie 17. decembra 2026 znamená jasný vstup vyhľadávacej firmy do nástrojov na vývoj softvéru. Hlavným argumentom je flexibilita: vývojári môžu v strede úlohy prepnúť medzi modelmi rôznych poskytovateľov a úloha si zachová históriu.

"Perplexity is now a coding agent," teda Perplexity je teraz kódovací agent, píše na X generálny riaditeľ Aravind Srinivas.

## Vyvinuté a overené vo firme

Podľa Perplexity nástroj vo firme nie je nový. Jej inžinieri ho intenzívne používajú a Srinivas podľa 9to5Mac uvádza, že v prvom decembrovom týždni ním prešlo 80 % pull requestov firmy.

Firma už skôr opísala, ako dvaja inžinieri s pomocou stoviek AI agentov za dva mesiace postavili jadro databázy CobbleDB, ktorá dodáva webový obsah pre vyhľadávanie Perplexity. Agenti hlásili problémy so zálohovaním a obnovou, písali testy a pripravovali opravy, inžinieri rozhodovali, čo pôjde do produkcie. Vtedy Perplexity hovorila o "an internal system that operates a swarm of coding agents" a teraz uvádza, že išlo o Perplexity for Engineering. Medián času čítania dávky stránok v CobbleDB sa podľa firmy znížil z 31,4 ms na 5,6 ms.

## Prepínanie modelov a práca v pároch

Všetky modely bežia v rovnakom prostredí, ktoré Perplexity volá Code Mode. Vývojári môžu používať modely od ktoréhokoľvek popredného poskytovateľa a prepínať ich medzi jednotlivými správami. Pri zmene modelu zostáva celá história úlohy. Dva modely môžu pracovať aj v páre, jeden píše kód a druhý ho kontroluje.

Perplexity sa odvoláva na Artificial Analysis Coding Agent Index, kde jej CLI dosiahlo 60,2 bodu s Gemini 4 Carbon pri písaní kódu a Claude Opus 5.5 pri kontrole. Tie isté modely podľa firmy dosiahli 55 a 58 bodov v nástrojoch svojich poskytovateľov. Vo vlastných testoch firma uvádza aj nižšie náklady na API ako pri Codex od OpenAI a Claude Code od Anthropic. Ide o čísla výrobcu, nie o nezávislé merania.

## Agenti na iných strojoch

Agenti nemusia bežať na tom istom počítači. Funkcia Connected Devices prepojí notebook, pracovnú stanicu alebo vzdialené Linuxové a GPU servery a dajú sa importovať existujúce SSH nastavenia. Vývojár môže začať úlohu na MacBooku, zavrieť ho a agent pokračuje inde.

Novinkou sú aj Teammates, trvalí agenti na dlhšie úlohy. Pravidelne sa ozývajú, hlásia postup a pred dôležitými krokmi žiadajú o schválenie. Prácu možno odovzdať v Perplexity alebo v Slacku a úlohy spustené na Macu či v termináli sa dajú sledovať na webe, v Slacku, na iOS aj Androide vrátane kontroly zmien.

## Dostupnosť

Perplexity for Engineering je súčasťou všetkých plánov Pro a Max. CLI beží na macOS a Linuxe, o Windows sa nehovorí. Používatelia môžu preniesť konverzácie, skills a vzdialené MCP servery z Claude Code alebo Codexu. Podniková verzia pridáva správu identít, pravidlá, kontrolu zdrojov a spoločný rozpočet nezávislý od modelu.

## Čo to znamená pre vašu firmu

- **Menšia závislosť od jedného dodávateľa.** Prepínanie modelov v jednom nástroji umožňuje porovnať poskytovateľov na skutočnej práci.
- **Môže to pokryť existujúce predplatné.** Firmy s Perplexity Pro alebo Max môžu agenta vyskúšať bez novej zmluvy.
- **Treba pravidlá.** Agenti, ktorí pracujú na vzdialených serveroch aj po zavretí notebooku, potrebujú jasné pravidlá prístupu, schvaľovania a revízie kódu.
- **Benchmarky s rezervou.** Čísla pochádzajú od Perplexity, preto je krátky interný pilot spoľahlivejším základom rozhodnutia.

## Čo bude ďalej

Na trhu kódovacích agentov sú už Claude Code, Codex a Cursor. Perplexity stavia na tom, že nástroj nezávislý od modelu osloví tímy, ktoré sa nechcú viazať na jedného dodávateľa AI. Či to vyjde, ukážu nezávislé testy a záujem firiem.

Zdroj: [9to5Mac](https://9to5mac.com/2026/12/17/perplexity-for-engineering-mac-ai-coding-agent/), [Perplexity](https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering)
