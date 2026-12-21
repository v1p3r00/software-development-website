---
title: "Microsoft posúva post-kvantový termín na koniec roka 2027 a vstupuje do PQC Alliance"
description: "Microsoft chce mať kritické produkty na hybridnej post-kvantovej kryptografii do konca roka 2027 namiesto 2029. Odvoláva sa na riziká spojené s AI."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, kryptografia]
date: 2026-12-21 07:41
image: /articles/microsoft-post-quantum-2027-deadline/share-sk.jpg
---

Microsoft do konca roka 2027 prevedie svoje kritické produkty a služby na hybridnú post-kvantovú kryptografiu, o dva roky skôr, než bol doterajší cieľ v roku 2029. Zmenu oznámil Mark Russinovich v blogu Microsoft Security 18. decembra. Firma zároveň vstupuje do Post-Quantum Cryptography Alliance (PQCA), projektu, ktorý prevádzkuje Linux Foundation, a s ďalšími veľkými technologickými firmami podpísala spoločné vyhlásenie na podporu rýchlejšieho nasadenia kvantovo odolného šifrovania.

## Prečo sa harmonogram zmenil

Post-kvantová kryptografia (PQC) označuje šifrovacie metódy, ktoré majú odolať útokom budúcich kvantových počítačov. Tie by mohli prelomiť veľkú časť dnešnej kryptografie s verejným kľúčom. Odvetvie doteraz riešilo najmä otázku, kedy budú takéto stroje dostatočne veľké.

Argumentácia Microsoftu sa teraz čiastočne opiera o AI. Podľa Windows Report firma píše, že AI môže pomôcť nájsť slabiny v matematike, na ktorej stojí klasická kryptografia, a odvoláva sa na správy, podľa ktorých také slabiny našli modely OpenAI a Anthropic. Microsoft spomína aj útoky typu „zhromaždi teraz, dešifruj neskôr“, pri ktorých útočníci zbierajú šifrované dáta už dnes a čakajú, kým ich budú vedieť dešifrovať. Firma zdôrazňuje, že súčasné šifrovanie nie je zrazu prelomené.

Russinovich podľa CyberScoop označuje tento krok za „jeden z najzávažnejších bezpečnostných prechodov, ktorým naše odvetvie čelilo“.

## Hybridná kryptografia a flexibilita

Microsoft plánuje používať hybridnú kryptografiu, teda klasické a post-kvantové algoritmy súbežne. Ak sa jeden z nich ukáže ako slabý, druhý stále chráni spojenie alebo dáta. Podľa firmy tento prístup uľahčuje aj zavádzanie nových algoritmov, keď sa štandardy zmenia.

Rýchla výmena algoritmov je hlavným dôvodom vstupu do PQCA. Microsoft chce s alianciou pracovať na kryptografickej agilite, priemyselnom štandarde, ktorý umožní meniť algoritmy aktualizáciou konfigurácie namiesto prepisovania aplikácií.

Spoločné vyhlásenie o rýchlejšom nasadení podporujú podľa CyberScoop popri Microsofte aj Amazon, Anthropic, Apple, Cloudflare, Google, Meta, OpenAI a Oracle.

## Nové nástroje pre zákazníkov

Microsoft pripravuje aj nástroje, ktoré zákazníkom pomôžu zistiť, čo treba zmeniť. Podľa Windows Report prídu začiatkom roka 2027 nové funkcie pripravenosti na PQC v Microsoft Security Exposure Management a Microsoft Perception. Vytvoria inventár certifikátov, algoritmov, knižníc a závislostí, označia zraniteľné systémy a pomôžu určiť poradie opráv. Pre vývojárov bude nástroj MDASH hlásiť kryptografické riziká ako upozornenia GitHub code scanning.

Firma odporúča organizáciám udržiavať systémy aktualizované, zmapovať kryptografické závislosti, nasadiť hybridné riešenia založené na štandardoch PQC a izolovať systémy, ktoré nie je možné včas aktualizovať. Podrobnosti a plán chce Microsoft zverejniť koncom januára 2027.

Pohli sa aj ďalší. CyberScoop pripomína, že americká federálna vláda posunula vlastný cieľ pre PQC z roku 2035 na 2030, NIST plánuje rýchlejšie vyraďovanie starších šifier a Google aj Cloudflare si stanovili podobné alebo kratšie lehoty.

## Čo to znamená pre vašu firmu

Keď veľký dodávateľ posunie termín o dva roky dopredu, dodávatelia, audítori a regulátori ho zvyčajne nasledujú. Firmy, ktoré používajú produkty Microsoftu, dostanú post-kvantovú ochranu na mnohých miestach cez aktualizácie, ich vlastné aplikácie, zariadenia a prepojenia s partnermi sa však samy nezmenia. Prvým praktickým krokom je inventár: kde firma používa šifrovanie, na aké knižnice a certifikáty sa spolieha a ktoré systémy spracúvajú dáta, ktoré musia zostať dôverné ešte mnoho rokov. Systémy, ktoré sa nedajú aktualizovať, napríklad staršie priemyselné alebo vstavané zariadenia, potrebujú plán izolácie alebo výmeny.

Zdroj: [CyberScoop](https://cyberscoop.com/microsoft-accelerates-post-quantum-cryptography-2027-linux-foundation/), [Windows Report](https://windowsreport.com/microsoft-moves-post-quantum-cryptography-deadline-from-2029-to-2027/)
