---
title: "Samošíriaci sa malvér v npm mieri na vývojárov"
description: "19 balíkov s podobnými menami kradne prístupy a šíri sa."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, dodávateľský reťazec, malvér]
date: 2026-02-24 15:45
---

Výskumný tím spoločnosti Socket objavil samošíriaceho sa npm červa, ktorý kradne prístupové údaje vývojárov, otravuje nástroje na programovanie s AI a zverejňuje infikované verzie balíkov obete. Socket kampaň pomenoval SANDWORM_MODE a opísal ju 20. februára 2026. Help Net Security o nej informoval 24. februára.

## Balíky

Socket identifikoval 19 balíkov postavených na preklepoch (typosquatting), ktoré zverejnili npm účty official334 a javaorg. Ich názvy napodobňujú populárne nástroje, napríklad suport-color, claud-code, cloude, cloude-code, opencraw, scan-store, crypto-reader-info a hardhta. Kto sa pri názve balíka pomýli, môže si jeden z nich nainštalovať omylom.

## Dve fázy

Prvá fáza sa spustí pri inštalácii a hneď hľadá kľúče ku kryptomenám. Druhá fáza čaká 48 až 96 hodín, v CI systémoch však čakanie preskočí. Rozpozná ich podľa premenných ako GITHUB_ACTIONS, GITLAB_CI, CIRCLECI, JENKINS_URL a BUILDKITE. Potom zbiera tajné údaje vrátane dát z nástrojov príkazového riadka Bitwarden, 1Password a LastPass a z lokálnych úložísk SQLite. Ukradnuté dáta odchádzajú cez Cloudflare Worker, súkromné repozitáre na GitHube a DNS dotazy.

## Ako sa šíri

S ukradnutými tokenmi pre GitHub a npm červ upravuje repozitáre obete a vydáva nové verzie jej balíkov so škodlivým kódom. Na počítači sa udrží pomocou globálnej šablóny git hookov.

## Cieľom sú AI nástroje

Modul, ktorý Socket nazýva McpInject, vloží falošný MCP server do nastavení nástrojov Claude Code, Claude Desktop, Cursor, VS Code Continue a Windsurf. Malvér hľadá aj API kľúče deviatich poskytovateľov LLM: OpenAI, Anthropic, Google, Groq, Together, Fireworks, Replicate, Mistral a Cohere. GitHub Action s názvom ci-quality/code-quality-check využíva udalosť pull_request_target na spustenie kódu s tajnými údajmi repozitára.

Kód obsahuje aj nástroj na mazanie dát DeadSwitch a polymorfný engine, v analyzovaných vzorkách sú však oba vypnuté. Socket kampaň prirovnal k staršiemu červovi Shai-Hulud a poznamenal, že či už ide o priameho potomka, alebo napodobeninu, názvy inšpirované Dunou zostali.

## Čo robiť

Podľa aktualizácie od Socketu npm balíky odstránil. Socket odporúča každému, kto si niektorý nainštaloval, vymeniť tokeny pre npm a GitHub, tajné údaje v CI a API kľúče k LLM, skontrolovať nastavenie git init.templateDir a hooky, prejsť záznamy mcpServers v nastaveniach AI nástrojov a hľadať neočakávané súbory workflow.
Písali o tom aj: [Socket](https://socket.dev/blog/sandworm-mode-npm-worm-ai-toolchain-poisoning)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/02/24/npm-worm-sandworm-mode-supply-cain-attack/), 24. februára 2026
