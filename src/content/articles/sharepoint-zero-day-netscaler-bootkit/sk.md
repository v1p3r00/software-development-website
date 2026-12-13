---
title: "Hackeri napojení na Čínu zneužívali chybu v SharePointe dva mesiace pred záplatou a na NetScaler nasadili bootkit"
description: "Google a Mandiant uvádzajú, že skupina Plume Castle zneužila CVE-2026-56164 ešte pred júlovou opravou a na NetScaleri ukryla bootkit odolný voči aktualizáciám."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, microsoft, špionáž]
date: 2026-12-13 07:40
image: /articles/sharepoint-zero-day-netscaler-bootkit/share-sk.jpg
---

Špionážna skupina, ktorá má podľa výskumníkov pravdepodobne väzby na Čínu, zneužívala zraniteľnosť v Microsoft SharePoint Server približne dva mesiace predtým, ako ju Microsoft opravil. Na zariadenia Citrix NetScaler navyše nasadila bootkit, ktorý prežije aj aktualizáciu firmvéru. Zistenia pochádzajú od tímov Google Threat Intelligence Group (GTIG) a Mandiant, vo štvrtok o nich informoval web The Hacker News.

Google skupinu sleduje pod názvom Plume Castle, predtým ako UNC6851. Jej aktivita sa prekrýva s klastrom, ktorý Microsoft označuje ako Storm-2562. Cieľom boli telekomunikačné a letecké firmy a ďalšie organizácie v Severnej Amerike a Európe.

## Chyba v SharePointe

Zraniteľnosť má označenie CVE-2026-56164 a týka sa Microsoft SharePoint Server. Microsoft ju opravil v rámci júlového Patch Tuesday 2026, útočníci ju však podľa výskumníkov zneužívali ako zero-day už zhruba dva mesiace predtým.

Microsoft hodnotí chybu len skóre 5,3 v systéme CVSS. Technická analýza bezpečnostnej firmy Penligent uvádza, že prvotné hodnotenie NIST bolo 9,8 a že chyba postihuje lokálne inštalácie SharePoint Server Subscription Edition, 2019 a 2016. Podľa tej istej analýzy americká agentúra CISA zaradila chybu 14. júla 2026 do katalógu aktívne zneužívaných zraniteľností.

Časová os ukazuje, akí vytrvalí útočníci boli. V máji 2026 Microsoft zaviedol v SharePointe prísnejší zoznam povolených typov C#. Skupina sa potom vrátila a pomocou CVE-2026-56164 znovu načítala do pamäte svoj rámec COLDSTART.

## Bootkit pre NetScaler

Druhá časť kampane mierila na zariadenia Citrix NetScaler. Google nedokázal určiť, cez ktorú zraniteľnosť sa na ne útočníci dostali. Po prieniku nasadili FLASHHILL, bootkit napísaný v jazyku C, ktorý prežije aktualizáciu firmvéru. Pomocný nástroj SMOKEHILL, upravená verzia utility tar z FreeBSD s trójskym kódom, FLASHHILL počas aktualizácie zálohuje a potom obnoví. Citrix aktualizoval svoj skener indikátorov kompromitácie, aby FLASHHILL odhalil.

Výskumníci opisujú aj ďalšie nástroje:

- WINDHILL, modul zadných vrátok pre Apache HTTP Server
- PEATWIRE a FLOATWIRE, ktoré kradnú kľúče ASP.NET
- PHASEWIRE, webový shell v jazyku C#
- COLDSTART, rámec v .NET na činnosť po prieniku s deviatimi hlavnými modulmi a 30 doplnkami

V sieťach obetí skupina používala ukradnuté servisné účty, pohybovala sa laterálne cez WinRM a SMB, čítala pamäť procesu LSASS a upravovala logy IIS, aby zakryla stopy. Správa uvádza, že bežné záplatovanie alebo reštart samy osebe útočníka neodstránia, ak už získal prístup.

Charles Carmakal, technologický riaditeľ Mandiant Consulting, pre The Hacker News hovorí, že Plume Castle preukázala výraznú prevádzkovú trpezlivosť. Keď mala podozrenie na odhalenie, na týždne sa stiahla a potom sa vrátila. John Hultquist, hlavný analytik GTIG, vo vyhlásení uvádza: „Vrcholoví predátori nezmiznú.“

## Čo to znamená pre vašu firmu

Prípad ukazuje, že stredné skóre CVSS neznamená nízke riziko a že zariadenia na okraji siete, ako NetScaler, môžu skrývať útočníka aj po aktualizácii firmvéru. Výskumníci odporúčajú:

- Ak ste tak ešte neurobili, nainštalujte júlové aktualizácie SharePointu od Microsoftu z roku 2026.
- Vypnite anonymný prístup k externým aplikáciám SharePointu a obmedzte nebezpečnú deserializáciu.
- Skontrolujte adresáre IIS a SharePointu, či v nich nie sú neznáme súbory, a monitorujte koncové body SharePointu.
- Zapnite rozšírené logovanie IIS, aby sa manipulácia s logmi dala ľahšie odhaliť.
- Spustite aktualizovaný skener od Citrixu a preverte konfiguráciu NetScalera, či neobsahuje neschválené pravidlá založené na hlavičkách.

Ak nájdete známky kompromitácie, záplatu ani reštart nepovažujte za dostatočné riešenie. Naplánujte dôkladné vyšetrenie, podľa potreby systémy znovu nainštalujte a vymeňte heslá a kľúče.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/sharepoint-0-day-exploited-2-months-pre.html), [Penligent](https://www.penligent.ai/hackinglabs/cve-2026-56164/)
