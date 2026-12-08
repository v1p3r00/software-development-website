---
title: "Chybu v JetBrains TeamCity zneužili deň po zverejnení"
description: "CVE-2026-136858 umožňuje útočníkovi vydávať sa za build agenta a zachytiť jeho buildy."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, DevOps]
date: 2026-12-04 16:45
---

Útočníci začali zneužívať kritickú chybu obídenia autentifikácie v JetBrains TeamCity približne deň po tom, ako ju firma zverejnila. Chyba CVE-2026-136858 so skóre CVSS 9,1 umožňuje neprihlásenému útočníkovi vydávať sa za build agenta a prevziať jeho buildy. O útokoch informoval 4. decembra 2026 SecurityWeek v článku s podpisom Ionut Arghire.

## Čo chyba umožňuje

TeamCity je server pre priebežnú integráciu: rozdáva úlohy build agentom, ktoré kompilujú kód, spúšťajú testy a vytvárajú výstupné súbory. Podľa JetBrains sa chyba dá zneužiť cez HTTP alebo HTTPS bez prihlásenia. Keď sa útočník vydáva za existujúceho agenta, môže zachytiť jeho buildy, čítať tajomstvá, ktoré dostávajú, a meniť výsledky buildov aj výstupné súbory.

Posledný bod je najdôležitejší pre dodávateľský reťazec. Upravený výstupný súbor môže viesť k spusteniu kódu v neskorších buildoch, ktoré ho používajú, a prípadne aj v softvéri dodanom zákazníkom.

## Dotknuté verzie a opravy

Podľa JetBrains sú dotknuté všetky verzie TeamCity On-Premises. TeamCity Cloud sa aktualizoval automaticky. Opravené vydania sú 2026.1.7, 2026.2.3 a 2026.3. Pre servery, ktoré nemožno hneď aktualizovať, ponúka JetBrains bezpečnostný zásuvný modul pre TeamCity 2021.2 a novšie, ktorý nevyžaduje reštart servera.

JetBrains chybu zverejnil 2. decembra a vtedy o útokoch nevedel. Zverejnil indikátory kompromitácie a odporučil povoliť požiadavky na `/app/agents` a jeho podcesty len z dôveryhodných IP adries.

## Zneužitá do jedného dňa

Bezpečnostná firma watchTowr zaznamenala zneužitie zhruba deň po zverejnení. Jake Knott, šéf analýzy hrozieb vo watchTowr, pre SecurityWeek hovorí, že chybu spätne analyzovali, zopakovali a naostro zneužili proti sieti návnad watchTowr Attacker Eye.

Útočníci skúšali uhádnuť identifikačné čísla build agentov, ktoré na zneužitie potrebujú. Podľa SecurityWeek je to ľahké, ak agenti používajú bežné číslovanie.

Chyby TeamCity už boli v minulosti zneužité pri vážnych útokoch. Hlavnou radou pre správcov je preto rýchla aktualizácia alebo aspoň obmedzenie IP adries. Treba tiež skontrolovať zverejnené indikátory a nedávne výstupné súbory a tajomstvá použité v buildoch považovať za možno vyzradené.

Písali o tom aj [The Hacker News](https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html).

Zdroj: [SecurityWeek](https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/), 4. decembra 2026
