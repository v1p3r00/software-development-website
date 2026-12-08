---
title: "CodeRabbit porovnal kód písaný s AI a ľudský kód"
description: "Štúdia sleduje chyby v stovkách open source projektov."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-správy, vývojárske nástroje, AI]
date: 2025-12-23 08:15
---

Pull requesty napísané s pomocou umelej inteligencie obsahujú približne 1,7-krát viac chýb ako tie, ktoré napísali len ľudia, ukazuje štúdia firmy CodeRabbit, ktorá predáva kontrolu kódu pomocou AI. Help Net Security o výsledkoch informoval 23. decembra 2025.

## Vzorka

CodeRabbit automatizovanými nástrojmi analyzoval 470 pull requestov na GitHube zo stoviek open-source projektov. 320 z nich bolo označených ako spoluvytvorené s AI a 150 ako ľudská práca. Na porovnanie boli výsledky prepočítané na 100 pull requestov.

## Viac a vážnejších chýb

Pull requesty s AI mali v priemere 10,83 nálezu, ľudské 6,45. Na 90. percentile dosiahli zmeny s AI 26 chýb, čo je viac ako dvojnásobok ľudskej hodnoty. Na 100 pull requestov stúpli kritické chyby z 240 na 341, teda asi o 40 %, a závažné z 257 na 447, asi o 70 %.

## Logika a čitateľnosť

Najväčší rozdiel bol pri chybách logiky a správnosti, v kóde s AI ich bolo približne o 75 % viac. Chyby v algoritmoch a biznis logike sa vyskytovali viac ako dvakrát častejšie, nedostatky v ošetrení chýb takmer dvakrát. Problémy s čitateľnosťou boli viac ako trikrát a s formátovaním takmer trikrát častejšie.

## Bezpečnosť a výkon

Bezpečnostné chyby boli asi 1,5-krát častejšie, nesprávne zaobchádzanie s heslami, napríklad heslá priamo v kóde, takmer dvakrát. Nadbytočné I/O operácie, ako opakované čítanie súborov, sa objavovali takmer osemkrát častejšie. Ľudský kód mal zasa o niečo viac pravopisných chýb a problémov s testovateľnosťou.

Podľa vedenia AI v CodeRabbite (David Loker) nástroje na kódovanie s AI zvyšujú produkciu, no prinášajú aj predvídateľné a merateľné slabiny.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2025/12/23/coderabbit-ai-assisted-pull-requests-report/), 23. decembra 2025
