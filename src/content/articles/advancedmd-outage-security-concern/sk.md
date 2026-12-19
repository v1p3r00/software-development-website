---
title: "AdvancedMD pre „bezpečnostné obavy" vypol softvér, ktorý používa 65 000 zdravotníkov"
description: "Výpadok zasiahol elektronické zdravotné záznamy, e-recepty, telemedicínu, objednávanie a fakturáciu vo viac ako 14 000 amerických praxiach."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, zdravotníctvo]
date: 2026-12-19 07:41
image: /articles/advancedmd-outage-security-concern/share-sk.jpg
---

Americký dodávateľ cloudového softvéru pre lekárske praxe AdvancedMD 17. decembra 2026 odpojil svoje systémy, kým vyšetruje to, čo sám nazýva „bezpečnostnou obavou". Výpadok odrezal zákazníkov od elektronických zdravotných záznamov (EHR), e-receptov, telemedicíny, pacientskych portálov, objednávania a fakturácie a 18. decembra stále trval, informuje TechCrunch. Podľa firmy jej EHR softvér používa približne 65 000 zdravotníkov vo viac ako 14 000 amerických praxiach.

## Ako výpadok prebiehal

Prvé príznaky sa objavili v stredu 16. decembra. Stavová stránka AdvancedMD o 20:55 horského času zaznamenala incident, pri ktorom niektorí používatelia dostávali chybu 504 pri spúšťaní reportov v Report Center, auditných reportov a niektorých reportov na požiadanie.

Ráno 17. decembra pribudol nový incident s názvom „Users Unable to Access AdvancedMD Services". O 07:08 firma oznámila, že preventívne pozastavila prihlasovanie na ochranu účtov, a čas obnovy neuviedla. Niekoľko ďalších aktualizácií počas dňa to len opakovalo. O 17:03 sa na stavovej stránke objavila správa, že AdvancedMD je dočasne offline ako preventívne opatrenie, kým tím vyšetruje bezpečnostnú obavu. Firma vtedy očakávala, že výpadok potrvá minimálne do obeda 18. decembra.

V piatok ráno sa odhad opäť posunul. O 06:45 horského času AdvancedMD oznámil, že výpadok potrvá najmenej do konca pracovného dňa 18. decembra, a pevný čas obnovy stále neuviedol.

## Čo nevieme

AdvancedMD nespresnil, aký bezpečnostný incident vyšetruje, či došlo k prístupu k údajom pacientov ani či ide o ransomvér. Firma pred zverejnením článku na otázky TechCrunch neodpovedala. Podľa dostupného spravodajstva sa k útoku verejne neprihlásila žiadna skupina.

## Následné dopady

Výpadok sa šíri aj mimo systémov AdvancedMD. Platforma na integráciu zdravotníckych dát Redox preventívne vypla svoje prepojenia s AdvancedMD, takže niektoré integrácie môžu zostať mimo prevádzky aj po obnovení hlavnej služby. Lekári a sestry si na Reddite vymieňajú tipy: tlačia si rozpisy, poznámky píšu v Google Docs a prechádzajú na dočasné nástroje na fakturáciu a predpisovanie liekov.

Dlhé výpadky u dodávateľov zdravotníckeho softvéru nie sú nové. TechCrunch pripomína prípady Ascension, kde výpadok v roku 2024 trval asi šesť týždňov, Aprima, kde to v roku 2021 boli takmer tri týždne, a Allscripts, kde v roku 2018 trval asi osem dní. Útok na Change Healthcare v roku 2024 zas ukázal, ako výpadok jedného dodávateľa dokáže narušiť fakturáciu a výdaj liekov v celom americkom zdravotníctve.

## Čo bude ďalej

Ďalšie aktualizácie AdvancedMD ukážu, či ide o krátke preventívne vypnutie alebo o dlhšiu reakciu na incident. Ak boli zasiahnuté údaje pacientov, americké zdravotnícke predpisy vyžadujú upovedomiť pacientov aj úrady. Praxe musia rátať s prácou navyše aj po reštarte, pretože objednávky, recepty a nároky na úhradu, ktoré počas výpadku riešili na papieri, bude treba zadať do systému.

## Čo to znamená pre vašu firmu

V malej či strednej lekárskej praxi je cloudový EHR softvér celou ambulanciou. Keď vypadne, naraz sa zastaví objednávanie, predpisovanie aj príjmy. Praxe by mali mať pripravený plán pre prácu offline: aktuálny export rozpisu na najbližšie dni, papierové formuláre na poznámky a recepty a kontakty na pacientov a lekárne uložené mimo EHR. IT tímy v akomkoľvek odvetví si môžu vziať rovnaké ponaučenie. Jediný SaaS dodávateľ sa môže stať jediným bodom zlyhania, preto sa oplatí pýtať dodávateľov na ich reakciu na incidenty, overiť si, čo urobia integrácie, keď partner vypadne, a nacvičiť si prácu bez systému skôr, ako to bude nutné.

Zdroj: [TechCrunch](https://techcrunch.com/2026/12/18/advancedmd-takes-healthcare-software-used-by-65000-providers-offline-over-a-security-concern/), [Stavová stránka AdvancedMD](https://status.advancedmd.com/)
