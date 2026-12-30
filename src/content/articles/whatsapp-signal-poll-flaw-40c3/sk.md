---
title: "Ankety vo WhatsAppe a Signale môžu členom tej istej skupiny ukázať rôzne výsledky"
description: "Na konferencii 40C3 výskumníci ukázali, ako môže člen skupiny poslať každému iné správy a výsledky ankety. Samotné šifrovanie prelomené nebolo."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, security, apps]
date: 2026-12-30 07:36
image: /articles/whatsapp-signal-poll-flaw-40c3/share-sk.jpg
---

Jeden člen skupiny vo WhatsAppe alebo Signale dokáže dosiahnuť, že ostatní uvidia rôzne verzie tej istej správy či ankety. Predviedli to 27. decembra 2026 výskumníci Aljosha Judmayer a Gabriel Gegenhuber na hackerskej konferencii 40C3 v Hamburgu. Podľa webu Notebookcheck sa to týka aj iMessage a Threemy.

Koncové šifrovanie, vďaka ktorému čítajú konverzáciu len jej účastníci, prelomené nebolo. Cudzí ľudia správy naďalej nevidia. Problém je v tom, že samotné šifrovanie nezaručuje všetkým v skupine rovnaký obsah a aplikácie na to jasne neupozorňujú.

## Čo ukázala ukážka

Podľa nemeckého webu Heise, ktorý Notebookcheck cituje, sa do testovacej skupiny pripojilo asi 200 divákov a pri tej istej správe videli rôzny obsah. Podrobnosti sa v jednotlivých aplikáciách líšia:

- **WhatsApp:** autor ankety mohol časti členov ukázať opačnú otázku a ich hlasy sa aj tak započítali.
- **Signal a Threema:** autor mohol každému príjemcovi zmeniť poradie možností, takže hlas sa ostatným zobrazil pri inej odpovedi.
- **Threema:** autor mohol pri uzavretí ankety nastaviť aj ľubovoľný konečný výsledok.
- **iMessage:** v prehľade sa hlas mohol objaviť pri nesprávnom mene, podrobné zobrazenie však bolo správne.

## Kto to dokáže

Útočník musí byť v skupine alebo ovládnuť účet niektorého člena. Bežnými tlačidlami aplikácie sa to urobiť nedá, výskumníci použili upravené verzie. Správy o skutočných útokoch Notebookcheck nenašiel.

Výskum vznikol na Viedenskej univerzite a vo výskumnom centre SBA Research. Štúdia s názvom Send and Pretend bola predstavená na konferencii USENIX Security 2026.

## Čo hovoria tvorcovia aplikácií

Výskumníci informovali štyroch poskytovateľov začiatkom februára 2026 a štúdiu zverejnili v lete. Judmayer pre nemeckú televíziu ZDF uvádza, že všetci štyria zistenia potvrdili a menšie chyby v anketách opravili. Niektoré postupy tak už možno nefungujú, no nie je jasné ktoré.

Základný problém zostáva. Skupinové konverzácie v blízkom čase nechce prerobiť žiadny z poskytovateľov. Podľa Heise ho WhatsApp a Signal zaradili medzi chyby, ktoré opravovať nebudú.

## Čo to znamená pre vás

Šifrovaných aplikácií sa kvôli tomu vzdávať nemusíte. Hlasovanie o tom, kam pôjdete na večeru, je v poriadku. Väčšia opatrnosť sa hodí, keď skupina rozhoduje o peniazoch, o voľbách v spolku alebo o pracovných veciach.

- Výsledok si potvrďte telefonicky alebo osobne a členov sa opýtajte, ako hlasovali.
- Snímku obrazovky neberte ako dôkaz za celú skupinu. Ukazuje iba to, čo sa zobrazilo na jednom telefóne.
- Občas prejdite zoznam členov a odstráňte ľudí, ktorých nikto nepozná. Napadnutý môže byť aj účet známeho, preto pri zvláštnej správe radšej zavolajte.
- Na firemné rozhodnutia používajte nástroj s jedným spoločným záznamom, napríklad zdieľaný dokument alebo hlasovací systém, a výsledok zapíšte do zápisnice.

Zdroj: [Notebookcheck](https://www.notebookcheck.net/WhatsApp-and-Signal-polls-can-show-group-members-different-results.1490899.0.html), [USENIX Security 2026](https://www.usenix.org/conference/usenixsecurity26/presentation/gegenhuber)
