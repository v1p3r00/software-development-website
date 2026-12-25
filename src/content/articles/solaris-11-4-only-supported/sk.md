---
title: "Oracle bude od januára aktualizovať už iba Solaris 11.4"
description: "V januári 2027 sa končí rozšírená podpora verzií Solaris 10 a 11.3. Nové opravy už nedostanú, verzia 11.4 má podporu do roku 2037."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "Zbierka 8-bitových domácich počítačov z 80. rokov"
coverCredit: "Foto: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-správy, software, unix]
date: 2026-12-25 07:32
image: /articles/solaris-11-4-only-supported/share-sk.jpg
---

Od januára 2027 bude Solaris 11.4 jedinou verziou unixového systému Oracle, ktorá ešte dostáva aktualizácie. Podľa článku The Register z 24. decembra sa vtedy končí rozšírená podpora verzií Solaris 10 a Solaris 11.3. Firmy, ktoré ich používajú, budú mať prístup k existujúcim opravám, nové však nedostanú.

## Čo sa v januári zmení

Rozšírená podpora zahŕňa nepretržitú pomoc a aktualizácie softvéru. Pôvodne sa mala skončiť v roku 2025, predĺženie do januára 2027 oznámil Oracle v októbri 2023. Rovnaký termín platí pre rozšírenú podporu Solaris Cluster 3.3.x a pre základnú podporu Solaris 10 Containers.

Staršie verzie potom prejdú do udržiavacej podpory. Zákazníci si môžu stiahnuť to, čo už vyšlo, Oracle však pre ne nový softvér nepripravuje. V príspevku z roku 2023 firma uviedla, že po termíne môže ponúknuť program Market Driven Support. Či sa tak stane a za akú cenu, zdroje neuvádzajú.

## Verzia 11.4 má pred sebou ešte desaťročie

Solaris 11.4 má oveľa dlhší výhľad. Oracle v roku 2024 predĺžil jeho podporu do roku 2037, takže prechodom získate približne desať rokov.

Tempo aktualizácií sa však spomalilo. Pravidelné balíky Support Repository Update vychádzali každý mesiac, teraz prichádzajú dva za štvrťrok. Stý balík pre 11.4 očakáva The Register v druhej polovici roka 2027.

## Od firmy Sun k jedinej verzii

Oracle získal Solaris kúpou spoločnosti Sun Microsystems, ohlásenou v roku 2009 za 7,4 miliardy dolárov. V roku 2017 výrazne zredukoval tím Solarisu a rozhodol, že 11.4 bude posledným veľkým vydaním. Odvtedy prichádzajú zmeny vo forme priebežných aktualizácií.

## Staršie aplikácie sa často dajú preniesť

Oracle sa odvoláva na svoju záruku binárnej kompatibility. Aplikácie, ktoré používajú zdokumentované rozhrania Solarisu, majú fungovať aj na novších verziách a serveroch. Ako príklad firma uvádza program pre Solaris 8, ktorý beží na Solarise 11.4 na serveri SPARC T8. Solaris 11 vie navyše v oddelenej zóne spustiť prostredie Solaris 10. To pomôže, keď sa aplikácia nedá presunúť priamo.

Alessandro Galimberti, analytik spoločnosti Gartner, v The Register varuje pred automatickým prechodom do cloudu a pred závislosťou od jediného dodávateľa softvéru. Zľavy na migráciu môžu podľa Galimbertiho zakrývať opakované náklady.

## Čo to znamená pre vašu firmu

Ak vo vašej firme ešte beží server so systémom Solaris 10 alebo 11.3, napríklad pod starou databázou či výrobným systémom, nové bezpečnostné diery v ňom po januári už nikto neopraví. Začnite tromi krokmi:

1. Spíšte všetky stroje so Solarisom, ich verzie a aplikácie, ktoré na nich bežia.
2. Otestujte tieto aplikácie na Solarise 11.4 alebo v zóne Solaris 10 v rámci neho.
3. Do ukončenia prechodu oddeľte staré servery od internetu aj od kancelárskej siete a overte, že zálohy sa dajú obnoviť.

Ak chcete Solaris úplne opustiť, porovnajte celkové prevádzkové náklady na niekoľko rokov, nielen cenu migrácie.

Zdroje: [The Register](https://www.theregister.com/os-platforms/2026/12/24/solaris-gets-closer-to-a-final-sunset-as-oracle-ends-support-for-all-but-one-version/5316873), [Oracle](https://blogs.oracle.com/solaris/post/new-end-date-of-extended-support-for-oracle-solaris-10-and-113)
