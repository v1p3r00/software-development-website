---
title: "OpenAI zverejnila modelom vytvorený dôkaz časti Birchovej a Swinnertonovej-Dyerovej domnienky o hodnosti"
description: "Preprint a formalizácia v Leane tvrdia, že domnienka o hodnosti platí pre všetky eliptické krivky nad racionálnymi číslami. Recenzia zatiaľ chýba a ide len o časť domnienky."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Skrine superpočítača vo výpočtovom centre"
coverCredit: "Foto: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [it-správy, ai, veda]
date: 2026-12-21 07:46
image: /articles/openai-bsd-conjecture-proof/share-sk.jpg
---

OpenAI zverejnila preprint vytvorený pomocou svojich AI modelov, ktorý tvrdí, že dokazuje časť Birchovej a Swinnertonovej-Dyerovej domnienky týkajúcu sa hodnosti, a to pre každú eliptickú krivku nad racionálnymi číslami. Práca nesie dátum 19. decembra 2026 a podľa Unite.AI sa 20. decembra objavila vo verejnom matematickom repozitári OpenAI spolu s formalizáciou v systéme na overovanie dôkazov Lean. Výsledok zatiaľ neprešiel odbornou recenziou.

## Čo sa tvrdí a čo nie

Birchova a Swinnertonova-Dyerova domnienka, skrátene BSD, je jedným zo siedmich problémov milénia, ktoré vyhlásil Clayov matematický inštitút. Spája dva pohľady na eliptickú krivku. Prvý je algebraický: koľko nezávislých racionálnych bodov krivka má, čo sa nazýva hodnosť. Druhý je analytický: ako sa správa L-funkcia priradená krivke v bode s rovná 1.

Domnienka o hodnosti hovorí, že tieto dve čísla sa zhodujú, teda že hodnosť krivky sa rovná rádu nulového bodu L-funkcie v bode s rovná 1. Práve túto časť považuje za dokázanú preprint OpenAI s názvom „The rank conjecture of Birch and Swinnerton-Dyer for elliptic curves over Q“.

Úplná domnienka ide ďalej. Predpovedá aj presný vzorec pre prvý nenulový koeficient Taylorovho rozvoja L-funkcie, zložený z veličín ako periódy, regulátor, lokálne faktory, torzia a Tateova-Šafarevičova grupa. Podľa Unite.AI nová práca tento koeficient vo všeobecnosti výslovne neurčuje a portál výsledok opisuje ako užší než úplná domnienka.

Matematici už predtým vyriešili prípady s analytickou hodnosťou nula a jedna a pokryli aj väčšinu kriviek, ak sú zoradené podľa výšky. V práci z 7. októbra 2026 OpenAI uviedla úplný vzorec iba pre prípady, keď má istá Selmerova grupa korang nula alebo jedna.

## Ako je dôkaz postavený

Unite.AI opisuje argument ako dve nezávislé nerovnosti. Jeden smer využíva posuny o nezávislé body a odhady kanonickej výšky. Druhý vychádza z nulového bodu L-funkcie v strede, zostavuje matice skalárnych súčinov a pomocou nich získava racionálne body a dokazuje ich nezávislosť. Podľa článku sa ani jedna nerovnosť neopiera o konečnosť Tateových-Šafarevičových grúp.

Súčasťou zverejnenia sú aj sprievodné preprinty s rovnakým dátumom, jeden o Riemannovej hypotéze pre eliptické krivky a ich symetrické mocniny a druhý o konečnosti Tateových-Šafarevičových grúp abelovských variet nad číselnými telesami. Podľa návodu k Leanu v repozitári je formalizovaná identita hodností, eliptická Riemannova hypotéza aj výsledok o konečnosti. Rozšírenie na vyššie symetrické mocniny formalizované nie je. Overovanie pripúšťa iba štandardné axiómy Leanu.

Popis repozitára uvádza, že väčšina výsledkov vznikla rovnakým postupom, v priemere s tromi hodinami „premýšľania ChatGPT Pro“ na jeden výsledok, pri približne 4000 zadaných problémoch. OpenAI označuje rukopisy za surové výskumné dáta, nie za hotové odborné články, upozorňuje, že neformalizované výsledky môžu obsahovať chyby, a otázku zásluh a prvenstva prenecháva matematickej komunite.

## Čo bude ďalej

Formalizácia v Leane overuje, že uvedené vety vyplývajú z použitých definícií a axióm. Odborníci však ešte musia potvrdiť, že formálne tvrdenia skutočne zodpovedajú domnienke a že použité stavebné prvky sú správne. Unite.AI zatiaľ neinformuje o reakciách nezávislých matematikov. O tvrdení rozhodne táto kontrola, nie samotné oznámenie.

## Čo to znamená pre vašu firmu

Pre väčšinu firiem nemá výsledok priame využitie. Je však signálom, ako rýchlo sa AI systémy zlepšujú v dlhých úlohách, ktorých správnosť sa dá overiť. Nástroje na formálne overovanie ako Lean, v ktorých stroj kontroluje každý krok, sa stávajú praktickým spôsobom, ako dôverovať výstupom AI tam, kde sú chyby drahé, napríklad pri správnosti softvéru a v kryptografii.

Zdroj: [Unite.AI](https://www.unite.ai/openai-releases-model-generated-proof-of-bsd-rank-conjecture/)
