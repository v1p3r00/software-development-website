---
title: "Logitech po niekoľkodňovom výpadku obnovil cloud Harmony, univerzálne ovládače dovtedy nefungovali"
description: "Logitech 9. decembra vypol cloudové služby Harmony pre bezpečnostnú údržbu. Služba bola obnovená neskoro večer 11. decembra."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router s externými anténami"
coverCredit: "Foto: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-správy, gadgety, logitech, smart home]
date: 2026-12-13 07:37
image: /articles/logitech-harmony-cloud-outage/share-sk.jpg
---

Univerzálne diaľkové ovládače Logitech Harmony boli pre mnohých majiteľov tento týždeň viac ako dva dni nepoužiteľné, pretože firma vypla cloudové služby Harmony. Výpadok sa začal v stredu 9. decembra a stavová stránka Logitechu v piatok 11. decembra o 19:19 tichomorského času oznámila, že všetky služby sú obnovené a incident je uzavretý.

Logitech pre BleepingComputer uvádza, že cloudové služby Harmony vypol, aby mohol vykonať „bezpečnostnú údržbu“. Čo údržbu vyvolalo, firma neprezradila.

## Ovládače prestali reagovať

Logitech problém prvýkrát priznal 9. decembra o 11:00 (PST) s tým, že ho vyšetruje. O niekoľko hodín neskôr hovoril o „naliehavej údržbe systému“ a uviedol, že dočasne nefunguje nastavovanie ovládačov, mobilná aplikácia Harmony ani integrácia s Amazon Alexa a Google Assistant.

Majitelia na Reddite opisujú, že ovládače prestali reagovať a aplikácia Harmony sa nedokázala spojiť so servermi Logitechu. Niektoré príkazy prichádzali s oneskorením až desať minút. Stránka MyHarmony.com zobrazovala chybu Amazon CloudFront „504 Gateway Timeout“.

Stavová stránka uvádzala dlhý zoznam dotknutých súčastí: správu účtov, správu tokenov, správu obsahu, službu Harmony, verejné API, stránku podpory a Pro Portal.

Po aktualizácii zo 14:25 dňa 9. decembra sa stavová stránka takmer dva dni nezmenila. Logitech potom pre BleepingComputer uviedol, že je v posledných krokoch obnovy a službu sprístupní do 24 hodín, pričom novinky zverejní na status.logitech.com. Dňa 11. decembra o 12:07 stavová stránka oznámila, že príčina bola nájdená a oprava sa nasadzuje, a večer bol incident uzavretý.

## Otvorené otázky o príčine

Logitech nepovedal, či išlo o preventívny krok alebo o reakciu na prienik. BleepingComputer upozorňuje, že časť cloudových služieb Harmony bežala na Microsoft IIS a .NET. Kritickú zraniteľnosť IIS a ASP.NET známu ako NemesIIS Microsoft opravil deň pred začiatkom výpadku a odvtedy ju útočníci vo veľkom zneužívajú. Logitech neodpovedal na otázku, či výpadok súvisí s touto chybou alebo s bezpečnostným incidentom. Niektorí zákazníci špekulujú o kybernetickom útoku, nič také však nebolo potvrdené.

## Riešenia od majiteľov

Kým cloud nefungoval, majitelia si vymieňali obchádzky s rôznym úspechom. Jedna z nich spočívala v dočasnom vypnutí všetkých Wi-Fi sietí, ku ktorým sa môže Harmony Hub pripojiť, odpojení hubu na 30 sekúnd, jeho opätovnom zapojení a vyskúšaní ovládačov ešte pred zapnutím Wi-Fi. Niektorí používatelia zablokovali hubu prístup k serverom Logitechu a reštartovali ho, čím obnovili lokálne ovládanie. Ovládače ako Harmony Elite majú nastavenie na vypnutie prístupu ku cloudu, to však vyradí integráciu s Alexou.

BleepingComputer spomína aj komunitné projekty, ktoré umožňujú ovládať hardvér Harmony bez cloudu Logitechu, napríklad Harmony-NG a Melodious na GitHube.

## Čo to znamená pre vás

Ak váš ovládač Harmony stále nefunguje správne, po obnovení služby reštartujte hub. Vo všeobecnosti výpadok ukázal, ako veľmi môže zariadenie v obývačke závisieť od serverov výrobcu, a to aj pri základných funkciách, ako je prepínanie kanálov.

- Overte si, či váš ovládač dokáže fungovať lokálne bez cloudu, a zistite, o čo tým prídete.
- Pôvodné ovládače televízora a ďalších zariadení majte poruke.
- Pri kúpe zariadení pre inteligentnú domácnosť uprednostnite tie, ktorých základné funkcie fungujú aj bez internetu.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/technology/logitech-harmony-cloud-outage-leaves-tv-remotes-unusable-for-days/), [Logitech Status](https://status.logitech.com/incidents/fl531xycv6v2)
