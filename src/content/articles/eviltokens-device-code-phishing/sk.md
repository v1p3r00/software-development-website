---
title: "Súprava EvilTokens poháňa phishing cez kódy zariadení proti Microsoft 365"
description: "Nástroj sa predáva ako služba na Telegrame."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, phishing]
date: 2026-03-31 20:45
---

Za prudkým nárastom phishingu cez kód zariadenia proti používateľom Microsoft 365 stojí nová phishingová súprava EvilTokens, uvádzajú výskumné tímy firiem Sekoia a Mnemonic. Help Net Security o zisteniach informoval 31. marca 2026. Súprava sa predáva ako služba cez Telegram a k samotnému phishingu pridáva nástroje na prevzatie a prehľadávanie napadnutých schránok.

## Ako funguje phishing cez kód zariadenia

Postup autorizácie zariadení od Microsoftu je určený pre zariadenia bez plnohodnotnej klávesnice. Microsoft ho opisuje ako spôsob prihlásenia na zariadenia s obmedzeným vstupom, napríklad smart TV, zariadenie IoT alebo tlačiareň. Zariadenie zobrazí krátky kód a používateľ ho z telefónu alebo počítača zadá na skutočnej prihlasovacej stránke Microsoftu.

Útočníci to zneužívajú. Sami spustia skutočnú žiadosť o autorizáciu zariadenia a obeť prehovoria, aby zadala kód. Keďže sa obeť prihlasuje na vlastnej stránke Microsoftu, vlastným heslom a viacfaktorovým overením, nič nevyzerá podozrivo. Útočník potom získa prístupové a obnovovacie tokeny, ktoré otvárajú účet.

## Čo EvilTokens ponúka

Súprava poskytuje návnadové stránky s lákadlami a pokynmi, ktoré hostí kupujúci alebo prevádzkovateľ EvilTokens. Automatizuje volania API Microsoftu, posiela e-maily od dôveryhodne vyzerajúcich odosielateľov a phishingové e-maily píše pomocou veľkých jazykových modelov. Šablóny napodobňujú oznámenia o karanténe e-mailov, pozvánky do kalendára, žiadosti o prístup do SharePointu, upozornenia na vypršanie hesla, žiadosti DocuSign a Adobe Acrobat Sign, zdieľania z OneDrive a oznámenia eFax.

Po úspešnom útoku pomáhajú funkcie „AI Analysis“ a „Keyword Scanner“ triediť ukradnutú schránku, zrejme so zameraním na správy o financiách. Podľa Sekoia môže útočník pomocou získaného obnovovacieho tokenu zaregistrovať ďalšie zariadenie v Entra ID a získať primárny obnovovací token (PRT). S ním sa podľa Sekoia môže útočník nenápadne overovať ako obeť. Sekoia uvádza, že EvilTokens je jedinou známou súpravou, ktorá spája phishing cez kód zariadenia s prevzatím účtu a nástrojmi na činnosť po prieniku. Podľa Mnemonic je služba postavená nielen na získanie prvotného prístupu, ale aj na rýchlejšie triedenie po prieniku.

## Na koho sa zameriava

Doteraz zdokumentované kampane zasiahli hlavne zamestnancov vo financiách, personalistike a v doprave a logistike.

## Ako sa brániť

Výskumné tímy odporúčajú:

- učiť zamestnancov nedôverovať nečakaným žiadostiam o prihlásenie alebo kód a vysvetliť im, čo je žiadosť o autorizáciu zariadenia
- pomocou podmieneného prístupu (Conditional Access) zablokovať prihlasovanie cez kód zariadenia alebo ho obmedziť na schválených používateľov, zariadenia či miesta
- sledovať nezvyčajné prihlásenia z infraštruktúry spojenej so známymi kampaňami
- zrušiť obnovovacie tokeny všade, kde je podozrenie na napadnutie

## Prečo na tom záleží

Phishing cez kód zariadenia obchádza bežnú radu skontrolovať webovú adresu, pretože prihlasovacia stránka je skutočná. Hotová súprava znižuje zručnosti potrebné na takéto útoky a zabudovaná analýza schránok urýchľuje podvody s firemnými e-mailmi po prieniku.
Písali o tom aj: [Sekoia](https://blog.sekoia.io/new-widespread-eviltokens-kit-device-code-phishing-as-a-service-part-1/)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/eviltokens-phishing-microsoft-365/), 31. marca 2026
