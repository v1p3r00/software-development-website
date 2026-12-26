---
title: "LZ4 1.12 výrazne zrýchľuje, projekt však varuje pred záplavou príspevkov od AI"
description: "Nová verzia kompresného nástroja obsahuje vyše 300 zmien za šesť týždňov. Také tempo, čiastočne vyvolané umelou inteligenciou, sa podľa projektu nedá udržať."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, open-source, ai]
date: 2026-12-26 07:32
image: /articles/lz4-1-12-ai-generated-code/share-sk.jpg
---

Kompresný softvér LZ4 má od večera 24. decembra amerického času verziu 1.12.0. Vyšla necelé dva mesiace po verzii 1.11 a obsahuje viac než 300 zmien, ktoré vznikli približne za šesť týždňov od verzie 1.11.1. V mnohých úlohách je výrazne rýchlejšia. Poznámky k vydaniu však obsahujú aj varovanie: požiadavky a príspevky vytvorené pomocou AI oberajú projekt o veľa času.

LZ4 je kompresný formát, knižnica a nástroj pre príkazový riadok s otvoreným zdrojovým kódom. Rýchlosť má prednosť pred čo najmenšou veľkosťou súboru.

## Čo projekt hovorí o AI

Podľa poznámok k vydaniu čelí LZ4 rovnako ako zvyšok odvetvia záplave požiadaviek a príspevkov rôznej kvality, ktoré vygenerovala AI. Ich kontrola zabrala veľa času.

Prácu na verzii 1.12 projekt označuje za jednorazovú reakciu. V krátkom čase priniesla množstvo vylepšení, takéto úsilie však podľa poznámok nie je dlhodobo udržateľné.

Zdroje neuvádzajú, koľko z 300 zmien vzniklo s pomocou AI, preto by nebolo presné hovoriť o kóde, ktorý napísala umelá inteligencia. Projekt upozorňuje na množstvo a nevyrovnanú kvalitu toho, čo prichádza, a na ľudí, ktorí to musia skontrolovať.

## Namerané zrýchlenie

Nástroj pre príkazový riadok sa testoval na počítači s procesorom AMD Zen 4, so šiestimi vláknami a s testovacím súborom silesia.tar. Čísla pochádzajú od samotného projektu a porovnávajú verzie 1.11.1 a 1.12.0:

- prvý bajt výstupu na úrovni 1: z 21,0 na 4,1 milisekundy
- prvý bajt výstupu na úrovni 9: z 242 na 33 milisekúnd
- spotreba pamäte pri prenose cez rúru (pipe): zo 62 na 9 MB
- 50 súborov po 4 MB na úrovni 1: zo 451 na 119 milisekúnd
- 200 súborov po 1 MB na úrovni 1: zo 453 na 232 milisekúnd

Komprimované súbory sú aj o niečo menšie, na úrovni 1 o 0,07 percenta a na úrovni 9 o 0,14 percenta. Rozbaľovanie alebo kontrola dát zložených z viacerých alebo malých rámcov, teda jednotiek, do ktorých LZ4 dáta ukladá, môže byť až päťkrát rýchlejšia.

## Čo si overiť pred aktualizáciou

Nástroj teraz predvolene zapisuje prepojené bloky s veľkosťou 256 KB a zmenil sa aj predvolený počet vlákien. Opatrnejšie zaobchádza so symbolickými odkazmi a s prepisovaním existujúcich súborov.

Jedna zmena sa priamo týka vývojárov. Programy, ktoré rozbaľujú dáta na mieste, teda v tej istej oblasti pamäte, treba znovu skompilovať, pretože projekt zväčšil potrebnú bezpečnostnú rezervu. Prísnejšia je aj kontrola vstupov v rámcovom formáte. Na zostavenie cez CMake je potrebná aspoň verzia 3.10.

Pribudli funkcie na postupné dekódovanie a na vynechanie kontrolných súčtov. Windows na ARM64 je zaradený do automatických testov a dostáva vlastné balíky.

## Čo to znamená pre vašu firmu

Kompresné knižnice často pracujú hlboko v databázach, zálohovacích nástrojoch a inom softvéri, takže LZ4 možno používate bez toho, aby ste ho sami inštalovali. Ak ho využíva váš vlastný kód, prečítajte si poznámky k vydaniu, pri rozbaľovaní na mieste program znovu skompilujte a merajte na vlastných dátach. Zverejnené čísla sú z jedného počítača.

Pozornosť si zaslúži aj varovanie. Vaše systémy môžu závisieť od malých projektov, v ktorých každú zmenu kontroluje len niekoľko ľudí. Ak im váš tím posiela opravy pripravené s pomocou AI, najprv ich otestujte, nech sú malé a zrozumiteľne opísané. Ak na niektorom projekte veľmi závisíte, zvážte podporu peniazmi alebo pracovným časom.

Zdroje: [Poznámky k vydaniu LZ4 1.12.0](https://github.com/lz4/lz4/releases/tag/v1.12.0), [Phoronix](https://www.phoronix.com/news/LZ4-1.12-Released)
