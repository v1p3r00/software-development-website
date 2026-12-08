---
title: "Pipedream vypol službu po krádeži API kľúčov"
description: "Útočník zneužil chybu v pozvánkach do pracovného priestoru a ukradol statické API kľúče. Perplexity vypol svoje konektory na Pipedream."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [ai-news, cybersecurity]
date: 2026-12-08 16:00
---

Pipedream, platforma, ktorá cez API prepája aplikácie a agentov AI s tisíckami externých služieb, vypla celú službu po tom, čo útočník ukradol niektorým zákazníkom statické kľúče API. Incident zasiahol aj Perplexity, ktorá vypla svoje konektory bežiace na Pipedreame.

## Ako útok prebiehal

Podľa vlastnej časovej osi Pipedreamu sa útočník 2. decembra najprv dostal do jeho vývojového prostredia a skopíroval časť kódu. Pipedream to v ten istý deň odhalil a podnikol kroky na zamedzenie škôd.

Útočník 3. decembra využil inú chybu v systéme pozvánok do pracovných priestorov a pripojil sa k obmedzenému počtu zákazníckych pracovných priestorov. Odtiaľ získal niektoré statické kľúče API a v mene niektorých koncových používateľov volal systémy tretích strán. Pipedream prístup zrušil, vymenil prihlasovacie údaje a privolal externých forenzných expertov.

Dňa 4. decembra Pipedream zaznamenal ďalšie pokusy o opätovný prístup a službu vypol. Stavová stránka hlásila veľké výpadky verejných API, backendových služieb, pracovných tokov a integrácií. Ďalšiu aktualizáciu zverejnil 5. decembra.

## Koho sa to týka

Pipedream počet zákazníkov neuviedol. Povedal len, že zasiahnutý bol obmedzený počet pracovných priestorov a že podľa záznamov vie určiť, ktorých zákazníkov sa to týka. Požiadal ich, aby upozornili svojich dotknutých koncových používateľov, a uviedol, že žiada dodávateľov o zrušenie dotknutých kľúčov API.

Rozdiel medzi typmi kľúčov je tu dôležitý. Statické kľúče API sú dlhodobé tajomstvá, ktoré fungujú, kým ich niekto nezruší. Tokeny OAuth sa naopak vydávajú cez prihlasovací proces, dajú sa obmedziť a vypršia.

## Perplexity vypína konektory

Perplexity preventívne vypla konektory postavené na Pipedreame vo svojom produkte Computer. Uviedla, že zaznamenala škodlivú aktivitu so statickými kľúčmi API uloženými na Pipedreame, no zatiaľ nič nenaznačuje, že by boli zasiahnuté tokeny OAuth používateľov. Používateľské dáta a prihlasovacie údaje uložené priamo v Perplexity ohrozené neboli a jej webové a aplikačné služby zostali dostupné. Konektory boli pri poslednej aktualizácii stále vypnuté.

Perplexity odporučila všetkým, ktorí cez tieto konektory pripojili statické kľúče API, aby ich okamžite vymenili. Rovnaká rada platí pre každého používateľa Pipedreamu, ktorý na platforme ukladal kľúče.

Incident ukazuje rastúce riziko v nástrojoch AI. Agenti, ktorí pracujú s mnohými službami naraz, závisia od integračných platforiem s veľkým množstvom prihlasovacích údajov, a tie sú preto lákavým cieľom.

Pozrite si [stránku incidentu Perplexity](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE). Písali o tom aj [AI Is Going Just Great](https://www.aiisgoingjustgreat.com/e/2026-12-06-pipedream-shuts-down-its-entire-integration-platform-after-breach-exposes-end-users-api-keys-includi).

Zdroj: [AI.info](https://ai.info/news/pipedream-offline-api-key-breach), 7. decembra 2026
