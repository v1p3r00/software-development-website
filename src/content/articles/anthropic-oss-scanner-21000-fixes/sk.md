---
title: "Správcovia open-source projektov opravili vyše 21-tisíc chýb, ktoré našiel AI skener od Anthropicu"
description: "Od októbra je vyriešená štvrtina z približne 85-tisíc hlásení, medián opravy je 6,6 dňa. Podľa autora nástroja curl väčšina nálezov nebola bezpečnostná."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, security, open-source]
date: 2026-12-26 07:39
image: /articles/anthropic-oss-scanner-21000-fixes/share-sk.jpg
---

Správcovia open-source softvéru opravili 21 337 chýb, ktoré od októbrového spustenia nahlásila služba OSS Scanner od Anthropicu. Firma zaoberajúca sa umelou inteligenciou zverejnila údaje tento týždeň. Do 15. decembra odoslala 85 077 hlásení, vyriešená je teda približne štvrtina.

## Ako skener funguje

OSS Scanner je bezplatný a projekty sa doň musia samy prihlásiť. Model AI pravidelne prechádza kód zapojených projektov a správcom posiela hlásenie, často aj s návrhom opravy. Podľa SecurityWeek tieto nálezy pred odoslaním nikto ručne nekontroluje.

SecurityWeek píše, že do polovice decembra sa zapojilo takmer 600 projektov. The Hacker News uvádza viac než 1 800 projektov, ktoré sa už zapojili alebo o to požiadali.

Nie každé hlásenie opisuje zraniteľnosť. V celkovom počte sú aj bežné programátorské chyby a odporúčania na posilnenie kódu.

## Čísla

- **Kritická alebo vysoká závažnosť:** 12 253 hlásení, z toho 4 378 opravených, teda 36 percent
- **Medián času do opravy:** celkovo 6,6 dňa, pri najzávažnejších nálezoch 4,7 dňa
- **Test na rovnakom kóde:** decembrová verzia našla 734 zraniteľností, pôvodná 369
- **Externá kontrola:** zo 100 nedávnych závažných nálezov odborníci uznali 99 za vhodné na koordinované zverejnenie, posledný bol tiež skutočnou chybou, no už verejne známou

Anthropic porovnal aj kvalitu opráv. Tvrdí, že 85 percent prijatých opráv od modelu Claude vyriešilo problém bez toho, aby spôsobili nový. Pri opravách od samotných správcov to bolo 62 percent. Ide o vlastnú analýzu firmy o vlastnom produkte a Anthropic uznáva, že náročné chyby môžu vývojári radšej opravovať sami.

Výsledky sa nedajú presne zopakovať. Dve spustenia tej istej verzie na rovnakom kóde sa podľa Anthropicu môžu líšiť približne o 11 percent.

## Kritika od autora curl

Daniel Stenberg, autor rozšíreného nástroja na prenos dát curl, opísal v novembri menej priaznivú skúsenosť. Správcovia curl uznali za bezpečnostný problém iba 5 zo 45 nahlásených možných zraniteľností. Väčšinou išlo o bežné chyby a takmer všetky aj samotný Anthropic označil za málo závažné.

Jedno z odporúčaní AI by podľa Stenberga dokonca vytvorilo práve tú zraniteľnosť, ktorej malo zabrániť.

## Niektoré chyby už útočníci skúšajú zneužiť

Skener našiel aj dve zraniteľnosti v redakčnom systéme Drupal, CVE-2026-132165 a CVE-2026-154269. Podľa SecurityWeek sa odvtedy obe stali terčom útokov. Nájdenie chyby je teda len polovica práce. Oprava sa musí dostať aj na weby, ktoré softvér používajú.

Anthropic plánuje, že projekty si budú môcť odfiltrovať menej závažné nálezy a pozastaviť skenovanie, kým nespracujú staršie hlásenia. Hlásenia majú prichádzať aj cez súkromné bezpečnostné oznámenia na GitHube a správcovia budú môcť dostávať upozornenia na chyby v komponentoch, ktoré ich projekt využíva.

## Čo to znamená pre vašu firmu

Váš web alebo aplikácia takmer určite obsahuje open-source komponenty. Ak sa chyby nachádzajú rýchlejšie, častejšie budú prichádzať aj aktualizácie a zverejnené opravy ukážu aj útočníkom, kde majú hľadať.

Spíšte si používané komponenty a určte, kto zodpovedá za ich aktualizáciu. Kritické aktualizácie nainštalujte v priebehu niekoľkých dní, po krátkom teste a zálohe. Ak váš web beží na Drupale, overte si hneď, či máte obe spomenuté zraniteľnosti opravené. Ak používate AI skener na vlastný kód, každý návrh opravy by mal pred nasadením skontrolovať vývojár.

Zdroje: [SecurityWeek](https://www.securityweek.com/open-source-projects-fix-21000-issues-reported-by-anthropics-ai-scanner/), [The Hacker News](https://thehackernews.com/2026/12/anthropic-says-open-source-maintainers.html)
