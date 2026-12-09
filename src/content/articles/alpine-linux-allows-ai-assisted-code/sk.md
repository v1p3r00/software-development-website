---
title: "Alpine Linux 3.25 prináša pravidlá, ktoré povoľujú kód písaný s pomocou AI"
description: "Alpine Linux výslovne prijíma príspevky vytvorené s pomocou AI, no zakazuje uvádzať AI nástroje v commitoch. Odvodená distribúcia Nura ide opačne."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, open-source, ai]
date: 2026-12-09 07:26
---

Alpine Linux, malá distribúcia, na ktorej stojí veľká časť kontajnerových obrazov na svete, prijala písané pravidlá, ktoré výslovne povoľujú príspevky vytvorené s pomocou AI. Pravidlá vyšli spolu s Alpine Linux 3.25, ktorý práve vyšiel s jadrom Linux 7.3 a PostgreSQL 19 ako predvolenou verziou databázy.

Doteraz Alpine nemal k kódu písanému s pomocou veľkých jazykových modelov jasné stanovisko. Správcovia a prispievatelia o otázke diskutovali v e-mailových konferenciách a v kanáloch projektu na IRC a Matrixe.

## Čo pravidlá hovoria

Nové pravidlá prijímajú príspevky vytvorené s AI nástrojmi, no s jednou podstatnou podmienkou. Prispievatelia nesmú tieto nástroje uvádzať v commit správach. Text pravidiel znie: „Do not credit AI tools in commit messages through Co-authored-by, Assisted-by, or similar attribution.“ Teda žiadne uvádzanie AI nástrojov cez Co-authored-by, Assisted-by ani podobné označenia.

To ide proti trendu z iných projektov, ktoré naopak práve v týchto riadkoch žiadajú priznať použitie AI. Prístup Alpine kladie zodpovednosť na človeka, ktorý zmenu posiela, pretože pri nej figuruje iba jeho meno. The Register, ktorý o pravidlách informoval ako prvý, ich označil za potenciálne sporné.

Pravidlá neuvádzajú, akým postupom boli prijaté, a zverejnený text neobsahuje ani dátum prijatia.

## Nie všetci súhlasia

Rozhodnutie už rozdelilo rodinu okolo Alpine. Nura, linuxová distribúcia pre smartfóny známa predtým ako postmarketOS, stavia na Alpine, no zvolila opačný smer. Nura zakazuje príspevky generované AI a zakazuje aj odporúčať generatívne AI nástroje ako riešenie problémov v komunite. Na rozdiel od Alpine používa Nura aj systemd.

Pre niektorých vývojárov je to osobná vec. Podľa príspevku Ariadne Conill na Mastodone z mája, vývojárky pracujúcej na Alpine aj Nure, by mohlo prísť k forku distribúcie, ak Alpine nezablokuje kód generovaný jazykovými modelmi. Zatiaľ nie je verejne známe, či k tomu dôjde.

Otázka je živá v celom open source svete. Projekty za posledné dva roky zaujali veľmi rozdielne postoje, od úplného zákazu až po prijatie s pravidlami na označovanie, a Alpine je teraz na povoľnom konci bez povinnosti označovať.

## Čo ešte prináša Alpine 3.25

Samotné vydanie je bežnou aktualizáciou. Prechádza na jadro 7.3, zabalené pod názvom s označením „LTS“, hoci 7.3 zatiaľ nie je oficiálne jadro s dlhodobou podporou. Najnovšie oficiálne LTS jadro je 6.18. Predvolenou verziou sa stáva PostgreSQL 19 a aktualizované sú aj balíky desktopových prostredí.

## Čo to znamená pre vás

Ak staviate kontajnery na Alpine, vo vašich obrazoch sa kvôli pravidlám nič nemení. Balíky prechádzajú rovnakou kontrolou správcov. Zmena je v tom, že časť kódu v budúcich balíkoch Alpine mohla vzniknúť s pomocou AI a z histórie commitov sa to nedozviete. Tímy, ktoré sledujú pôvod svojho softvérového dodávateľského reťazca, by mali počítať s tým, že túto informáciu z commit správ Alpine nezískajú.

Zdroj: [The Register](https://www.theregister.com/os-platforms/2026/12/08/alpine-linux-gives-the-all-clear-for-ai-assisted-code/5315100), [Phoronix](https://phoronix.com/news/Alpine-Linux-3.25), [Linuxiac](https://linuxiac.com/alpine-linux-3-25-lands-with-kernel-7-3-lts-and-updated-desktops/)
