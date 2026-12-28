---
title: "Cloudflare: približne 60 % požiadaviek na webové stránky už posielajú boty"
description: "Ročný prehľad Cloudflare Radar 2026 ukazuje rast automatických požiadaviek o 94 % a postkvantové šifrovanie pri 73 % ľudských spojení."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, web, internet]
date: 2026-12-28 07:27
image: /articles/cloudflare-radar-2026/share-sk.jpg
---

V sieti Cloudflare pochádzalo v roku 2026 približne 60 percent požiadaviek na webové stránky od botov, teda viac než od ľudí. Údaj je z výročného prehľadu Radar, ktorý 26. decembra zhrnul portál InfoQ. Podľa rovnakého prehľadu už takmer 73 percent ľudských spojení HTTPS používa postkvantové šifrovanie. Na začiatku roka to bolo asi 60 percent.

## Automatická prevádzka rastie rýchlejšie

Cloudflare sledoval aj skupinu webov so stabilnou návštevnosťou, aby výsledok neskreslil rast počtu jeho zákazníkov. Od januára do novembra na nich pribudlo 94 percent automatických požiadaviek. Požiadaviek od ľudí bolo viac o 27 percent.

Overené boty, teda tie, ktoré sa otvorene identifikujú, sa delia takto:

- Roboty vyhľadávačov sa približne strojnásobili a v novembri tvorili asi 19 percent. Googlebot v tejto skupine započítaný nie je.
- Roboty zbierajúce dáta na trénovanie AI modelov mali v novembri asi 18 percent, po augustovom vrchole 25,5 percenta.
- Podiel Googlu klesol z januárových 37 percent na 26 percent v novembri, zatiaľ čo boty OpenAI a Apple rástli.
- Najmenšou skupinou boli AI agenti, ktorí otvárajú stránky v reálnom čase na žiadosť používateľa. V novembri mali 1 percento.

V poslednej skupine sa zmenilo poradie. Claude od Anthropicu v septembri predbehol ChatGPT od OpenAI a vo štvrtom štvrťroku tvoril priemerne polovicu požiadaviek AI agentov.

## Šifrovanie odolné voči kvantovým počítačom

Postkvantová výmena kľúčov chráni pred tým, že niekto spojenie dnes zaznamená a neskôr ho rozlúšti kvantovým počítačom. Prehliadač a server Cloudflare sa na nej dohodnú automaticky, návštevník nemusí nič zapínať.

Zlepšila sa aj bezpečnosť smerovania. Približne 70 percent trás IPv4 už má ROA, teda podpísaný záznam o tom, ktorá sieť smie ohlasovať daný rozsah adries. Pred rokom to bolo menej než 60 percent. Používanie novšej ochrany ASPA vzrástlo asi 50-násobne, no z veľmi nízkeho základu.

## Výpadky väčšinou nespôsobila technika

Cloudflare napočítal v roku 2026 spolu 137 významných výpadkov internetu. V 102 prípadoch bol príčinou výpadok elektriny, vojna alebo vypnutie siete vládou. To sú asi tri štvrtiny a výrazne viac, než koľko spôsobili poruchy samotných sietí.

Starlink patril v 114 krajinách a územiach medzi päť najväčších poskytovateľov a v 14 bol najväčší.

Prehľad ukazuje aj vplyv udalostí. Počas úplného zatmenia Slnka klesla prevádzka na Islande až o 47 percent a v Španielsku o 36 percent. V susednom Maďarsku vzrástla po parlamentných voľbách 12. apríla o 68 percent.

## Ako čísla čítať

Údaje opisujú sieť Cloudflare, ktorá je veľká, ale nie je to celý internet. Podiel 60 percent platí len pre požiadavky na HTML stránky, nie pre obrázky, skripty a volania API. Jednotlivé ukazovatele navyše používajú rôzne obdobia, preto novembrové podiely robotov a štvrťročný priemer AI agentov nemožno priamo porovnávať.

## Čo to znamená pre vašu firmu

Ak návštevnosť webu posudzujete podľa surových záznamov servera, viac než polovica požiadaviek môže pochádzať od strojov. Skôr než si priplatíte za väčší hosting, overte si, či vaša analytika boty odfiltruje.

Rozhodnite sa aj, ktoré AI roboty na web pustíte. Trénovacie roboty privedú málo návštevníkov, no za robotom vyhľadávača alebo AI agentom môže byť budúci zákazník. V súbore `robots.txt` alebo vo firewalle im môžete nastaviť samostatné pravidlá, prvé však dodržiavajú len slušné boty.

Napokon sa opýtajte poskytovateľa hostingu, či váš web podporuje postkvantovú výmenu kľúčov. Ak beží za Cloudflare, medzi aktuálnymi prehliadačmi a Cloudflare už môže fungovať.

Zdroje: [Cloudflare](https://blog.cloudflare.com/radar-2026-year-in-review/), [InfoQ](https://www.infoq.com/news/2026/12/cloudflare-radar-2026/)
