---
title: "Xcode 26.3 pridáva agentické programovanie s Claude a Codexom"
description: "Apple prehlbuje integráciu OpenAI a Anthropicu."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, vývojárske nástroje, Apple]
date: 2026-02-03 20:15
---

Apple vydal Xcode 26.3 vo verzii release candidate a priamo do vývojového prostredia pridal agentické nástroje na programovanie od Anthropicu a OpenAI. TechCrunch 3. februára 2026 informoval, že vývojári teraz môžu v Xcode používať Claude Agent od Anthropicu a Codex od OpenAI. Verzia release candidate je dostupná všetkým vývojárom Apple a plné vydanie cez App Store bude nasledovať.

## Čo agenti dokážu

Xcode 26, ktorý vyšiel minulý rok, už ponúkal ChatGPT a Claude ako chatových asistentov. Vo verzii 26.3 môžu agenti s projektom pracovať sami. Pri spustení dokážu preskúmať štruktúru a metadáta projektu, zostaviť ho, spustiť testy a opraviť chyby. Majú prístup aj k aktuálnej vývojárskej dokumentácii Apple, takže môžu používať aktuálne API namiesto zastaraných z tréningových dát.

Agenti rozdelia úlohu na kroky a zmeny v kóde zobrazujú vizuálne. Panel s prepisom ukazuje, čo sa v každej fáze deje. Xcode pri každej zmene od agenta vytvorí míľnik, takže vývojári sa môžu vrátiť k skoršiemu stavu, ak sa im výsledok nepáči.

## Otvorené aj iným agentom

Xcode 26.3 podporuje Model Context Protocol (MCP), otvorený štandard na prepojenie AI nástrojov s aplikáciami. S Xcode tak môže pracovať akýkoľvek agent kompatibilný s MCP, nielen Claude a Codex. Cez MCP môžu agenti objavovať projekty, meniť súbory, vytvárať náhľady a útržky kódu a hľadať v dokumentácii.

Vývojári pridávajú agentov v nastaveniach Xcode a potom sa prihlásia účtom alebo zadajú API kľúč. V rozbaľovacej ponuke si vyberú verziu modelu. Podľa TechCrunchu Apple uviedol, že na integrácii úzko spolupracoval s Anthropicom a OpenAI a optimalizoval spotrebu tokenov a volania nástrojov.

## Ako sa s nástrojmi zoznámiť

Apple na štvrtok po oznámení naplánoval na svojej vývojárskej stránke workshop, na ktorom mohli vývojári naživo sledovať použitie nových funkcií a programovať spolu.

Zdroj: [TechCrunch](https://techcrunch.com/2026/02/03/xcode-moves-into-agentic-coding-with-deeper-openai-and-anthropic-integrations/), 3. februára 2026
