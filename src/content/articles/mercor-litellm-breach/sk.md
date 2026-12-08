---
title: "Mercor zasiahol útok spojený s napadnutým projektom LiteLLM"
description: "Vydieračská skupina tvrdí, že z AI náborového startupu ukradla dáta."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Bezpečnostná kamera na stĺpe"
coverCredit: "Foto: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-správy, bezpečnosť, dodávateľský reťazec, AI]
date: 2026-04-01 05:45
---

Startup Mercor, ktorý sa zaoberá náborom pre AI a má hodnotu 10 miliárd dolárov, potvrdil bezpečnostný incident spojený s útokom na dodávateľský reťazec populárnej open-source AI brány LiteLLM. Firma 31. marca 2026 pre TechCrunch uviedla, že patrí medzi tisíce spoločností zasiahnutých útokom, ktorý sa spája s hackerskou skupinou TeamPCP.

## Kto je Mercor

Mercor vznikol v roku 2023 a najíma odborníkov, napríklad vedcov, lekárov a právnikov, mnohých z Indie, aby trénovali AI modely pre firmy vrátane OpenAI a Anthropic. Podľa vlastných údajov vypláca spolupracovníkom denne viac ako 2 milióny dolárov. Hodnotu 10 miliárd dolárov dosiahol v októbri 2025 po kole financovania série C vo výške 350 miliónov dolárov, ktoré viedla firma Felicis Ventures.

## Čo hovorí firma

Mercor prostredníctvom Heidi Hagberg uviedol, že rýchlo zakročil, aby incident obmedzil a odstránil. Firma podľa tohto vyjadrenia vedie dôkladné vyšetrovanie s podporou popredných externých forenzných expertov a so zákazníkmi a spolupracovníkmi bude podľa potreby komunikovať priamo.

Mercor neuviedol, či niekto získal prístup k údajom zákazníkov alebo spolupracovníkov, skopíroval ich alebo ich zneužil.

## Lapsus$ tvrdí, že ukradol dáta

Vydieračská skupina Lapsus$ na svojej stránke na zverejňovanie ukradnutých dát samostatne vyhlásila, že získala údaje Mercoru. Vzorka, ktorú preskúmal TechCrunch, odkazovala na dáta zo Slacku a údaje, ktoré vyzerali ako záznamy z ticketového systému, a obsahovala dve videá, ktoré vraj zachytávajú rozhovory AI systémov Mercoru so spolupracovníkmi na platforme. Mercor neuviedol, či incident súvisí s tvrdeniami Lapsus$, a nie je jasné, ako sa skupina dostala k dátam z útoku TeamPCP.

## Ako bol LiteLLM kompromitovaný

LiteLLM je open-source projekt startupu podporovaného inkubátorom Y Combinator. Stojí medzi aplikáciami a poskytovateľmi AI a podľa bezpečnostnej firmy Snyk sa sťahuje miliónkrát denne. Podľa Help Net Security nahrala skupina TeamPCP 24. marca do repozitára Python Package Index dve infikované verzie, 1.82.7 a 1.82.8. Obsahovali nástroj na krádež prihlasovacích údajov a inštalátor ďalšieho malvéru a v priebehu niekoľkých hodín boli odstránené.

Keďže brána spravuje kľúče API a premenné prostredia, škodlivé verzie mohli zbierať tajné údaje bez toho, aby museli prelomiť samotných poskytovateľov AI. Útok sledoval rovnaký postup, aký TeamPCP o niekoľko dní skôr použila proti skeneru Trivy od Aqua a nástrojom Checkmarx. Bezpečnostné firmy odporučili všetkým, ktorí škodlivé verzie nainštalovali, aby ich odstránili a vymenili všetky vystavené prihlasovacie údaje vrátane kľúčov SSH, cloudových tokenov a tajomstiev CI/CD.

## Prečo na tom záleží

Prípad Mercoru ukazuje, ako hlboko môže jediný infikovaný open-source balík preniknúť aj do dobre financovaných firiem. Podľa TechCrunch LiteLLM po incidente vymenil poskytovateľa služieb pre súlad s predpismi, namiesto Delve teraz využíva Vantu.
Písali o tom aj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/25/teampcp-supply-chain-attacks/)

Zdroj: [TechCrunch](https://techcrunch.com/2026/03/31/mercor-says-it-was-hit-by-cyberattack-tied-to-compromise-of-open-source-litellm-project/), 1. apríla 2026
