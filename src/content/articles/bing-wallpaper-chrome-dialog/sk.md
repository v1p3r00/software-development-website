---
title: "Aplikácia Bing Wallpaper od Microsoftu nútila Chrome do režimu prístupnosti a prekrývala jeho dialóg na zmenu vyhľadávača"
description: "Podľa hlásenia v Chromiu Bing Wallpaper 1.1.476.0 držal Chrome v režime prístupnosti a prekrýval výzvu na návrat ku Google. Microsoft to vypol na serveri."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, microsoft, chrome, prehliadače]
date: 2026-12-19 07:23
image: /articles/bing-wallpaper-chrome-dialog/share-sk.jpg
---

Aplikácia Bing Wallpaper od Microsoftu pre Windows zasahovala do prehliadača Google Chrome dvoma spôsobmi: prepínala ho do plného režimu prístupnosti, ktorý ho spomaľoval, a nad dialógové okno Chromu, ktoré sa používateľa pýta, či sa chce vrátiť k vyhľadávaču Google, kreslila vlastnú vrstvu. Správanie opisuje hlásenie chyby v systéme Chromium zo 16. decembra 2026, ktoré pochádza od Googlu. Podľa správy The Register z 18. decembra sa správanie na druhý deň zastavilo, zrejme vďaka zmene na serveroch Microsoftu.

## Čo hlásenie odhalilo

Hlásenie sa týka aplikácie Microsoft Bing Wallpaper vo verzii 1.1.476.0 na Windows 11 24H2 a novších. Bing Wallpaper je malá aplikácia Microsoftu, ktorá nastavuje dennú fotografiu z Bingu ako pozadie pracovnej plochy.

Podľa opisu v The Register aplikácia dopytuje Chrome cez rozhranie Windows UI Automation (UIA), ktoré používajú čítačky obrazovky a ďalšie asistenčné nástroje na čítanie obsahu obrazovky. Záznamy udalostí ukázali, že aplikácia krátko po spustení a bez akéhokoľvek zásahu používateľa prešla približne 540 prvkov rozhrania a webového obsahu Chromu.

Keď Chrome takúto aktivitu zistí, zapne plnú podporu prístupnosti webu, aby asistenčný softvér mohol stránky čítať. Pre samostatnú chybu v Chrome však tento režim po skončení aktivity znova nevypne. Výsledkom bolo, že Chrome zostal v plnom režime prístupnosti po celý zvyšok relácie. Hlásenie uvádza pokles výkonu o 20 až 25 percent a približne o 15 percent vyššiu spotrebu pamäte.

## Prekrytie dialógu vyhľadávača

Druhý problém sa týkal výzvy Chromu k vyhľadávaču. Keď Chrome zistí, že sa zmenil jeho predvolený vyhľadávač, môže zobraziť dialóg "Vrátiť sa k Vyhľadávaniu Google?". Podľa hlásenia v okamihu, keď sa dialóg objavil, Bing Wallpaper vykreslil nad všetkými oknami kartu a stmavujúcu vrstvu s výzvou, aby používateľ klikol na "Keep it" (Ponechať), teda na tlačidlo, ktoré ponechá Bing ako predvolený.

Nie je to prvý prípad, keď Microsoft vyskakovacími oknami tlačí používateľov Chromu k Bingu. The Register informoval o podobných výzvach vo Windows už v roku 2024.

## Tichá oprava

Dňa 17. decembra o 13:21 tichomorského času pribudol k hláseniu ďalší komentár zo strany Googlu: pri opätovnom teste aplikácia už nezapínala prístupnosť cez UIA v nečinnosti ani pri zobrazení dialógu a prekrytie sa už neobjavilo. Podľa komentára sa binárne súbory aplikácie nezmenili, čo naznačuje, že Microsoft správanie vypol príznakom na serveri. Chyba bola označená ako opravená.

The Register uvádza, že požiadal Microsoft o vyjadrenie a odpoveď nedostal, a že správanie zrejme zmizlo počas písania článku. Google sa mimo systému na sledovanie chýb verejne nevyjadril.

## Čo bude ďalej

Keďže zmena prebehla na serveri, Microsoft by mohol správanie teoreticky znova zapnúť aj bez vydania novej verzie. Samostatná chyba v Chrome, ktorá ponecháva režim prístupnosti aktívny aj po skončení aktivity UIA, sa sleduje zvlášť a jej oprava by obmedzila dopad na výkon pri každej aplikácii, ktorá Chrome takto skúma.

## Čo to znamená pre vašu firmu

Pre správcov IT je prípad pripomienkou, že aj drobné spotrebiteľské utility môžu na spravovaných počítačoch ovplyvniť výkon prehliadača aj rozhodnutia používateľov. Spomalenie o 20 až 25 percent je v celej flotile firemných počítačov citeľné. Organizácie, ktoré Bing Wallpaper nepotrebujú, ho môžu zablokovať alebo odstrániť nástrojmi na správu zariadení. Firmy, ktoré pravidlami nastavujú jednotný vyhľadávač, by mali skontrolovať aj to, či aplikácie tretích strán nenabádajú zamestnancov na jeho zmenu.

Zdroj: [The Register](https://www.theregister.com/personal-tech/2026/12/18/bing-wallpaper-caught-interfering-with-chrome-default-search-dialog/5317556), [Chromium issue tracker](https://issues.chromium.org/issues/597869459)
