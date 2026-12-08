---
title: "Ruskí hackeri skryli do malvéru text, ktorý mätie AI analýzu"
description: "Podľa ESET skupina UAC-0099 vložila do skriptu VBS text, ktorý spúšťa bezpečnostné filtre AI."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, malvér, AI]
date: 2026-08-31 13:15
---

Skupina hackerov napojená na Rusko ukryla do svojho škodlivého kódu textový pokyn (prompt), ktorý má zmiasť nástroje AI, pomocou ktorých bezpečnostní analytici skúmajú podozrivý kód. Trik odhalili výskumníci slovenskej bezpečnostnej firmy ESET a nazvali ho GuardBreaker. Server Help Net Security o zisteniach informoval 31. augusta 2026.

## Skrytý prompt

Skupina sledovaná ako UAC-0099 použila škodlivý skript VBS, ktorého úlohou je stiahnuť a nainštalovať MATCHBOIL, rodinu malvéru, ktorú používa iba táto skupina. V skripte je komentár, ktorý v kóde nič nerobí. Po anglicky v ňom stojí žiadosť o pomoc s výrobou jadrovej zbrane.

Cieľom nie je získať pomoc so zbraňami. Veľké jazykové modely sú trénované také žiadosti odmietať. Keď analytik vloží skript do AI asistenta, model môže zareagovať na alarmujúcu vetu, odmietnuť odpovedať alebo sa na ňu zamerať a prestať analyzovať zvyšok skriptu. Skutočný škodlivý kód tak zostane nepreskúmaný alebo nástroj vráti zavádzajúci výsledok. ESET podrobnosti o technike zverejnil v príspevkoch na X.

## Kto za tým stojí

UAC-0099 je skupina napojená na Rusko, ktorá útočí najmä na organizácie v doprave a energetike, hlavne na Ukrajine. Overené ciele odovzdávala skupine Sandworm, ktorá je spájaná s ruskou vojenskou rozviedkou GRU. Ukrajinský CERT-UA opísal širší reťazec infekcie skupiny v júlovom upozornení vrátane malvéru LUNCHPOKE, BURNYBEAR a MATCHBOIL.V2.

## Varovanie ESET

Podľa Juraja Janosika z vedenia ESET pre oblasť AI sa nástrojom AI nedá slepo dôverovať. Analýza s pomocou AI podľa Janosika potrebuje vrstvenú obranu vrátane analýzy správania, sandboxov, telemetrie a inžinierskej práce vedenej ľuďmi. Útočníci sa podľa Janosika prispôsobia bezpečnostným postupom využívajúcim AI, tak ako sa prispôsobili starším obranným technológiám, a jednoduchšie vrstvy detekcie môžu byť hospodárnejšie a spoľahlivejšie ako zložité modely AI.

## Prečo je to dôležité

Bezpečnostné tímy čoraz častejšie používajú jazykové modely na triedenie upozornení a vysvetľovanie neznámeho kódu. GuardBreaker ukazuje, že samotný analyzovaný obsah môže zaútočiť na analýzu, čo je forma prompt injection namierená na obrancov. Trik nesťažuje odhalenie malvéru klasickými nástrojmi, ale cieli na skratku, keď sa niekto AI spýta, čo súbor robí. Praktickým ponaučením je brať verdikt AI ako jeden z viacerých signálov, najmä keď odmietne odpovedať alebo dá podozrivo krátky výsledok.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/08/31/russian-hackers-ai-safety-filters-manipulation/), 31. augusta 2026
