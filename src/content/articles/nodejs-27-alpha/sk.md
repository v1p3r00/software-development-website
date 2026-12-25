---
title: "Node.js 27 je v alfa verzii, projekt prechádza na jedno hlavné vydanie ročne"
description: "Prvé alfa verzie Node.js 27 sú pripravené na testovanie. Prinášajú V8 15.6 a OpenSSL 4.1, dlhodobú podporu získa verzia 27 v októbri 2027."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-správy, programming, javascript]
date: 2026-12-25 07:25
image: /articles/nodejs-27-alpha/share-sk.jpg
---

Vyšli prvé alfa verzie Node.js 27 a s nimi sa začína nový spôsob vydávania tohto prostredia pre JavaScript. Namiesto dvoch hlavných verzií ročne bude odteraz len jedna. Podľa článku InfoQ z 23. decembra bola prvá na rade zostava 27.0.0-alpha.0.0.0, 17. decembra nasledovala 27.0.0-alpha.0.4.0.

## Jedna verzia ročne, vždy s dlhou podporou

Dlhodobú podporu (LTS) doteraz dostávali len párne verzie Node.js. Nepárne podľa projektu používalo málo ľudí a nováčikov dvojaký systém miatol. Tím zložený najmä z dobrovoľníkov pritom musel udržiavať štyri až päť aktívnych vetiev naraz, čo prestávalo byť únosné.

Po novom získa LTS každá hlavná verzia. Prejde tromi fázami:

- alfa od októbra do marca, keď sú ešte povolené zmeny narúšajúce kompatibilitu
- Current od apríla do októbra, čas na stabilizáciu
- LTS počas 30 mesiacov s bezpečnostnými opravami

Node.js 27.0.0 má vyjsť v apríli 2027, štatút LTS dostane v októbri 2027 a podpora sa skončí v apríli 2030. Číslo verzie odteraz zodpovedá roku prvého stabilného vydania. Projekt upozorňuje, že termíny sa ešte môžu zmeniť.

## Čo je nové v kóde

Jadro V8 prechádza z verzie 14.6 na 15.6. Predvolene sú zapnuté nové funkcie JavaScriptu, napríklad `Math.sumPrecise()`, `Iterator.zip()` a `Iterator.prototype.join()`. Zápis `import defer`, ktorý modul načíta, ale spustí ho až pri prvom použití, treba zatiaľ povoliť prepínačom.

Pribalené OpenSSL bolo aktualizované na 4.1.0, neskoršie alfa verzie používajú 4.1.1. Zmizla podpora OpenSSL engine a pribalený poskytovateľ FIPS.

## Zmeny, ktoré môžu rozbiť aplikácie

- **Serializácia:** `v8.serialize()`, `structuredClone()` a `postMessage()` používajú nový formát dát. Verzia 27 prečíta staršie dáta, staršie verzie však nový formát neprečítajú.
- **Pamäť:** bez nastavenia `--max-old-space-size` je predvolený limit old generation polovica fyzickej pamäte alebo limitu kontajnera, v rozmedzí od 256 MB do 4 GB.
- **Staré moduly:** modul `domain` už pri behu vypisuje upozornenie na ukončenie podpory.
- **Náhodné čísla:** `Math.random()` vracia pri rovnakom `--random-seed` iné postupnosti.

Štart sprevádzala aj komplikácia. Niektoré správcovské nástroje považovali prvú alfu za verziu `latest`, takže používatelia mohli dostať testovaciu zostavu. Podľa autora hlásenia na GitHube to do 18. novembra viaceré nástroje upravili.

## Čo to znamená pre vašu firmu

Alfa verzie nie sú určené do ostrej prevádzky. Ak vaša firma používa servery s Node.js, zostaňte na podporovanej verzii LTS. Pri verzii 26 skontrolujte, či máte aspoň 26.15.1, ktorá opravuje [kritickú chybu v JSON.parse](/sk/articles/nodejs-26-json-parse-rce/).

Ak udržiavate knižnice, zaraďte alfu do automatických testov už teraz, aby sa problémy ukázali pred aprílom. Ak ukladáte serializované dáta do vyrovnávacej pamäte alebo fronty, naplánujte prechod tak, aby ich staré a nové servery omylom nezdieľali.

Zdroje: [InfoQ](https://www.infoq.com/news/2026/12/node-27-alpha/), [Node.js](https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule)
