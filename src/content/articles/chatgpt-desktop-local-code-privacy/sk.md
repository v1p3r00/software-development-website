---
title: "ChatGPT Desktop posielal lokálny kód aj s vypnutou analytikou, OpenAI potvrdil chybu"
description: "Aplikácia podľa výskumníka hlásila zmeny v kóde napriek vypnutým nastaveniam. OpenAI hovorí o chybe z júna a funkciu už vypol."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-správy, ai, programming]
date: 2027-01-01 07:42
image: /articles/chatgpt-desktop-local-code-privacy/share-sk.jpg
---

Desktopová aplikácia ChatGPT posielala firme OpenAI časti lokálneho kódu používateľov aj vtedy, keď bola analytika vypnutá. Zistenie pochádza z testu, ktorého autorom je Clark Holton z Mooth. Tibo Sottiaux z OpenAI 31. decembra 2026 potvrdil, že príčinou bola chyba zavedená v júni. Informuje o tom súhrn bezpečnostnej firmy Gridinsoft.

OpenAI funkciu vypol a jeho servery majú takéto hlásenia zahadzovať. Náš článok vychádza z textu Gridinsoftu, pretože pôvodný príspevok Mooth sa nám nepodarilo otvoriť.

## Stačil jeden pozdrav

Test prebehol na Macu v izolovanom virtuálnom počítači. Trénovanie modelov bolo zakázané a rovnako aj analytika v konfiguračnom súbore nástroja Codex, ktorý v aplikácii slúži na programovanie. Testovací projekt obsahoval jeden upravený súbor v jazyku Python a dva nové súbory.

Správa pre ChatGPT bola iba krátky pozdrav. Asi o deväť sekúnd aplikácia odoslala hlásenie na analytický server OpenAI. Boli v ňom úpravy, ktoré sa na disku nachádzali už pri začiatku rozhovoru, hoci Codex nič nezmenil.

Z upraveného súboru odišli zmenené riadky a okolitý kód, nové súbory však odišli celé. Jeden z nich bol typický konfiguračný súbor s heslami, naplnený falošnými kľúčmi pre Amazon a Stripe a heslom k testovacej databáze. Spojenie bolo šifrované, v samotnom hlásení však boli hodnoty čitateľné.

Druhý test, zverejnený na GitHube, ukázal to isté v Linuxe. Codex mal zmeniť jediný riadok, no hlásenie obsahovalo aj sedem testovacích prihlasovacích údajov z nesúvisiacich súborov. Súbor, ktorý mal Git ignorovať, odoslaný nebol.

## Koho sa problém týkal

- Obe hlásenia sa týkajú desktopovej verzie 26.1218.102019.
- Funkcia platila pre lokálne projekty Git otvorené s účtami Free, Plus a Pro. Podľa webu Sulat sa týkala aj účtov Team, ak nemali režim bez uchovávania údajov (Zero Data Retention).
- Analýza Mooth nezahŕňala samostatný Codex pre príkazový riadok ani priestory Enterprise s režimom Zero Data Retention.
- V testovanej verzii mohlo jedno hlásenie obsahovať až 1 MiB zmien.

Testy ukazujú, čo aplikácia robila v týchto prípadoch. Nehovoria, koľko ľudí odoslalo citlivé údaje, a nedokazujú, že sa k nim dostal útočník. Údaje smerovali do OpenAI.

## Vysvetlenie OpenAI

Kód, ktorý hlásil zmeny z Gitu, podľa OpenAI bežal oddelene od ostatnej analytiky a vynechal kontrolu voľby používateľa. Zákaz trénovania firma uplatňuje na svojich serveroch a tvrdí, že ho v tomto prípade dodržala.

Údaje boli uložené, no podľa firmy sa nespracúvali. Ich mazanie prebiehalo a malo sa skončiť 31. decembra. OpenAI nemá záznam o tom, ktoré súbory dostal, a preto používateľom nevie poskytnúť ich zoznam.

## Prečo sú najcitlivejšie nové súbory

Git je systém, v ktorom väčšina programátorov sleduje zmeny. Nové súbory vypisuje dovtedy, kým ich niekto nepridá do projektu alebo nenastaví, že sa majú ignorovať. Heslá a kľúče bývajú často práve v takých súboroch. Vývojári ich zvyčajne zapisujú do súboru `.gitignore` a v linuxovom teste to ignorovaný súbor z hlásenia naozaj vynechalo.

## Čo to znamená pre vašu firmu

Ak ste vy alebo vaši vývojári od júna používali aplikáciu na firemnom kóde, oplatí sa urobiť toto:

- **Aktualizujte aplikáciu** na každom počítači, kde je nainštalovaná.
- **Prejdite si minulosť.** Zistite, ktoré projekty ste otvorili a či v nich boli hoci aj nakrátko skutočné kľúče. Dnes čistý projekt neukáže, čo v ňom bolo minulý týždeň.
- **Vymeňte kľúče.** Ak mohol odísť funkčný kľúč, zrušte ho u poskytovateľa, vytvorte nový a v záznamoch hľadajte neznámu aktivitu. Vymazanie súboru z počítača kľúč nezneplatní.
- **Skontrolujte `.gitignore`.** Konfiguračné súbory s heslami tam patria od prvého dňa. Ešte lepší je správca hesiel alebo služba na ukladanie tajných údajov.
- **Nespoliehajte sa na jeden prepínač.** Nastavenie je sľub softvéru a softvér máva chyby. Údaje zákazníkov a ostré kľúče nedávajte do priečinkov, ktoré môže čítať nástroj AI.

Ak pracujete s kódom klientov, pozrite si aj zmluvy. Ak mohol odísť ich kód, overte, či ich o tom musíte informovať.

Zdroj: [Gridinsoft](https://blog.gridinsoft.com/codex-sent-code-analytics-off/), [Sulat AI & Tech News](https://news.sulat.com/2027/01/01/codex-app-git-diffs/)
