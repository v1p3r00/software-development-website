---
title: "Vyšla Lightpanda 1.0, prehliadač bez okna v jazyku Zig určený pre AI agentov a automatizáciu"
description: "Open source prehliadač končí dvojročnú betu. Tvorcovia namerali oveľa nižšiu spotrebu pamäte než Chrome, kompatibilita však nie je úplná."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, open-source, web-development]
date: 2026-12-30 07:34
image: /articles/lightpanda-1-0-headless-browser/share-sk.jpg
---

Open source prehliadač Lightpanda dosiahol po dvoch rokoch beta verzií vydanie 1.0. Informoval o tom 29. decembra 2026 portál InfoQ. Prehliadač vznikol od základov v programovacom jazyku Zig a má byť alternatívou k prehliadaču Chrome bez okna pre AI agentov, zber dát a automatizované úlohy.

Prehliadač bez okna (headless) otvára webové stránky bez toho, aby čokoľvek zobrazoval. Programy ho používajú na testovanie webových aplikácií, čítanie stránok alebo vypĺňanie formulárov.

## Prečo môže byť menší než Chrome

Lightpanda spustí JavaScript na stránke a drží jej štruktúru v pamäti, rozloženie však počíta len čiastočne. Nesnaží sa stránky vykresľovať ako Chrome, pretože ju používajú programy, nie ľudia.

Vyvíja ju rovnomenná firma. Jej zakladatelia predtým vytvorili BlueBoard, analytickú platformu pre internetové obchody, ktorá prechádzala milióny stránok pomocou Chromu bez okna. Z tejto skúsenosti vznikol nápad na vlastný prehliadač.

## Čísla pochádzajú od výrobcu

Tieto výsledky zverejnila Lightpanda alebo jej partner, nie nezávislé laboratórium:

- Prechod ukážkového webu s 933 stránkami pri 25 súbežných úlohách trval 4,81 sekundy a spotreboval najviac 123 MB pamäte. Chrome potreboval 46,70 sekundy a 2,0 GB.
- V teste so Seleniom bežalo 43 podporovaných testov z dokumentácie až 4,4-krát rýchlejšie než v Chrome a s približne sedemkrát menšou spotrebou pamäte.
- Partner DeveloperHub.io uvádza, že zaťaženie jeho služby na prípravu stránok kleslo po prechode na desatinu.

InfoQ upozorňuje, že rozdiely v rýchlosti a pamäti z tohto testu neplatia pre každú úlohu.

## Slabinou je kompatibilita

To isté porovnanie so Seleniom ukazuje aj hranice. Zo 66 vybraných testov zvládla Lightpanda 43 a Chrome 65.

Projekt uvádza aj 1 739 845 úspešných kontrol vo Web Platform Tests, spoločnej zbierke testov pre prehliadače. V novembri 2024 ich bolo 2 645. Približne 1,15 milióna z dnešného počtu pripadá na časť o kódovaní textu, väčšinou na generované tabuľky znakov. Celkové číslo preto málo hovorí o tom, koľko skutočných webov funguje.

## Ako sa k nej pripojiť

Existujúce skripty často netreba prepisovať. Puppeteer, Playwright a ChromeDP sa pripájajú cez Chrome DevTools Protocol, Selenium môže použiť WebDriver Classic alebo WebDriver BiDi. Podpora týchto protokolov zatiaľ nie je úplná.

Verzia 1.0 predvolene vynucuje CORS. Je to pravidlo prehliadačov, ktoré obmedzuje, z ktorých iných webov si stránka môže vyžiadať dáta. Skripty, ktoré takéto požiadavky posielali zvnútra stránky, preto môžu prestať fungovať. Tím odporúča nechať pravidlo zapnuté. Vypnúť sa dá ako dočasné riešenie.

## Čo to znamená pre vašu firmu

Ak prevádzkujete veľa automatizovaných prehliadačov, napríklad na sledovanie cien alebo testovanie webu, nižšia spotreba pamäte môže znamenať menej serverov. Pred rozhodnutím si to zmerajte na vlastných stránkach:

- Vyberte malú vzorku typických úloh a spustite ju v oboch prehliadačoch.
- Porovnajte aj výsledky, nielen rýchlosť. Rýchly beh s chýbajúcimi dátami nemá hodnotu.
- Chrome si nechajte na vizuálne kontroly, snímky obrazovky a ako zálohu.
- Prečítajte si licenciu. Lightpanda používa AGPL-3.0, ktorá stanovuje podmienky, ak kód upravíte a ponúkate ho ako sieťovú službu.

Zdroj: [InfoQ](https://www.infoq.com/news/2026/12/lightpanda-1-zig-browser/)
