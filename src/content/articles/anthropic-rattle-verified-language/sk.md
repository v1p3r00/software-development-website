---
title: "Anthropic vydal Rattle, jazyk podobný Rustu, ktorý dokazuje správnosť kódu až po strojový kód x86"
description: "Rattle zabudováva formálne dôkazy do kompilácie a cieli na softvér písaný AI. Anthropic ho označuje za neauditovanú výskumnú ukážku, ktorú nebude udržiavať."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-správy, programovanie, ai]
date: 2026-12-21 07:42
image: /articles/anthropic-rattle-verified-language/share-sk.jpg
---

Anthropic zverejnil Rattle, programovací jazyk podobný Rustu, ktorý zabudováva formálne overovanie priamo do procesu zostavenia, informuje The New Stack z 19. decembra. Kód je na GitHube pod licenciou Apache 2.0. Anthropic ho opisuje ako výskumnú ukážku, ktorú neudržiava a do ktorej neprijíma príspevky, a varuje pred nasadením v produkcii.

## Ako Rattle funguje

Podľa popisu projektu je Rattle jazyk so závislými typmi pre programy všeobecného určenia, ktorých správnosť je overená od začiatku do konca, až po bajty spustiteľného súboru na cieľovom procesore. Funkcie majú kontrakty s podmienkami requires a ensures zapísané v AnTT, čo je teória závislých typov a nástroj na dokazovanie, ktorý Anthropic vydáva v tom istom repozitári.

Kompilátor dáva formálnu sémantiku medzireprezentácii jazyka nazývanej MIR. Z kontraktov vznikajú dôkazové povinnosti nad MIR. Overené backendy potom prekladajú MIR do spustiteľného súboru pre x86 Linux a každý z nich musí zachovať význam programu. Ak dôkaz zlyhá, zostavenie sa zastaví, pokiaľ vývojár overovanie nevypne v Bazeli alebo osobitným prepínačom.

Návrh počíta s tým, že veľkú časť kódu aj dôkazov budú písať jazykové modely. Podľa The New Stack obsahuje vydanie dve Agent Skills s názvami rattle a antt, ktoré majú AI agentom pomáhať generovať implementácie spolu s dôkazmi. Praktickým prínosom je aj rýchlosť: ak volajúci kód dokázal, že index je platný, prístupová funkcia vektora môže vynechať kontrolu hraníc za behu.

## Overený zlib a ďalšie čísla

Hlavnou ukážkou je overený zlib. Tri implementácie spĺňajú rovnakú špecifikáciu s približne 500 riadkami a jedna z nich používa vložený assembler AVX-512, ktorý je tiež dokázaný. Implementácie sa dajú cez Bazel vymeniť bez zásahu do dôkazov, ktoré na nich stavajú. V predbežných testoch na procesore AMD EPYC 9R45 so 42 testovacími súbormi rozbaľoval overený zlib celé súbory zhruba 1,5-krát rýchlejšie ako libdeflate. The New Stack upozorňuje, že chýbajúca podpora streamovania a prednastavených slovníkov porovnanie obmedzuje.

Medzi ciele Anthropicu patria ladiace zostavenia desaťkrát rýchlejšie ako v Ruste a inkrementálne zostavenia pod 100 milisekúnd od úpravy po binárku. Popis ich uvádza ako ciele, nie namerané výsledky. Podobne predbežne tvrdí, že sledovač lúčov napísaný v Rattle sa vyrovná priemyselným nástrojom pri scénach s miliónmi tvarov.

Rattle nadväzuje na októbrový výskum Anthropicu, v ktorom Claude spolu s firmou Theorem potvrdil bezpečnostné vlastnosti na úrovni assembleru vo viac ako 100 open source knižniciach.

## Známe obmedzenia

Anthropic uvádza viacero medzier. Frontend, ktorý prevádza zdrojový kód Rattle do MIR, je dôveryhodný, ale neoverený, pretože povrchový jazyk zatiaľ nemá definovanú sémantiku, a môže teda program potichu skompilovať chybne. Dôkazy končia pri modeli x86 a Linuxu, ktorý je testovaný na skutočnom hardvéri, ale nie dokázaný. Zastarané cache AnTT v minulosti prepustili aj nepravdivé tvrdenia, hoci pri Bazeli Anthropic o takom prípade nevie. Podporovaný je iba jeden používateľský proces x86-64 Linux bez glibc a dôkazy nevylučujú vyčerpanie zdrojov ani časové bočné kanály. Popis uvádza, že Rattle neprešiel bezpečnostným auditom.

The New Stack upozorňuje aj na riziko v procese. V repozitároch, kde pull requesty zlučujú agenti, sa oslabenie kontraktu môže stať ľahkou náhradou za opravu chyby. Portál uvádza, že jeho vlastník Insight Partners je investorom Anthropicu.

## Čo to znamená pre vašu firmu

Rattle nie je nástroj na okamžité nasadenie. Jasne však ukazuje, kam smeruje programovanie s AI: ak bude viac kódu písať stroj, tímy budú chcieť strojovo overené záruky, nie iba testy. Firmy, ktoré vyvíjajú bezpečnostne citlivý softvér, by mali takúto prácu na formálnom overovaní sledovať, pretože v najbližších rokoch môže ovplyvniť, ako sa kód generovaný AI kontroluje a schvaľuje.

Zdroj: [The New Stack](https://thenewstack.io/anthropic-rattle-verified-language/), [GitHub: anthropics/rattle](https://github.com/anthropics/rattle)
