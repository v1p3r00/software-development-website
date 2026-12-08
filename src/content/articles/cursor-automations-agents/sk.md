---
title: "Cursor spúšťa Automations pre programovacích agentov"
description: "Agenti štartujú pri zmene kódu, správe v Slacku alebo časovačom."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-správy, AI, vývojárske nástroje]
date: 2026-03-05 19:45
---

AI editor kódu Cursor spustil 5. marca 2026 funkciu Automations, ktorá automaticky spúšťa programovacích agentov, keď sa niečo stane, bez toho, aby človek musel napísať prompt. Ako prvý o tom exkluzívne informoval TechCrunch. Firma v oznámení uviedla, že Automations slúžia na budovanie agentov, ktorí pracujú nepretržite.

## Ako to funguje

Automatizácie môžu bežať podľa plánu alebo reagovať na udalosti: správu v Slacku, novú úlohu v Lineari, zlúčený pull request na GitHube alebo incident v PagerDuty. Vlastné udalosti sa dajú pripojiť cez webhooky. Podľa blogu Cursoru každé spustenie vytvorí cloudový sandbox, podľa pokynov používateľa pracuje s nastavenými servermi MCP a modelmi a kontroluje vlastný výstup. Nástroj na pamäť umožňuje agentom učiť sa z predchádzajúcich behov.

Cursor predstavuje funkciu ako spôsob, ako kontrolovať a udržiavať rastúce množstvo kódu, ktorý píšu AI agenti, bez toho, aby niekto musel sledovať desiatky agentov naraz. Cieľom je, aby inžinierske tímy nemuseli neustále písať prompty a sledovať výsledky, ale aby ich systém zapojil len vtedy, keď je to potrebné.

Podľa vyjadrenia pre TechCrunch z vedenia inžinierskeho tímu Cursoru pre asynchrónnych agentov (Jonas Nelle) ľudia proces nie vždy sami spúšťajú, ale systém ich privolá v správnych bodoch tohto pomyselného pásu. V princípe by v princípe všetko, čo spustí automatizácia, mohol spustiť aj človek.

## Ako to používa Cursor

Cursor uviedol príklady z vlastnej práce: bezpečnostnú kontrolu pri každom pushi do hlavnej vetvy, agentov, ktorí schvaľujú pull requesty s nízkym rizikom, riešenie incidentov s čítaním serverových logov cez Datadog MCP, týždenný súhrn zmien v kóde v Slacku, denné pull requesty rozširujúce pokrytie testami a triedenie hlásení chýb do úloh v Lineari. Cursor odhaduje, že spúšťa stovky automatizácií za hodinu.

Myšlienka vyrástla z Bugbotu, existujúcej funkcie Cursoru, ktorá kontroluje každú zmenu kódu na chyby. S Automations ju Cursor rozšíril na hlbšie bezpečnostné audity a dôkladnejšie kontroly. Josh Ma z inžinierskeho vedenia uviedol, že prístup, pri ktorom systém viac premýšľa a minie viac tokenov na hľadanie ťažších chýb, sa ukázal ako veľmi užitočný.

Firma Rippling, ktorá vyvíja softvér na mzdy a personalistiku a patrí medzi prvých používateľov, každé dve hodiny spúšťa agenta, ktorý z poznámok, pull requestov, Jiry a Slacku zostaví prehľadový panel.

## Konkurencia

Novinka prichádza v čase, keď konkurenti posilňujú vlastné agentové nástroje na programovanie. OpenAI vo februári vydal novú verziu Codexu a Anthropic začiatkom marca pridal do Claude Code hlasový režim. Pozícia Cursoru je zatiaľ silná: podľa údajov Ramp je jeho podiel na trhu od mája 2025 stabilný a asi štvrtina firiem, ktoré platia za generatívnu AI, si nejakou formou predpláca aj Cursor. Bloomberg v ten týždeň informoval, že ročné tržby Cursoru prekročili 2 miliardy dolárov a za tri mesiace sa zdvojnásobili.

## Dostupnosť

Automatizácie sa dajú vytvoriť na stránke cursor.com/automations alebo zo šablóny. Cursor pre funkciu nezverejnil samostatnú cenu.
Písali o tom aj: [Cursor blog](https://cursor.com/blog/automations)

Zdroj: [TechCrunch](https://techcrunch.com/2026/03/05/cursor-is-rolling-out-a-new-system-for-agentic-coding/), 5. marca 2026
