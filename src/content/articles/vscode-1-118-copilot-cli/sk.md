---
title: "Visual Studio Code 1.118 pridáva automatický výber modelu do Copilot CLI"
description: "Editor si model pre úlohy Copilotu v príkazovom riadku vyberie sám."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, vývojárske nástroje, AI]
date: 2026-04-30 02:15
---

Visual Studio Code 1.118 od Microsoftu prináša automatický výber modelu v Copilot CLI, klávesové skratky na prepínanie relácií agentov a voliteľný náhľad TypeScript 7.0. Help Net Security o vydaní, ktoré bolo vtedy dostupné ako zostava Insiders, informoval 30. apríla 2026.

## Copilot CLI vyberá model

Najväčšia zmena sa týka Copilot CLI, verzie GitHub Copilot pre príkazový riadok, ktorú VS Code môže spúšťať aj na pozadí pre relácie agentov. Teraz dokáže pre každú požiadavku automaticky vybrať model. Pri odpovediach v paneli chatu sa zobrazuje odznak s názvom modelu, ktorý ich spracoval, takže vývojári vidia, ktorý model odpoveď napísal.

Technická zmena pod kapotou zjednodušuje balenie. Copilot CLI SDK teraz dostáva terminálovú knižnicu `node-pty` priamo z VS Code cez `hostRequire`, takže jeho binárne súbory už netreba kopírovať do samostatného priečinka prebuilds.

## Aplikácia Agents

Zobrazenie relácií agentov vo VS Code dostáva dve vylepšenia. Názvy relácií teraz pochádzajú z rozhraní Copilot CLI SDK pre názvy relácií, čo má uľahčiť ich rozlíšenie. Medzi reláciami sa dá prepínať skratkami Ctrl+1, Ctrl+2 a podobne, čo pomáha, keď naraz pracuje viac agentov na rôznych úlohách.

## Prispôsobenie chatu a TypeScript 7.0

Ponuka prispôsobenia chatu teraz pri každej možnosti zobrazuje popis, čím reaguje na požiadavku v GitHub issue 295151, kde používatelia žiadali jasnejšie vysvetlenia.

Pre vývojárov v TypeScripte nové voliteľné nastavenie prepne editor na nočné zostavy TypeScript 7.0. V tejto hlavnej verzii Microsoft prenáša kompilátor a jazykovú službu TypeScriptu do jazyka Go s cieľom výrazne rýchlejších zostavení a odoziev editora. Stabilná služba TypeScriptu zostáva dostupná, takže vývojári môžu novú verziu vyskúšať a vrátiť sa späť.

## Najprv Insiders

Zmeny sa najprv objavili v kanáli Insiders, kde Microsoft denne dodáva nové funkcie VS Code, skôr než sa dostanú do mesačného stabilného vydania. Správa Help Net Security v tejto verzii nespomína bezpečnostné opravy.

## Prečo na tom záleží

VS Code je najpoužívanejší editor kódu a Microsoft z neho robí centrum pre AI agentov. Automatický výber modelu aj rýchlejšie prepínanie relácií smerujú rovnakým smerom: vývojári majú spúšťať viacero AI asistentov paralelne a nechať nástroj rozhodnúť, ktorý model sa hodí na ktorú úlohu, pričom stále vidia, čo sa stalo.

Písali o tom aj: [VS Code na GitHube](https://github.com/microsoft/vscode/issues/295151)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/04/30/visual-studio-code-1-118-released/), 30. apríla 2026
