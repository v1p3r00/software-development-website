---
title: "Vedci našli v článku OpenAI skrytý prielom v teórii zložitosti"
description: "Článok o násobení matíc napísaný AI obsahuje možno prvé superlineárne dolné ohraničenie pre booleovské obvody."
cover: "/images/library/lib-science-lab/cover.webp"
coverAlt: "Moderné biochemické laboratórium"
coverCredit: "Foto: Masur / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Biochemistry_laboratory_MPI-CBG-panorama.JPG"
tags: [ai-news, science]
date: 2026-12-12 00:00
---

Matematický článok, ktorý napísal jeden z AI modelov OpenAI, môže obsahovať dôležitý výsledok v informatike, na ktorý samotná OpenAI neupozornila. Dvaja výskumníci, Or Zamir z Telavivskej univerzity a Ryan Williams z MIT, ho našli pri čítaní článku, informoval 4. decembra New Scientist.

## Článok

OpenAI minulý týždeň zverejnila predbežnú štúdiu s názvom „The matrix multiplication exponent is nine fourths“. Napísal ju jeden z nevydaných modelov firmy a tvrdí, že teoreticky rozhoduje, ako rýchlo sa dajú násobiť matice, čo je jedna z ústredných otázok informatiky. Časti tohto tvrdenia overili pomocou Lean, nástroja na počítačovú kontrolu dôkazov.

## Skrytý výsledok

Dôkaz na ceste k hlavnému tvrdeniu využíva lemu o probléme rozlišovania prvkov: treba rozhodnúť, či je každá položka v zozname iná. Článok dokazuje, že booleovské obvody, základný model výpočtu, potrebujú na vyriešenie tohto problému viac než lineárny počet hradiel. Hranica rastie ako n krát mocnina log n.

Môže to znieť ako drobnosť, no ide o veľkú vec. Doteraz boli všetky známe dolné hranice tohto typu pre podobné problémy lineárne. Williams povedal, že problém bol od začiatku 70. rokov pre výskum v podstate čiernou dierou. Podľa Zamira by lema bola prvou superlineárnou dolnou hranicou pre booleovské obvody pri netriviálnom probléme.

## Zatiaľ neoverené

OpenAI lemu pri zverejnení nezvýraznila a v Lean overená nebola. Výskumníci zatiaľ nevedia presne, ako ju model odvodil, preto si výsledok vyžaduje dôkladnú kontrolu, kým ho bude možné prijať. OpenAI na žiadosti o vyjadrenie nereagovala.

Zamir kritizoval, ako je článok napísaný. Označil ho za zle napísaný, dlhý a nejasný a povedal, že nie je známe, či si ho pred zverejnením niekto vôbec prečítal, čo je podľa neho bizarné. O modeli povedal, že nie je vedcom, ktorému záleží na vede, ale robotom, ktorý odpovedá na dobre položené otázky.

## Prečo na tom záleží

Ak lema platí, bol by to prelom v teórii zložitosti obvodov, ktorá desaťročia takmer nepokročila. Vyvoláva aj nový problém: AI systémy dnes dokážu vytvárať dlhé a husté dôkazy rýchlejšie, než ich ľudia stihnú prečítať, a dôležité výsledky môžu zostať nepovšimnuté. Správa prišla deň po tom, čo OpenAI zverejnila ďalší údajný výsledok, vyvrátenie hladkej štvorrozmernej Poincarého domnienky.

Písal o tom aj [AI Weekly](https://aiweekly.co/alerts/zamir-and-williams-find-openai-proof-hides-1970s-circuit-bound).

Zdroj: [New Scientist](https://www.newscientist.com/article/2602472-openai-solved-a-huge-problem-in-computer-science-and-didnt-even-notice/), 4. decembra 2026
