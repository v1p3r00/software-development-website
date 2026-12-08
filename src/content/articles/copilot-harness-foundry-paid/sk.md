---
title: "Copilot harness vo Foundry Agent Service je už platený"
description: "Microsoft účtuje výpočty za vCPU-hodinu a GiB-hodinu navyše k modelom a nástrojom."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [ai-news, developer-tools]
date: 2026-12-22 10:00
---

Microsoft začal účtovať poplatky za Copilot harness vo Foundry Agent Service. Nástroj je vo verejnej ukážke od 28. októbra 2026 a jeho prevádzka bola do konca novembra bezplatná. Od 1. decembra sa platí podľa používania. Výpočtový výkon a pamäť sandboxu sa účtujú za vCPU-hodinu a GiB-hodinu a volania modelov a samostatne spoplatnené nástroje sa naďalej účtujú zvlášť.

Copilot harness je spravovaný spôsob, ako vytvárať agentov umelej inteligencie, ktorí uvažujú, používajú nástroje a vykonávajú dlhé úlohy. Microsoft prevádzkuje cyklus agenta aj sandbox, v ktorom agent pracuje. Má štyri stavebné prvky: opakovane použiteľné zručnosti, nástroje pripojené cez Foundry alebo Model Context Protocol (MCP), delegovanie na vstavaných podagentov a definície agentov uložené v správe verzií. Agenti môžu pracovať so súbormi a kódom a pripojenia nástrojov používajú výslovne nastavené overovanie a schvaľovanie. Vývojári si vyberú podporovaný model Foundry bez prepisovania riadenia agenta.

Foundry ponúka tri spôsoby: agentov s promptom bez harness, agentov s promptom s harness a hostovaných agentov pre tímy, ktoré si prinesú vlastný framework. Počas ukážky treba harness zvoliť pri vytváraní agenta a existujúcich agentov naň neskôr prepnúť nemožno. Agentov možno vytvoriť na portáli Foundry alebo cez Azure Developer CLI. Príkladom od Microsoftu je výskumný agent, ktorý používa webové vyhľadávanie a Code Interpreter a jeho zručnosti sú opísané v súbore SKILL.md.

Zdroj: [Microsoft](https://devblogs.microsoft.com/foundry/microsoft-copilot-harness-in-foundry/), 1. decembra 2026
