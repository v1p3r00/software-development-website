---
title: "Claude Code predvolene píše hlásenia o chybách pre Anthropic"
description: "Funkcia spotrebuje na hlásenie niekoľko sto tokenov a dá sa vypnúť v /config."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-08 10:00
---

Programovací asistent Claude Code od Anthropicu predvolene píše hlásenia o chybách sám o sebe a používa na to vlastné tokeny používateľa. Notebookcheck 7. decembra informoval, že funkcia, ktorú Anthropic nazýva Claude-drafted feedback, je zapnutá od verzie 2.1.238 z konca augusta.

## Ako to funguje

Keď nástroj opakovane zlyháva, keď Claude nevie pomôcť s požiadavkou alebo keď sa objaví chyba, Claude Code sám napíše krátke hlásenie a zaradí ho do frontu. Nad príkazovým riadkom sa potom zobrazí karta s ponukou na odoslanie. Koncepty sa ukladajú lokálne v priečinku ~/.claude/feedback/drafts/. Podľa dokumentácie Anthropicu sa k firme nič nedostane, kým to používateľ neodošle.

Funkcia pritiahla pozornosť, keď vývojár vystupujúci ako @game00dev napísal na X, že nástroj páli vlastné tokeny používateľa na prípravu konceptov spätnej väzby pre Anthropic. Notebookcheck tvrdenie overil a zistil, že platí, no náklady sú malé. Koncept zaberie niekoľko sto tokenov, čo je pri zverejnených cenách Opus 5.5 menej ako jeden cent.

## Podrobnosti o súkromí

Odoslané hlásenia sa uchovávajú päť rokov, rovnako ako hlásenia odoslané príkazom /feedback. Ak používateľ koncept otvorí, aby si ho pozrel, predvolene sa pripojí celý prepis relácie. Pri odoslaní priamo z karty sa prepis nepripojí.

Hlásenie na GitHube otvorené v septembri (#92649) upozorňovalo, že koncept mohol odoslať jediný číselný kláves, teda tie isté klávesy, ktorými ľudia odpovedajú na očíslované otázky Claude. To zvyšovalo riziko náhodného odoslania. Dokumentácia teraz uvádza, že na odoslanie treba dvakrát stlačiť 2. Notebookcheck poznamenal, že Anthropic na samotnom hlásení neodpovedal. Firma však zariadila, aby sa koncepty pri drobných chybách zobrazovali menej často.

## Ako to vypnúť

Tvorbu konceptov možno v ponuke /config v Claude Code nastaviť na tichý režim alebo vypnúť. Pre organizácie s nastavením Zero Data Retention alebo HIPAA je funkcia vypnutá už od začiatku.

Pre jednotlivých vývojárov sú náklady malé, no na predvolenom nastavení záleží. Nástroje na spätnú väzbu, ktoré bežia predvolene, míňajú platené tokeny a môžu pripojiť celé prepisy relácií, sa oplatí skontrolovať, najmä ak niekto pracuje so súkromným kódom. Tímy, ktoré Claude Code spravujú centrálne, môžu túto možnosť nastaviť pre všetkých.

Pozrite si [hlásenie na GitHube](https://github.com/anthropics/claude-code/issues/92649) a [zoznam zmien Claude Code](https://code.claude.com/docs/en/changelog).

Zdroj: [Notebookcheck](https://www.notebookcheck.net/Claude-Code-is-spending-your-tokens-writing-bug-reports-about-itself-and-it-s-on-by-default.1470412.0.html), 7. decembra 2026
