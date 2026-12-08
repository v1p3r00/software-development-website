---
title: "FIDO Alliance pripravuje overenie telefónneho čísla odolné voči phishingu"
description: "PNPV má nahradiť jednorazové SMS kódy jednotnou metódou."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, mobil]
date: 2026-12-05 20:45
---

FIDO Alliance, priemyselné združenie stojace za passkeys, začala pracovať na štandarde, ktorý overí, že niekto naozaj vlastní telefónne číslo, bez posielania SMS kódu. Iniciatíva sa volá Phone Number Possession Verification (PNPV). Help Net Security o oznámení informoval 7. decembra 2026.

## Prečo sú SMS kódy problém

Jednorazové kódy posielané v SMS sú stále najbežnejším druhým faktorom. Podľa oznámenia ich používa 83 percent dospelých v USA, ktorí si zapnú viacfaktorové overenie. Tieto kódy však možno vylákať phishingom, zachytiť a získať sociálnym inžinierstvom, čo vedie k prevzatiu účtov.

Andrew Shikiar, výkonný riaditeľ a CEO FIDO Alliance, povedal, že jednorazové kódy v SMS sú dnes jedným z najzneužívanejších slabých miest online bezpečnosti. Dodal, že každý je len taký silný ako jeho najslabší článok a pre priveľa služieb je ním stále SMS kód.

## Ako by PNPV fungovalo

Namiesto kódu, ktorý používateľ prepíše, sa PNPV opiera o kryptografické potvrdenia od mobilných operátorov v kombinácii s dôkazmi s nulovou znalosťou. Telefón nimi dokáže, že má dané číslo, bez toho, aby samotné číslo nutne prezradil.

Každý web alebo aplikácia, ktorá overenie žiada, by dostala jedinečný, len pre ňu platný pseudonymný identifikátor. To má zabrániť sledovaniu naprieč stránkami a zároveň operátori nezistia, do ktorých aplikácií sa používateľ prihlasuje. Plánované využitie zahŕňa otvorenie účtu, druhý faktor a obnovu účtu, teda presne situácie, kde sa dnes používajú SMS kódy.

## Kto sa zapája

Práca vychádza z konceptov členov FIDO, ktorí vyvíjajú mobilné operačné systémy, a z prvých návrhov API na overenie vlastníctva čísla. Pôvod myšlienky sa pripisuje Googlu, ktorý ako prvý ponúkol kryptografické overenie telefónneho čísla v Androide. FIDO Alliance chce spolupracovať s W3C, Linux Foundation a organizáciami operátorov, žiadneho konkrétneho operátora však nemenovala. Protokoly píše podskupina technickej pracovnej skupiny FIDO2.

## Čo príde ďalej

Oznámenie neuvádza harmonogram. Cieľom je metóda, ktorá bude fungovať rovnako na iOS, Androide aj na webe. Ak ju operátori a platformy prijmú, PNPV môže pre overovanie čísel urobiť to, čo passkeys robia pre heslá, úspech však závisí od toho, koľko operátorov sa pridá.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/12/07/fido-alliance-pnpv-solution/), 7. decembra 2026
