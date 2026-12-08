---
title: "Prototyp z NYU mení bežný jazyk na pravidlá firewallu"
description: "Výskumníci chcú znížiť chyby v konfigurácii."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, výskum, AI]
date: 2026-01-06 09:15
---

Výskumný tím z New York University postavil prototyp, ktorý požiadavky na firewall napísané bežným jazykom premieňa na funkčné pravidlá firewallu a jazykový model pritom drží na krátkej uzde. Help Net Security o štúdii informoval 6. januára 2026. Práca je dostupná na arXiv pod číslom 2512.10789.

## Jazykový model len číta zámer

V prototype má veľký jazykový model jedinú úlohu: z požiadavky správcu vytiahne zámer, napríklad zdroje, ciele, protokoly, akcie, zóny a časové obmedzenia. Vráti ho ako štruktúrované údaje podľa prísnej schémy, nie ako voľný text. Help Net Security opísal úlohu modelu ako ohraničenú a predvídateľnú.

Z výstupu vznikne medzireprezentácia: záznam pravidla nezávislý od výrobcu s klasickou päticou údajov doplnenou o smer, logovanie a plánovanie. Správcovia ho môžu priamo prečítať a skontrolovať.

## Deterministické kontroly pred nasadením

Všetko po jazykovom modeli je bežný deterministický kód:

1. Všeobecný linter kontroluje štruktúru záznamu, napríklad chýbajúce polia, neplatné rozsahy portov alebo duplicitné ID.
2. Linter pre konkrétneho výrobcu kontroluje obmedzenia Palo Alto PAN-OS, použitie zón a definície služieb.
3. Bezpečnostná brána zamietne každé pravidlo, ktorému chýbajú základné prvky ako zdroje, ciele, zóny a protokoly.
4. Kompilátor vytvorí konfiguráciu PAN-OS pre príkazový riadok. Ďalšie platformy firewallov sa dajú podporiť samostatnými modulmi.
5. Simulátor postavený na open source nástroji Batfish overí syntax a odkazy na objekty voči syntetickému modelu zariadenia.

## Výsledky a obmedzenia

Na testovacej sade systém dosiahol úspešnosť približne 85 percent. Väčšina chýb vznikla z nejednoznačných formulácií alebo okrajových prípadov syntaxe platformy. Testy používali syntetické sieťové prostredia.

Výskumný tím uvádza viacero obmedzení. Skutočné požiadavky často vynechávajú zóny alebo presné názvy objektov, výsledky závisia od dobre udržiavaného katalógu sieťových objektov a služieb a platformy sa líšia, takže pravidlo podľa aplikácií na jednom firewalle môže byť na inom pravidlom podľa portov. Ďalšie kroky zahŕňajú podporu viacerých výrobcov, analýzu dosiahnuteľnosti a štúdie so správcami sietí z praxe.
Písali o tom aj: https://arxiv.org/abs/2512.10789

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/01/06/research-natural-language-firewall-configuration/), 6. januára 2026
