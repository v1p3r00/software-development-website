---
title: "PyMilvus 3.0.6 na PyPI obsahoval kód na krádež prihlasovacích údajov, bezpečná je verzia 3.0.5"
description: "Oficiálny balík Pythonu pre databázu Milvus bol infikovaný asi 30 minút. Chyba v škodlivom kóde zabránila odoslaniu údajov."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, programming, supply-chain]
date: 2026-12-24 07:14
image: /articles/pymilvus-pypi-credential-stealer/share-sk.jpg
---

Útočníci vložili do verzie 3.0.6 balíka PyMilvus kód na krádež prihlasovacích údajov. Ide o oficiálny balík Pythonu pre vektorovú databázu Milvus. O incidente informoval 22. decembra web The Hacker News. Infikovaná verzia bola na PyPI, hlavnom úložisku balíkov pre Python, dostupná približne 30 minút a potom ju odstránili. Poslednou bezpečnou verziou je 3.0.5.

Milvus vyvíja firma Zilliz. Vektorové databázy sa často používajú v aplikáciách AI na vyhľadávanie v dokumentoch podľa významu.

## Ako sa útočníci dostali dnu

Balík vyšiel cez vlastný systém vydávania projektu. Podľa správy sa útok začal jedinou zmenou, ktorú vykonal automatizačný účet projektu `sre-ci-robot`. Do súboru `pymilvus/__init__.py` pridala viac ako 160 riadkov.

Útočníci potom využili existujúci proces vydávania a funkciu PyPI Trusted Publishing. Tá umožňuje projektu vydávať balíky bez uloženého hesla. Potvrdzuje, kde balík vznikol, nevie však posúdiť, či je kód v ňom škodlivý.

Ešte predtým sa na TestPyPI objavila aj testovacia verzia 3.1.0rc122.

## Čo škodlivý kód hľadal

Kód sa spustil hneď, ako program balík importoval. Hľadal:

- prihlasovacie údaje do cloudu
- prístupové tokeny k službám so zdrojovým kódom
- premenné prostredia
- prihlasovacie údaje vývojárskych nástrojov AI vrátane Claude Code, Gemini CLI, OpenCode a OpenClaw

Údaje mal odoslať na server cez nešifrované spojenie, k tomu však nedošlo. Kunal Singh z bezpečnostnej firmy SafeDep vysvetľuje, že kód obsahuje chybu, pri zbere súborov spadne a k časti, ktorá ich odosiela, sa nedostane.

Analýzy prípadu zverejnili aj firmy Aikido, Endor Labs, JFrog, OX Security, Socket a StepSecurity.

## Podobný útok na Open Interpreter

The Hacker News opisuje aj druhý prípad s podobným priebehom. Účet s právom zápisu do projektu Open Interpreter pridal do troch repozitárov automatické pracovné postupy. Zameriavali sa na 22 tajných údajov vrátane prístupov na vydávanie pre Apple, Azure a AWS. Je možné, že aj samotný účet niekto napadol.

V oboch prípadoch útočníci používali krátkodobé vetvy pomenované písmenom i a číslom. Vzor zodpovedá aj incidentom, ktoré sa týkali projektov Redis, Julia a Bex. Pomenovanie pripomína nástroj AI na penetračné testy ARTEX. Podľa SafeDep dôkazy nepotvrdzujú, že za incidentmi stojí agent AI alebo jediný útočník.

## Čo to znamená pre vašu firmu

Ak vaša firma používa vyhľadávanie AI alebo chatbota nad databázou Milvus, dajte si ešte dnes skontrolovať tieto body:

- Vyhľadajte verziu 3.0.6 v súboroch so závislosťami, medzi nainštalovanými balíkmi, v kontajneroch a v záznamoch zostavení.
- Ak ju nájdete, odstráňte ju, zafixujte verziu 3.0.5 a prostredie zostavte nanovo s prázdnou vyrovnávacou pamäťou.
- Vymeňte všetky heslá, kľúče a tokeny, ktoré boli z dotknutého počítača dostupné. Známa chyba robí krádež nepravdepodobnou, výmena kľúčov je však lacnejšia než omyl.
- Prezrite si záznamy o prístupoch do cloudu a k zdrojovému kódu.

Poučenie platí pre každý projekt v Pythone. Fixujte presné verzie a s prechodom na nové vydanie niekoľko dní počkajte. V tomto prípade by stačilo aj hodinové oneskorenie.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html)
