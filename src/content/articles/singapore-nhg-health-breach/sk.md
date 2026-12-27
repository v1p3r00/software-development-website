---
title: "V singapurskej NHG Health boli odhalené údaje 1,1 milióna ľudí, cestou dnu bola aplikácia na prieskumy"
description: "Útočníci sa v auguste a septembri trikrát dostali do zákazníckeho systému. Zdravotné záznamy nezískali, videli však kódy chronických chorôb."
cover: "/images/library/lib-health-pills/cover.webp"
coverAlt: "Biele tablety na stole"
coverCredit: "Foto: Mx. Granger / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Iodine_pills.jpg"
tags: [it-správy, security, healthcare, data-breach]
date: 2026-12-27 07:36
image: /articles/singapore-nhg-health-breach/share-sk.jpg
---

Útočníci prenikli do zákazníckej databázy verejnej zdravotníckej skupiny NHG Health v Singapure a dostali sa k osobným údajom približne 1,1 milióna ľudí. Skupina to zistila 22. decembra 2026 pri kontrole kybernetickej bezpečnosti. BleepingComputer o prípade písal 24. decembra.

NHG Health sa stará o strednú a severnú časť Singapuru. Podľa záznamov útočníci vstúpili do systému trikrát, v auguste a septembri, takže prienik zostal približne tri mesiace neodhalený.

## Vstupnou bránou bol prieskum

Útočníci sa dostali dnu cez aplikáciu, ktorá zbiera spätnú väzbu od pacientov. Podľa vyšetrovania využili slabinu aplikácie a zneužili kľúč relácie. To je digitálna priepustka, ktorá udržiava používateľa alebo program prihlásený.

Odtiaľ sa dostali do systému na správu vzťahov so zákazníkmi, kde má skupina kontaktné údaje. S aplikáciou súvisia firmy NTT, Avanade, Microsoft, Sitecore a Vercel. Správa neuvádza, v čom softvéri predpokladaná chyba bola.

V októbri pribudla bezpečnostná aktualizácia a odvtedy sa ďalší prienik nezistil.

## Čo bolo odhalené

- mená, kontaktné údaje a vek
- čísla NRIC, teda singapurské identifikačné čísla
- administratívne kódy chronických chorôb

Posledná položka je najcitlivejšia. Kód nie je celá zdravotná dokumentácia, môže však naznačiť, s akou chorobou človek žije.

Zdravotné záznamy pacientov a finančné údaje sú uložené oddelene a odhalené neboli. Vyšetrovanie nenašlo dôkaz, že by niekto údaje zmenil alebo skopíroval, a nikto nežiadal výkupné. Chýbajúci dôkaz však nie je istota, preto by dotknutí ľudia mali zostať opatrní.

## Úloha umelej inteligencie

Minister zdravotníctva Ong Ye Kung označuje prípad za ďalší príležitostný útok, pri ktorom nástroje AI využívajú zraniteľnosti. Úrady neuviedli, o aké nástroje malo ísť, a ich použitie ani nepotvrdili.

Ministerstvo plánuje častejšie bezpečnostné aktualizácie. AI chce používať aj samo pri penetračných testoch, teda pri skúšobných útokoch na vlastné systémy, ktoré majú nájsť slabé miesta.

NHG Health zablokovala dotknutý účet a odpojila zákaznícke prieskumy. Prípad nahlásila agentúre pre kybernetickú bezpečnosť, komisii na ochranu osobných údajov a polícii.

## Čo to znamená pre vašu firmu

Zdravotnícke systémy obstáli. Problémom bol vedľajší nástroj napojený na veľkú databázu. Podobné prepojenie má mnoho firiem, či už ide o prieskum, rezervačný formulár alebo nástroj na newslettre.

- Spíšte si cudzie nástroje, ktoré čítajú údaje vašich zákazníkov, a zrušte prístup, ktorý nepotrebujú.
- Prieskumu dajte len tie polia, ktoré používa. Rodné čísla ani zdravotné kódy tam väčšinou nepatria.
- Nastavte prístupovým kľúčom obmedzenú platnosť a pravidelne ich meňte.
- Pravidelne kontrolujte záznamy o prístupoch. Tu tri vstupy z augusta a septembra vyšli najavo až v decembri.

Ak môžu byť v systéme NHG aj vaše údaje, nedôverujte správam, ktoré spomínajú vaše zdravie alebo identifikačné číslo. Aj oficiálne odporúčanie znie dávať pozor na phishing a zneužitie totožnosti.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/singapore-healthcare-data-breach-impacts-11-million-people/)
