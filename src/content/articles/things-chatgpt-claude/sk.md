---
title: "Aplikácia Things 3.26 spolupracuje s ChatGPT a Claude, úlohy však uvidí aj ich poskytovateľ"
description: "Things sa vo verejnej bete prepája s AI asistentmi. Na Macu získajú plný prístup k úlohám, v telefóne môžu len pridávať nové položky."
cover: "/images/library/lib-business-office/cover.webp"
coverAlt: "Otvorená kancelária s ľuďmi pri stoloch"
coverCredit: "Foto: VeronicaTherese / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:OpenPlanRedBalloon1.jpg"
tags: [it-správy, software, ai-tools]
date: 2026-12-25 07:23
image: /articles/things-chatgpt-claude/share-sk.jpg
---

Správca úloh Things, ktorý Apple vyhlásil za najlepšiu aplikáciu pre Mac v roku 2026, už spolupracuje s ChatGPT a Claude. Spoločnosť Cultured Code vydala 22. decembra verziu 3.26 s verejnou betou tohto prepojenia pre všetkých používateľov. Spojenia s AI sú predvolene vypnuté a musíte ich sami povoliť.

## Dve spojenia s rôznymi právami

Aplikácia využíva Model Context Protocol (MCP), bežný spôsob pripojenia AI asistentov k inému softvéru. Cultured Code pripravil dva servery a zapnúť môžete jeden alebo oba.

**Lokálny server** beží v Things na Macu. Asistent cezeň dokáže:

- čítať vaše zoznamy a triediť doručené úlohy
- vytvárať projekty s nadpismi, poznámkami, kontrolnými zoznamami, značkami a dátumami
- presúvať, preplánovať a dokončovať úlohy
- otvárať a usporadúvať okná Things

**Cloudový server** beží v službe Things Cloud a používa sa z mobilných aplikácií AI. Podporuje ChatGPT, Claude a Grok. Slúži len na zadávanie údajov, takže existujúce zoznamy asistent neprečíta. Môže však ďalej upravovať úlohy a projekty, ktoré vytvoril v tom istom rozhovore.

Portál 9to5Mac uvádza príklad plánovania cesty v ChatGPT na iPhone. Asistent vytvorí projekt s úlohou pre každú rezerváciu a neskôr nahradí prenájom auta lístkami na vlak. Ak má zistiť, či už máte pripomienku na obnovu pasu, potrebuje lokálne spojenie na Macu.

## Údaje opúšťajú počítač

Lokálny server síce beží na vašom počítači, údaje však na ňom nezostanú. Cultured Code upozorňuje, že zapnutím dávate aplikácii AI aj spoločnosti, ktorá ju prevádzkuje, plný prístup k údajom v Things. Všetko, čo si asistent počas rozhovoru načíta, sa uloží do histórie na serveroch poskytovateľa. Spoločnosť odporúča najprv si prečítať jeho zásady ochrany súkromia.

## Ako začať

Obe spojenia vyžadujú Things 3.26 a ručné nastavenie, ktoré opisujú stránky pomocníka Cultured Code. Pred použitím cloudového servera aktualizujte aplikáciu na všetkých zariadeniach. Staršie verzie sa podľa 9to5Mac potom už nedokážu synchronizovať.

V septembri pribudla do Things aj podpora Siri AI od Apple. TechCrunch vidí novú verziu ako súčasť širšieho trendu a pripomína, že MCP podporujú aj Todoist, Notion, Asana a ClickUp.

## Čo to znamená pre vašu firmu

Asistent, ktorý z poznámok zo stretnutia vytvorí projekt, ušetrí veľa písania. Rizikom je, čo všetko sa v zozname ešte nachádza. V správcovi úloh bývajú mená klientov, termíny aj interné plány a cez lokálne spojenie sa môžu dostať k poskytovateľovi AI.

Na firemné použitie je opatrnejšou voľbou cloudový server, pretože existujúce úlohy nečíta. Skôr než niekto zapne lokálny, určte, ktoré účty AI smú zamestnanci používať a či do nich môžu vkladať údaje klientov.

Zdroje: [TechCrunch](https://techcrunch.com/2026/12/24/popular-to-do-app-things-now-works-with-chatgpt-and-claude/), [9to5Mac](https://9to5mac.com/2026/12/22/things-3-26-chatgpt-claude-mcp/), [Cultured Code](https://culturedcode.com/things/blog/2026/12/hi-there-mcp/)
