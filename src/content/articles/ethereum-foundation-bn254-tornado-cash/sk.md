---
title: "Ethereum Foundation označila krivku BN254 za nebezpečnú, používateľom Tornado Cash radí vybrať prostriedky"
description: "Krivku, na ktorej stojí Tornado Cash a ďalšie SNARK systémy, treba podľa výskumníkov považovať za slabú aj voči klasickým útočníkom."
cover: "/images/library/lib-crypto/cover.webp"
coverAlt: "Minca bitcoinu na klávesnici notebooku"
coverCredit: "Foto: Satheesh Sankaran / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Bitcoin_on_Laptop_Keyboard.jpg"
tags: [it-správy, bezpečnosť, kryptografia, kryptomeny]
date: 2026-12-09 07:36
---

Ethereum Foundation vyzvala používateľov kryptomixéra Tornado Cash, aby si vybrali svoje prostriedky. Jej výskumníci dospeli k záveru, že BN254, eliptická krivka používaná v mnohých systémoch dôkazov s nulovou znalosťou, už nie je dôveryhodná. V blogovom príspevku z nedele 6. decembra Justin Drake a Antonio Sanso napísali, že „BN254 should now be treated as insecure, including against classical, non-quantum attackers“, teda že BN254 treba odteraz považovať za nebezpečnú aj voči klasickým, nekvantovým útočníkom.

Varovanie je vážne, pretože BN254 nie je okrajový nástroj. Podľa príspevku na nej stojí Tornado Cash a ďalšie systémy založené na SNARK dôkazoch na Ethereu aj na iných sieťach.

## Čo hovorí nadácia

Nadácia zdôraznila, že základná sieť Ethereum je v bezpečí. Podľa Decryptu príspevok uvádza: „Ethereum L1 is not at risk. ETH and tokens held in ordinary wallets are not affected and need no action.“ Bežných peňaženiek s ETH a tokenmi sa to teda netýka a netreba nič robiť.

Používateľom Tornado Cash však odporúča, aby si v najbližších týždňoch pokojne vybrali prostriedky. Výskumníci dodali: „Do not panic and do not rush: withdrawal is one transaction per deposit.“ Výber je teda jedna transakcia na jeden vklad a netreba panikáriť. Radia vyberať do peňaženiek, ktoré používateľ sám kontroluje, pri každom výbere použiť novú adresu a nikdy nezdieľať poznámku k vkladu, ktorú nazvali kľúčom k vkladu. Upozornili aj na pravdepodobný výskyt falošných webov a falošných „záchranných“ služieb.

Problém sa týka aj ďalších nástrojov na ochranu súkromia postavených na BN254 vrátane Railgun a Privacy Pools. Rollupy, mosty a aplikácie, ktoré používajú dôkazy na BN254, majú podľa nadácie prehodnotiť viacvrstvovú ochranu, hoci väčšiny aplikácií na Ethereu sa problém netýka.

Príspevok nevysvetlil technickú podstatu slabiny ani to, ako bola objavená.

## Rušný týždeň pre kryptografiu

Varovanie prišlo na konci napätého týždňa. V stredu americká Národná bezpečnostná agentúra (NSA) vyzvala na rýchlejší prechod na postkvantovú kryptografiu a odvolala sa na objavy, ktoré jej dôverne oznámili AI firmy. V sobotu Anthropic a OpenAI uviedli, že ich modely našli slabiny v časti kryptografie, ktorá chráni internet, dotknuté systémy však nemenovali a podľa nich nejde o bezprostrednú hrozbu. Ethereum Foundation svoje zistenie o BN254 s týmito oznámeniami nespojila.

Vitalik Buterin uviedol, že „privacy is one thing that will take longer to make quantum-safe“, teda že súkromie potrvá dlhšie zabezpečiť proti kvantovým útokom. Navrhol zatiaľ držať v takto zraniteľných protokoloch menej peňazí a vyzval Ethereum na prijatie návrhu EIP-8288.

## Peniaze sa hýbu

Používatelia už konajú. Podľa Crypto Briefing odtieklo z Tornado Cash po varovaní približne 28 900 ETH a ďalšie weby v nasledujúcich dňoch sledovali výbery v hodnote desiatok miliónov dolárov.

Tornado Cash má zložitú minulosť. Americké ministerstvo financií naň v roku 2022 uvalilo sankcie s tým, že od roku 2019 vypral viac ako 7 miliárd dolárov vrátane peňazí ukradnutých severokórejskou skupinou Lazarus. Sankcie boli zrušené v marci 2025. Vývojár Roman Storm bol v auguste 2025 odsúdený za sprisahanie s cieľom prevádzkovať nelicencovaný prevod peňazí a opakovaný proces v ostatných bodoch obžaloby je naplánovaný na apríl 2027.

## Čo to znamená pre vás

Kto má vklad v Tornado Cash, Railgun alebo Privacy Pools, mal by sa riadiť radou nadácie a pokojne, vklad po vklade, vybrať prostriedky, iba cez oficiálne rozhranie alebo dôveryhodné nástroje. Bežní držitelia ETH a tokenov nemusia robiť nič. Vývojári stavajúci na BN254 by mali začať plánovať prechod na iné krivky.

Zdroj: [Decrypt](https://decrypt.co/384656/tornado-cash-users-told-to-calmly-withdraw-as-ethereum-foundation-flags-bn254-flaw), [The Block](https://theblock.co/news/ecosystems/2026-12-06-ethereum-foundation-says-widely-used-cryptography-is-weak-urges-tornado-cash-users-to-withdraw-funds-450811), [Crypto Briefing](https://cryptobriefing.com/tornado-cash-28900-eth-outflows-bn254/)
