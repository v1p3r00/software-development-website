---
title: "Google vyplatil odmenu 75 000 dolárov za chybu so spustením kódu v službe Formbox"
description: "Rakúsky výskumník Simon Koeck zmenil chybovú stránku formulára na spúšťanie kódu na serveri a dostal sa k privilegovanému servisnému účtu Google."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, reverse-engineering, bug-bounty]
date: 2026-12-09 07:19
---

Google vyplatil rakúskemu bezpečnostnému výskumníkovi Simonovi Koeckovi 75 000 dolárov za reťazec chýb, ktorý umožnil spúšťať kód na serveroch internej formulárovej služby Formbox. Koeck zverejnil svoj rozbor v pondelok 7. decembra, keď Google chybu koncom novembra opravil. Zraniteľnosť ho priviedla od odoslania odpovede vo formulári až k prístupovým údajom servisného účtu Google s privilegovaným prístupom.

## Ako chyba fungovala

Formbox beží ako samostatná aplikácia na App Engine. Koeck ju podľa The Register našiel cez URL na odosielanie formulárov uvedenú v politike zabezpečenia obsahu (CSP) blogu YouTube.

Prvou slabinou bola injekcia šablón na strane servera. Chybová stránka formulára síce escapovala špeciálne znaky HTML, výrazy šablón Django vo vstupe používateľa však vyhodnocovala. „The form's error page treated submitted answers as Django template code instead of plain text,“ napísal Koeck v e-maile pre The Register. Odoslané odpovede sa teda spracúvali ako kód šablóny, nie ako obyčajný text.

To samo osebe nestačilo na plnú kontrolu. Reťazec uzavrela druhá slabina. Podľa Koecka Formbox spúšťal uložené definície formulárov cez funkciu eval v Pythone, čím sa právo zapisovať do databázy zmenilo na spúšťanie kódu. Kto mohol zapisovať do údajov opisujúcich formulár, mohol prinútiť Python vykonať čokoľvek.

S kódom bežiacim na serveri Koeck získal prístupový token a údaje servisného účtu Google s privilegovaným prístupom k službám prepojeným s Formboxom. Podľa The Register sa takéto interné nasadenia App Engine často dostanú aj k Stubby, internému systému vzdialeného volania procedúr v Google. Koeck sa tu zastavil, pretože dopad chyby už preukázal.

## Silný rok jedného výskumníka

Odmena za Formbox zvýšila Koeckove tohtoročné zárobky od Google na 165 000 dolárov. V októbri dostal 90 000 dolárov za chybu umožňujúcu vzdialené spustenie kódu v platforme vývojárskej dokumentácie Google DevSite. Tam sa spojila session cookie frameworku Flask podpísaná vlastným kľúčom a nebezpečná deserializácia.

Koeck uviedol, že pri výskume čiastočne využil pomoc AI, no reťazec útoku a jeho kroky sú jeho vlastnou prácou.

Google samostatné vyhlásenie nevydal. Chybu opravil ešte pred zverejnením rozboru a odmenu vyplatil cez svoj program odmien za zraniteľnosti.

## Čo to znamená pre vás

Pre vývojárov je prípad učebnicovým príkladom dvoch starých chýb, ktoré sa stále objavujú v produkčnom kóde. Ak vstup používateľa prechádza šablónovacím nástrojom, aj po escapovaní HTML v ňom môže bežať logika šablóny. A ak sa uložené dáta posielajú do `eval()`, akékoľvek právo zápisu sa mení na spustenie kódu. Na nájdenie ani jednej netreba exotické nástroje a oplatí sa ich hľadať v interných nástrojoch, ktoré nedostávajú takú kontrolu ako verejné produkty.

Pre bezpečnostné tímy je poučná aj Koeckova cesta. Málo známu internú službu našiel cez verejnú hlavičku CSP. Tieto hlavičky vymenúvajú domény, ktorým web dôveruje, a môžu prezradiť backendové služby, ktoré nikto nemal objavovať. Prejsť si, čo prezrádzajú vlastné hlavičky CSP, je lacná kontrola.

Zdroj: [The Register](https://www.theregister.com/security/2026/12/07/google-pays-75k-bounty-for-executing-code-in-feedback-forms/5315091), [Ecosistema Startup](https://ecosistemastartup.com/google-pago-us75-000-por-un-rce-en-su-servicio-formbox/), [The New Stack](https://thenewstack.io/google-devsite-rce-bounty/)
