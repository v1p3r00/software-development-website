---
title: "Datasette Agent: AI agent kreslí grafy z dát v SQLite"
description: "Ukážka predvádza AI agenta, ktorý v Datasette analyzuje dáta zo SQLite a kreslí grafy."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-09 10:00
---

Simon Willison zverejnil videoukážku nástroja Datasette Agent, asistenta AI pre jeho open source nástroj na prácu s dátami Datasette. Video vyšlo 5. decembra ako súčasť adventného kalendára Datasette a ukazuje, ako agent skúma dáta v databáze SQLite a dopĺňa poznámky do grafov.

https://www.youtube.com/watch?v=K3cf-0cBg9A

## Čo Datasette Agent robí

Datasette je nástroj na zverejňovanie a skúmanie dát uložených v SQLite. Willison nový doplnok opisuje ako asistenta AI pre Datasette, ktorý pomáha analyzovať a skúmať dáta v databáze SQLite. Používateľ sa pýta bežným jazykom a agent na odpoveď píše a spúšťa dotazy SQL. Doplnok prináša do Datasette Willisonov softvér LLM a dá sa rozšíriť ďalšími doplnkami s novými nástrojmi.

Najnovšie video sa sústreďuje na prepojenie s Datasette Charts. V ukážke Willison požiada agenta, aby do grafu doplnil vysvetlenie medzery v dátach, a agent to urobí. Grafy kreslí doplnok datasette-agent-charts pomocou knižnice Observable Plot.

## Modely a doplnky

Datasette Agent podľa projektu funguje so stovkami modelov, ktoré vedia volať nástroje. Patria medzi ne modely OpenAI, Anthropic a Google, ako aj modely s otvorenými váhami spúšťané lokálne. Prvú alfa verziu ohlásenú 21. mája predviedli s modelom Gemini 3.1 Flash-Lite cez doplnok llm-gemini. Na lokálne použitie dokumentácia spomína Qwen 3.5 9B obsluhovaný cez LM Studio. Ďalší doplnok, llm-openai-via-codex, umožňuje namiesto samostatného kľúča API použiť existujúce predplatné ChatGPT.

Ďalšie doplnky agenta rozširujú. Jeden generuje obrázky cez ChatGPT Images 2.0. Iný, datasette-agent-sprites, spúšťa kód v trvalom sandboxe Fly Sprites. Konverzácie sa dajú exportovať ako Markdown.

V pôvodnej májovej ukážke sa Willison agenta spýtal, kedy naposledy videl pelikána, a agent napísal SQL, ktoré prehľadalo názvy a komentáre jeho záznamov o pozorovaniach zoradené podľa dátumu. Medzi ukážkovými databázami je globálna databáza elektrární od World Resources Institute a záloha jeho blogu.

## Vyskúšajte

Ukážková inštancia beží na agent.datasette.io. Vyžaduje prihlásenie cez GitHub, čo má podľa Willisona slúžiť len na odradenie od zneužívania. Nastavenie opisuje [príspevok na blogu Datasette](https://datasette.io/blog/2026/datasette-agent) a Willisonov [článok o ukážke](https://simonwillison.net/2026/Dec/5/datasette-agent/) odkazuje na video.

Zdroj: [AI.info](https://ai.info/news/datasette-agent-sqlite-analysis-chart-demo), 7. decembra 2026
