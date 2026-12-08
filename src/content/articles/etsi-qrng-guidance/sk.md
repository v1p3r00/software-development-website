---
title: "ETSI vydal odporúčania pre kvantové generátory náhodných čísel"
description: "Správa TR 104 171 rozoberá slabiny zariadení a systémov, ktoré môžu znížiť bezpečnosť výstupu."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, veda]
date: 2026-09-28 07:15
---

Európsky normalizačný orgán ETSI zverejnil usmernenie na stavbu a hodnotenie kvantových generátorov náhodných čísel (QRNG). Upozorňuje, že ich výstup môže prejsť štatistickými testami a napriek tomu dať útočníkom vodítka k budúcim číslam. Technická správa ETSI TR 104 171 skúma slabiny samotných zariadení aj systémov okolo nich. Help Net Security o nej informoval 28. septembra 2026.

## Prečo sú náhodné čísla dôležité

Šifrovacie kľúče, tokeny relácií a mnohé bezpečnostné protokoly závisia od čísel, ktoré útočník nedokáže predpovedať. QRNG čerpajú náhodnosť z kvantových javov, nie z deterministických algoritmov, takže ich výstup je teoreticky nepredvídateľný. Podľa ETSI však bezpečnosť QRNG v praxi závisí od oveľa viac než od samotného kvantového zdroja.

Mark Pecen z vedenia technického výboru ETSI pre kvantové technológie to zhŕňa takto: bezpečná náhodnosť stojí na integrite celej implementácie.

## Prejsť testami nestačí

Správa sleduje náhodné čísla od zdroja až po aplikáciu. Venuje sa tomu, ako výrobcovia overujú zdroj, spracúvajú surový výstup a kontrolujú chyby počas prevádzky. Zaoberá sa aj fyzickou manipuláciou, únikmi informácií a prepojením s inými systémami. Kľúčovým bodom je, že čísla môžu prejsť bežnými štatistickými testami a aj tak prezrádzať informácie. Hodnotenie QRNG preto vyžaduje pochopenie zariadenia, súčastí okolo neho a podmienok, v ktorých beží.

ETSI upozorňuje aj na novšie riziko. Umelá inteligencia môže útočníkom pomôcť nájsť vzory v šume zo senzorov, napájania alebo spracovania signálu, prípadne spojiť spotrebu energie a elektromagnetické vyžarovanie s výstupom.

## Odporúčania

Správa odporúča tieniť citlivý hardvér, spoľahlivo spracúvať surový výstup, kontrolovať neočakávané vzory a sledovať chyby či rušenie. Pre regulované alebo vysoko bezpečné použitie opisuje prístup, ktorý nazýva entropia s nulovou dôverou: zdroj sa overuje a sleduje počas celej prevádzky s hardvérovou aj softvérovou ochranou, bezpečnými spojeniami a samostatnými ochranami na zdieľaných systémoch. Zariadenia by mali zaznamenávať čas generovania, bežiaci softvér a spätnú dohľadateľnosť výstupu.

ETSI vyzýva aj na jednotný spôsob porovnávania QRNG podľa bezpečnostných vlastností, rýchlosti, spotreby, veľkosti a jednoduchosti integrácie. Podľa The Quantum Insider správa uvádza silnejšie modely bezpečnostnej certifikácie ako budúcu prioritu normalizácie.

## Prečo je to dôležité

QRNG sa čoraz častejšie predávajú ako súčasť kvantovo bezpečných produktov, často so silnými marketingovými tvrdeniami. Správa ETSI dáva kupujúcim a hodnotiteľom praktické otázky nad rámec slova kvantový a výrobcom referenciu, čo má bezpečná implementácia obsahovať.

Písali o tom aj: [The Quantum Insider](https://thequantuminsider.com/2026/09/24/etsi-guidance-secure-quantum-random-number-generators/)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/09/28/quantum-random-number-generator-qrng-guidance/), 28. septembra 2026
