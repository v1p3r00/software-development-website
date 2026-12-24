---
title: "Na kalkulačke Casio beží jazykový model so 155-tisíc parametrami"
description: "USTM-1 zaberá asi 98 KB a na kalkulačke Casio fx-9750GIII konverzuje po anglicky rýchlosťou 1,1 tokenu za sekundu. Model aj dáta sú otvorené."
cover: "/images/library/lib-hw-motherboard/cover.webp"
coverAlt: "Detail základnej dosky počítača"
coverCredit: "Foto: Lenharth Systems / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_Motherboard_Closeup.jpg"
tags: [it-správy, maker, ai]
date: 2026-12-24 07:02
image: /articles/llm-on-casio-calculator/share-sk.jpg
---

Hobby projekt dostal malý jazykový model na grafickú kalkulačku Casio fx-9750GIII. Model sa volá USTM-1, má 155-tisíc parametrov a na jednofarebnom displeji zvláda jednoduché rozhovory v angličtine. Wccftech o ňom informoval 22. decembra na základe príspevku v komunite r/LocalLLaMA na Reddite.

## Ako sa zmestí do kalkulačky

Projekt používateľského účtu u/Mingay_cat je určený pre zariadenia so 128 KB pamäte, prípadne aj so 64 KB. Váhy a tokenizátor, ktorý delí text na časti spracovateľné modelom, zaberajú spolu asi 98 KB.

Umožňuje to úsporný formát MXFP4, v ktorom sú uložené čísla modelu. Ide o druh kvantizácie, teda o uloženie hodnôt s menšou presnosťou, aby zabrali menej miesta.

Ani trénovanie si nevyžiadalo dátové centrum. Stačilo naň 300 miliónov tokenov textu a AMD Radeon 760M, grafická jednotka zabudovaná v procesore.

## Čo dokáže

USTM-1 vie udržať rozhovor počas viacerých výmen. Odpovedá v štýle „tsundere“, čo je typ postavy z japonského anime, navonok chladnej a vnútri milej.

Úzkym miestom je rýchlosť. Kalkulačka vytvorí približne 1,1 tokenu za sekundu, takže odpoveď s 20 tokenmi trvá asi 18 sekúnd.

Od modelu takej veľkosti nečakajte vedomosti ani spoľahlivé fakty. Článok ho predstavuje ako ukážku toho, čo sa zmestí do veľmi malej pamäte.

## Vyskúšať si ho môže každý

Váhy aj trénovacie dáta sú zverejnené na stránkach [Hugging Face](https://huggingface.co/Mingay/USTM-1) a [GitHub](https://github.com/Mingaycat/USTM-1). Majitelia kalkulačiek Casio fx-GIII si môžu stiahnuť hotový súbor vo formáte .g1a. Pre iné zariadenia treba pripraviť vlastnú verziu programu, ktorý model spúšťa.

Podľa článku by sa rovnaký prístup mohol hodiť aj pre mikrokontroléry ESP32 alebo inteligentné tlačiarne.

## Čo bude nasledovať

Trénovanie podľa príspevku ešte nie je úplne optimalizované a pripravuje sa druhá verzia. Má byť väčšia, no stále sa má zmestiť do 512 KB úložiska a 128 KB operačnej pamäte. Termín zatiaľ nie je známy.

## Čo to znamená pre vás

Ak máte kompatibilnú kalkulačku Casio, je to zábavný pokus. Najprv si zálohujte vlastné programy a údaje a počítajte s tým, že inštalujete softvér z hobby projektu. Na skúšku si upravenú kalkulačku neberte bez toho, aby ste si overili pravidlá.

Ak staviate vlastnú elektroniku, užitočnejšou časťou je zverejnený kód a dáta. Ukazujú, ako zmenšiť model pre lacný čip, ktorý funguje bez internetu. Pre skutočný výrobok býva užitočnejší malý model natrénovaný na jednu úzku úlohu, napríklad na rozpoznanie niekoľkých povelov, než konverzačný program.

Zdroj: [Wccftech](https://wccftech.com/155k-parameter-llm-runs-on-casio-calculator/)
