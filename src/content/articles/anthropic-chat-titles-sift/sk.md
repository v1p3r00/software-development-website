---
title: "Anthropic dva a pol roka omylom posielal názvy chatov z Claude firme na odhaľovanie podvodov"
description: "Sift dostával názvy chatov, projektov a artefaktov od júna 2024 do decembra 2026. Celé konverzácie podľa Anthropicu zdieľané neboli."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Kamery CCTV na okraji strechy"
coverCredit: "Foto: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-správy, ai, privacy]
date: 2027-01-02 07:47
image: /articles/anthropic-chat-titles-sift/share-sk.jpg
---

Spoločnosť Anthropic oznámila, že omylom zdieľala názvy chatov, projektov a artefaktov z Claude s firmou Sift. Tohto externého dodávateľa používa na odhaľovanie falošných účtov a podvodov. Na webe a v aplikácii Claude Desktop to trvalo od júna 2024 do decembra 2026 a týkalo sa to všetkých typov predplatného. The Hacker News o tom informoval 1. januára 2027.

[Príspevok spoločnosti Anthropic na X](https://x.com/anthropicai/status/2138823724597948788)

„Sift všetky tieto údaje nepotrebuje a nemali sme ich posielať,“ uvádza firma. Celé konverzácie podľa nej zdieľané neboli a Sift tvrdí, že na názvoch netrénuje svoje modely.

## Čo všetko sa odosielalo

Väčšinu názvov vytvára Claude sám ako krátke zhrnutie. Aj to môže veľa prezradiť, pretože názov niekedy doslova preberá časť zadania a používateľ si ho môže aj prepísať.

Stránka podpory spomína ešte dva druhy údajov:

- **Adresy stránok.** Ak niekto otvoril Claude cez odkaz s vopred vyplneným zadaním, adresa ho mohla obsahovať. V Claude Console mohla obsahovať hľadaný text, filtre využitia alebo začiatok zadania zo zdieľaného odkazu na Playground.
- **Poloha.** V obmedzenom počte prípadov mohol Sift získať aj polohu telefónu. Týka sa to mobilných aplikácií vydaných od septembra 2025 do júla 2026, a to len u ľudí, ktorí aplikácii povolili prístup k polohe.

## Ktorých produktov sa to týka

Pri názvoch uvádza stránka podpory tieto obdobia:

- Claude na webe a Claude Desktop: jún 2024 až december 2026
- Claude Code na webe: január až máj 2026
- Claude Code v aplikácii Claude Desktop: január až december 2026
- Claude Duet na webe a v Claude Desktop: september až december 2026

Názvy sa neposielali z Claude API, Amazon Bedrock, Google Vertex AI, Microsoft Foundry, z Claude Code v termináli, z Claude Desktop v režime tretej strany ani z Claude for Government.

## Ako sa na to prišlo

Ako uvádza The Hacker News, zistenie pochádza od človeka, ktorý sa venuje výskumu AI a volá sa David Bellamy. Claude podľa neho obsahoval sledovací kód externej firmy na odhaľovanie podvodov, ktorý do Siftu posielal identifikátor účtu, údaje o hardvéri, adresy chatov a ich názvy v čitateľnej podobe.

Oznámenie prišlo niekoľko dní po inom spore o súkromie. Anthropic vtedy odstránil z Claude Desktop [kontrolu zariadenia](/sk/articles/claude-desktop-device-check/), ktorú objavili externí vývojári. CTO Rahul Patil sa na LinkedIne ospravedlňuje za oba prípady. Firma plánuje zverejniť zásady ochrany súkromia a preveriť, aké údaje zbiera.

## Čo zatiaľ nie je jasné

Anthropic hovorí, že chybu opravuje u všetkých používateľov a že Sift s ním spolupracuje na rýchlom vymazaní údajov. Preveruje aj to, čo zdieľa s ostatnými dodávateľmi. Vyšetrovanie pokračuje a stránku podpory firma doplní, ak nájde ďalšie prípady.

Zdroje, z ktorých vychádzame, neuvádzajú, koľkých používateľov sa vec týka ani kedy bude mazanie hotové.

## Čo to znamená pre vašu firmu

Meno klienta alebo predmet zmluvy v názve môže byť dôverný údaj aj bez samotnej konverzácie. Ak váš tím používa Claude na webe alebo v počítačovej aplikácii, odporúčame tieto kroky:

- Aktualizujte aplikáciu pre iOS alebo Android na verziu 1.260709 alebo novšiu.
- Obnovte otvorené karty s Claude v prehliadači a reštartujte Claude Desktop.
- Prejdite staré názvy chatov a projektov a hľadajte v nich mená klientov či iných osôb. Ak nájdete osobné údaje, opýtajte sa človeka zodpovedného za ich ochranu, či treba prípad zdokumentovať.
- Dôverné mená nepíšte do názvov v žiadnom online nástroji.

Ak Claude používate iba cez API alebo cez uvedených poskytovateľov cloudu, vašich názvov sa to podľa Anthropicu netýka.

Zdroj: [Anthropic](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider), [The Hacker News](https://thehackernews.com/2027/01/anthropic-admits-sharing-claude-chat.html)
