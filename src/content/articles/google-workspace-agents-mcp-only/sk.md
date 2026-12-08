---
title: "Google Workspace pustí AI agentov len cez MCP alebo CLI"
description: "Od 1. februára 2027 sa agenti dostanú k dátam Workspace len cez MCP servery alebo CLI, nie cez REST API."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-24 04:00
---

Google mení spôsob, akým sa externé programy a agenti umelej inteligencie dostanú k dátam v Google Workspace. Servery Workspace MCP a nástroj Workspace pre príkazový riadok sú odteraz všeobecne dostupné a podľa Googlu ich budú musieť agenti umelej inteligencie používať namiesto priameho volania rozhraní Workspace REST API. Technické vynucovanie tohto pravidla sa začne 1. februára 2027.

Zároveň dostávajú rozhrania Workspace API dve úrovne používania, najprv Gmail, Disk a Kalendár. Úroveň Standard je bezplatná a má zverejnené limity. Podľa Googlu je na nej viac než 99 percent aktívnych vývojárov. Úroveň Scaled je pre projekty, ktoré potrebujú vyššie limity. Od 1. apríla 2027 sa v nej bude platiť len za používanie nad denný bezplatný rámec. Projekty, ktoré majú dnes vyššie limity a do tohto dátumu nič neurobia, sa bez poplatku vrátia na limity úrovne Standard.

Projekty označené ako interné, teda používané len v rámci jednej organizácie Workspace, si vyššie limity ponechajú ako súčasť predplatného. Nový dodatok Workspace AI Tools zakazuje dlhodobé ukladanie niektorých dát z API aj hromadné vyťahovanie dát z rozhraní Workspace pomocou agentov.

Správcovia môžu prístup agentov spravovať v konzole Admin v časti Zabezpečenie, Ovládanie API. Môžu tam vyžadovať, aby určité akcie potvrdil človek, a prezerať záznamy o tom, čo agenti robili. Zmena sa dostane do všetkých domén do dvoch týždňov.

Zdroj: [Google](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html), 24. novembra 2026
