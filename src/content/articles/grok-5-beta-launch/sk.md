---
title: "SpaceX spustil beta verziu Grok 5, model dobehol špičku a láka na nižšiu cenu"
description: "Nový model získal v nezávislom indexe 60 bodov, jeho predchodca mal 34. Za Claude Opus 5.6 zaostáva, podľa SpaceX je však podstatne lacnejší."
cover: "/images/library/lib-co-spacex/cover.webp"
coverAlt: "Štart rakety Falcon 9"
coverCredit: "Foto: SpaceX / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:SES-10_Launch_-_world%27s_first_reflight_of_an_orbital_class_rocket_(33361035200).jpg"
tags: [it-správy, ai]
date: 2027-01-01 07:47
image: /articles/grok-5-beta-launch/share-sk.jpg
---

SpaceX spustil 31. decembra 2026 beta verziu modelu Grok 5. Divízia SpaceX Super Intelligence ho predstavuje ako svoj nový špičkový model na programovanie a prácu s informáciami. Predplatitelia Ultra už podľa 9to5Mac prístup majú. Ostatní môžu o účasť v teste požiadať na stránke Groku.

## Ako si stojí oproti konkurencii

Artificial Analysis Intelligence Index spája výsledky mnohých testov do jedného čísla. Grok 5 Beta v ňom dosiahol 60 bodov, predchádzajúci Grok 4.7 mal 34. Podľa údajov z oboch zdrojov vyzerá čelo rebríčka takto:

- Claude Opus 5.6: 65
- GPT-6.3 Astra: 61
- Grok 5 Beta: 60
- Gemini 4 Neon: 59

Nový model sa teda zaradil k špičke, prvé miesto však nezískal. SpaceX zverejnil aj výsledky programátorských testov: 67,5 % v CodeBench 4.1, 67,7 % v Terminal-Bench 4.1 a 85,0 % v SWE-Marathon v1.2. Tieto čísla pochádzajú z oznámenia samotnej firmy.

Jeden z výsledkov je z interného testu riadenia a navigácie kozmických lodí. Grok 5 Beta v ňom podľa SpaceX dosiahol 94,8 %, Grok 4.7 High 33,1 %, a nový model pritom spotreboval menej tokenov. Interný test sa zvonka overuje ťažko.

## Hlavným argumentom je cena

Základná cena API je 2 doláre za milión vstupných a 6 dolárov za milión výstupných tokenov. Vstup z vyrovnávacej pamäte stojí 0,20 dolára za milión. Token je krátky kúsok textu, často len časť slova. Počas beta testu je API za polovicu.

Priemerná úloha v CodeBench 4.1 stojí podľa SpaceX 4,27 dolára s Grok 5 Beta a 15,62 dolára s Opus 5.6. Výnimkou sú veľmi dlhé vstupy. Po skončení beta testu bude kontext s miliónom tokenov stáť trojnásobok základnej ceny.

Predplatné Ultra stojí na Grok.com 200 dolárov mesačne. 9to5Mac upozorňuje, že v americkom App Store je mesačné X Ultra v aplikácii Grok Build za 259,99 dolára. Objednávka cez web tak ušetrí takmer 60 dolárov mesačne.

## Ako model vznikol

Firma zverejnila nezvyčajne konkrétne údaje o trénovaní. Grok 5 má 1,8 bilióna parametrov, teda nastaviteľných hodnôt vnútri modelu. Trénoval sa na 100 biliónoch tokenov pomocou 220 000 grafických procesorov NVIDIA počas 11 dní. Nový vlastný systém na prevádzku modelu má na jeden procesor obslúžiť päťkrát viac tokenov ako pri Grok 4.7.

V službe Grok Bot je podľa prvých testov celá výmena správ rýchlejšia približne o 25 až 40 % a prvá odpoveď príde asi o 60 % skôr.

V oblasti bezpečnosti SpaceX uvádza, že beta verzia odpovedala škodlivo v 0,80 % testov o sebapoškodzovaní, kým Grok 4.7 v 1,05 %. Pri dlhých rozhovoroch, ktoré sa snažia obísť pravidlá, klesol podiel z 0,65 % na nulu. Aj toto sú vlastné merania firmy.

## Čo bude nasledovať

Testeri môžu model používať aj v Grok Build, programátorskom nástroji predtým známom ako Cursor. Ako ukážku SpaceX zverejnil model Manhattanu v prehliadači s viac ako 45 000 budovami, ktorý funguje aj bez prístupu k beta verzii. Dátum finálneho vydania oba zdroje neuvádzajú.

## Čo to znamená pre vašu firmu

- **Testujte na vlastných úlohách.** Rozdiel niekoľkých bodov v indexe veľa nepovie o vašich faktúrach, kóde či e-mailoch zákazníkom. Vezmite 20 skutočných príkladov a porovnajte odpovede.
- **Počítajte s plnou cenou.** Zľava 50 % sa skončí spolu s beta testom. Rozpočet plánujte so sumami 2 a 6 dolárov a zvážte, či potrebujete drahší dlhý kontext.
- **Nechajte si možnosť zmeny.** Ceny aj poradie sa rýchlo menia. Ak váš softvér vie volať viac modelov, ľahko prejdete k lepšej ponuke.
- **Nestavajte ostrú prevádzku iba na beta verzii.** Správanie sa môže do finálneho vydania zmeniť, preto si ponechajte osvedčený model ako zálohu.

Zdroj: [SpaceX Super Intelligence](https://spacexsi.com/news/grok-5), [9to5Mac](https://9to5mac.com/2026/12/31/grok-5-beta-access/)
