---
title: "WordPress 7.1.2 opravuje kritickú chybu path traversal bez overenia"
description: "CVE-2026-87902 sa týka všetkých vydaní od 4.7.0 po 7.1.1."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, zraniteľnosti, web]
date: 2026-09-23 12:15
---

WordPress 7.1.2 opravuje kritickú zraniteľnosť, ktorá neovereným útočníkom umožňuje načítať súbory PHP mimo aktívnej témy a pri niektorých nastaveniach servera a témy spustiť kód. Chyba CVE-2026-87902 sa týka všetkých vydaní od 4.7.0 po 7.1.1. Help Net Security o vydaní informoval 23. septembra 2026.

## Zraniteľnosť

Ide o chybu typu path traversal vo funkcii `get_page_template()`. Útočník môže dosiahnuť, aby WordPress načítal súbor podľa jeho výberu zvonku priečinkov tém, a PHP ho potom vykoná. Nie je potrebný účet ani akcia používateľa. Chyba má skóre CVSS 4.0 na úrovni 9,2 pri sieťovom prístupe, nízkej zložitosti, bez oprávnení a bez interakcie používateľa.

Či je možné spustiť kód, závisí od toho, aké súbory PHP sú na serveri. Útočníci môžu chybu spojiť s už existujúcimi súbormi, čím sa z vloženia súboru stane spôsob, ako spúšťať príkazy.

## Zneužívanie sa začalo

V aktualizácii z 24. septembra bezpečnostná firma Patchstack, ktorá sa zameriava na WordPress, uviedla, že výskumníci aj útočníci už stránky skúmajú. Podľa Patchstack útočníci už načítavajú súbor pearcmd.php a v obehu sú verejné nástroje na skenovanie tejto chyby. Súbor pearcmd.php je súčasťou správcu balíkov PEAR pre PHP a nachádza sa na mnohých serveroch, preto je bežným pomocníkom pri premene vloženia súboru na spustenie kódu. Podľa Patchstack je prevádzka zameraná na túto chybu už viac ako desaťnásobná oproti prvému večeru.

## Opravy aj pre staré verzie

Oprava je vo WordPress 7.1.2 a v 24 starších vetvách od 7.0.6 až po 4.7.37. Podľa WordPress bola oprava ako ústretový krok prenesená do všetkých vetiev, ktoré môžu dostávať bezpečnostné opravy, momentálne až po 4.7. Stránky so zapnutými automatickými aktualizáciami na pozadí sa aktualizujú samy. Ostatné by mali okamžite aktualizovať na obrazovke Aktualizácie v nástenke.

## Čo majú majitelia stránok urobiť

Majitelia stránok by mali overiť, že aktualizácia je nainštalovaná, najmä tam, kde sú automatické aktualizácie vypnuté alebo ich spravuje hosting. Poskytovatelia hostingu môžu tiež blokovať požiadavky, ktoré sa pokúšajú o path traversal alebo prístup k pearcmd.php. Keďže WordPress poháňa veľkú časť webov, neopravené stránky budú pravdepodobne ešte dlho cieľom automatizovaných útokov.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/09/23/cve-2026-87902-wordpress-7-1-2-security-release/), 23. septembra 2026
