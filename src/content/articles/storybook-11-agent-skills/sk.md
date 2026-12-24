---
title: "Storybook 11 prináša oficiálne skilly pre AI agentov a stabilný formát CSF 4"
description: "Storybook 11 obsahuje štyri skilly pre programovacích agentov a stabilný CSF 4. Starý nástroj na spúšťanie testov už s novou verziou nefunguje."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, web-development, programming]
date: 2026-12-24 07:07
image: /articles/storybook-11-agent-skills/share-sk.jpg
---

Spoločnosť Chromatic, ktorá spravuje Storybook, vydala verziu 11 tohto open-source nástroja na vývoj a testovanie komponentov rozhrania. Hlavnou novinkou je súprava oficiálnych skillov pre programovacích AI agentov, informoval 21. decembra InfoQ. Tím dnes Storybook opisuje ako spoločnú dielňu pre ľudí aj agentov.

## Štyri skilly pre agentov

Skill je súbor pokynov, ktorý si agent načíta, keď ho potrebuje na konkrétnu úlohu. Storybook 11 má štyri:

- `component-docs` na dokumentáciu komponentov
- `write-stories` na písanie stories, teda ukážok komponentu v rôznych stavoch
- `test-stories` na testovanie týchto ukážok
- `ui-review` na kontrolu rozhrania

Pre Claude Code a Codex existujú oficiálne doplnky a skilly sa dajú nainštalovať aj zo stránky skills.sh. Väčšina z nich nepotrebuje spustený Storybook. `ui-review` vyžaduje bežiaci vývojový server, ktorý si agent vie spustiť sám.

Testovanie potrebuje Vite a doplnok Vitest, kontrola prístupnosti aj príslušný doplnok na prístupnosť.

Nový príkaz `storybook tools` sprístupňuje tieto funkcie z príkazového riadka. MCP server známy zo Storybooku 10 zostáva podporovaný, pre väčšinu lokálnych prostredí však tím odporúča skilly.

## Čísla pochádzajú od výrobcu

Chromatic zverejnil meranie so 650 behmi na modeli Opus 5. Podľa firmy agenti dokončili úlohy až o 41 % rýchlejšie, spotrebovali až o 31 % menej tokenov a napísali až o 16 % menej kódu. Pri opätovnom použití komponentov urobili približne o polovicu menej chýb.

InfoQ upozorňuje, že ide o vlastné výsledky tímu, ktoré nemusia platiť pre iné projekty. Slovo „až“ navyše označuje najlepšiu hodnotu, bežné zlepšenie je teda menšie.

## Zmeny vo frameworku

CSF 4, nová verzia formátu na zápis stories, prešla z ukážkovej fázy do stabilnej. Typové anotácie z CSF 3 nahrádzajú továrenské funkcie a doplnky môžu pridávať vlastné typované parametre.

Zmenila sa aj podpora jednotlivých frameworkov:

- **React:** dokumentáciu vytvára `react-component-meta` namiesto `react-docgen`.
- **Vue:** po novom používa `vue-component-meta`.
- **Angular:** pribudol balík `@storybook/angular-vite`, ktorý vznikol so správcami Analog.js a tímom Angular Core.
- **Svelte:** patrí medzi hlavné frameworky a podporuje Svelte 5 a SvelteKit 3.
- **Astro:** podporu zabezpečuje komunita cez projekt Storybook Astro.

## Čo sa môže pri aktualizácii pokaziť

Aktualizáciu spustíte príkazom `npx storybook@latest upgrade`. Stories potom prevedie `npx storybook automigrate csf-factories`.

Najväčšou prekážkou je `@storybook/test-runner`, ktorý s verziou 11 nefunguje. Projekty, ktoré ho používajú, musia prejsť na `@storybook/addon-vitest`. Zmizli prepínače `argTypeTargetsV7` a `disallowImplicitActionsInRenderV8` a `parameters.componentSubtitle` sa presunul do `parameters.docs.subtitle`.

## Čo to znamená pre vašu firmu

Ak vaši vývojári používajú AI agentov, udržiavaná knižnica komponentov môže agentovi zabrániť v tom, aby písal nové tlačidlo, keď už jedno máte. Šetrí to čas pri kontrole a rozhranie zostáva jednotné.

Aktualizáciu najprv vyskúšajte v samostatnej vetve a zistite, či vaše automatické testy nezávisia od starého nástroja. Prínos skillov si zmerajte na vlastných úlohách skôr, než začnete počítať so zverejnenými percentami.

Zdroj: [InfoQ](https://www.infoq.com/news/2026/12/storybook-11-agent-skills/)
