---
title: "Bend 2 spája kód podobný Pythonu s matematickými dôkazmi a beží na CPU aj GPU"
description: "V open source jazyku od Victora Taelina určíte pravidlá, ktoré musí kód od AI dokázateľne dodržať. Časť nástrojov však overená nie je."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-správy, programming, open-source]
date: 2026-12-30 07:33
image: /articles/bend-2-programming-language/share-sk.jpg
---

Bend 2 je open source programovací jazyk, ktorý pripomína Python a dokáže kontrolovať matematické dôkazy o programe. Jeho autorom je Victor Taelin, výskumník v oblasti funkcionálneho programovania. Portál InfoQ o jazyku písal 27. decembra 2026 na základe Taelinovej prednášky na stretnutí SF Lean Meetup.

Jazyk reaguje na aktuálny problém. Modely AI píšu čoraz viac kódu a ľudia ho nestíhajú celý dôkladne čítať. V jazyku Bend 2 človek určí pravidlá a kompilátor ich potom vynucuje.

## Zákony, ktoré AI neobíde

Pravidlá sa volajú zákony (laws) a sú v súbore `LAWS.bend`. Dôkaz, že ich program dodržiava, patrí do súboru `PROOF.bend` a môže ho napísať človek aj AI agent. Taelin opisuje formálny dôkaz ako test, ktorý pokrýva nekonečné množstvo vstupov.

Ukážkou bola malá hra na mriežke so zákonom, že žiadna séria ťahov nesmie viesť k vlajke. AI agent potom pridal pohyb, ktorý na okraji plochy pokračuje na opačnej strane. Kompilátor zmenu odmietal, kým zákon opäť neplatil. Podmienkou je, že AI môže súbor so zákonmi iba čítať.

## Rýchlosť na procesoroch a grafických kartách

Bend 2 sa prekladá do natívneho kódu alebo do programov pre grafické čipy. Vývojár len označí, ktoré volania môžu bezpečne bežať naraz, a nemusí riešiť vlákna ani zámky.

Merania pochádzajú od Taelina a z projektu:

- Priemer 16 programov: C 2,78 sekundy, Bend 3,62, Lean 6,54 a TypeScript 7,33.
- Simulácia Game of Life na čipe M4 Max: 7,80 sekundy na jednom jadre, 0,65 na 16 jadrách a 0,063 na grafickej jednotke.
- Nepravidelné spracovanie textu: 2,144 sekundy na jednom jadre, 0,198 na viacerých vláknach procesora a 1,075 na grafickej jednotke.

Posledný riadok ukazuje, že grafický čip nie je vždy najlepšia voľba. Najviac pomáha vtedy, keď sa práca dá rozdeliť rovnomerne.

## Čo zatiaľ dokázané nie je

Jadro, ktoré kontroluje dôkazy, je napísané a overené v zavedenom dôkazovom jazyku Lean 4. Samostatný príkaz ním dôkazy skontroluje ešte raz.

Ostatné časti majú slabšie záruky. Bežný kompilátor a kontrola typov sú v TypeScripte, z 99 percent ich napísala AI a overené nie sú. Neoverené sú aj časti, ktoré generujú kód pre C, CUDA, Metal a JavaScript, takže spustený program sa môže správať inak než ten dokázaný. Taelin plánuje, že AI agenti prepíšu kompilátor do jazyka Bend a overia ho jeho vlastnými zákonmi.

Existuje aj ľudská hranica. Používateľ pdpi na Hacker News opisuje, ako mal agent odstrániť v hre steny. Pravidlo „nedá sa vyhrať“ zachoval tak, že zmenil pohyb na uhlopriečny. Zákon platil, ale hra bola iná. Dôkaz pokrýva len to, čo niekto zapísal.

## Čo to znamená pre vašu firmu

Bend 2 je mladý jazyk a dnes nie je rozumným základom pre firemný systém. Jeho myšlienku však môžete využiť v ktoromkoľvek jazyku:

- Spíšte pravidlá, ktoré váš softvér nesmie nikdy porušiť, napríklad že suma faktúry sa rovná súčtu položiek.
- Urobte z nich automatické testy, ktoré sa spustia pri každej zmene.
- Nedovoľte AI agentovi meniť tieto testy bez súhlasu človeka.

Zdroj: [InfoQ](https://www.infoq.com/news/2026/12/bend-formal-autoresearch-loops/)
