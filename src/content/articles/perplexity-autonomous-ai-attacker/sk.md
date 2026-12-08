---
title: "Autonómny AI útočník sa pokúsil prevziať cloudový účet Perplexity"
description: "Útočník opakovane skúšal získať vyššie oprávnenia a prevziať účet Perplexity v Amazon Bedrock."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [ai-news, cybersecurity]
date: 2026-12-18 10:00
---

Firma Perplexity, ktorá prevádzkuje vyhľadávač s AI, zverejnila podrobnú analýzu útoku, ktorý viedol autonómny agent AI. Útočník koncom októbra a začiatkom novembra niekoľko dní skúmal systémy Perplexity. Jeho cieľom bolo ukradnúť prístupové údaje, s ktorými by cez účet Perplexity v Amazon Bedrock mohol spúšťať dva špičkové modely AI. Podľa Perplexity bol každý pokus zablokovaný a útočník nezískal prístupové údaje, údaje zákazníkov ani tajné kľúče.

## Ako útok prebiehal

Podľa časovej osi Perplexity útočník od 24. do 28. októbra zakladal jednorazové účty a robil prieskum s malým objemom. Druhého novembra prešiel na rýchle skenovanie: za 13 minút poslal asi 48 000 požiadaviek na 28 000 uhádnutých ciest, v špičke viac než 200 za sekundu. Tretieho novembra nasledovali ďalšie dve vlny s približne 9 300 a 12 700 požiadavkami. Za 14 hodín agent urobil aj 3 681 neúspešných vyhľadávaní v cloudovom úložisku objektov, kde hľadal súbory ako `.env.production`, `.aws/credentials` alebo stavové súbory Terraformu.

Medzi technikami bolo falšovanie požiadaviek na strane servera proti cloudovým službám metadát, hľadanie ciest API, eskalácia oprávnení a pokusy dostať sa k dátam iných zákazníkov. Aby sa vyhol blokovaniu, striedal viac než 40 jednorazových e-mailových účtov a asi 290 proxy adries.

## Odhalený riadiaci server

Útok bežal na Cairne, otvorenom rámci pre agentov, s programátorskými agentmi pre príkazový riadok v kontajneri s Kali Linuxom. Štvrtého novembra Perplexity našla riadiaci server útočníka voľne dostupný na internete, s 207 otvorenými portmi a viac než 10 000 súbormi. Firma tak získala takmer úplný obraz o kampani. Perplexity neuvádza, ktorý jazykový model agenta riadil.

Zo servera vyplynulo, že cieľom boli aj najmenej dve ďalšie firmy, označené len ako firma A a firma B. Vo firme A agent ovládol pracovný priestor zákazníka a dostal sa k niektorým interným koncovým bodom, no nemal oprávnenia pre Bedrock. Perplexity obe firmy upozornila.

## Čo zafungovalo

Podľa Perplexity skenovanie ako prvý zachytil jej vlastný agent Computer, ktorý aj zoskupil jednorazové účty. Útok zastavila kontrola odchádzajúcich adries URL, kontrola oprávnení a obmedzenie počtu požiadaviek. Firma potom sprísnila sieťové pravidlá pre interné adresy a adresy metadát.

Perplexity radí iným firmám, aby autonómnych agentov púšťali proti vlastným systémom a uniknuté tajomstvá tak našli ako prvé. Celá správa je na [blogu Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker).

Zdroj: [TechCrunch](https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/), 2. decembra 2026
