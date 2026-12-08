---
title: "Audit objednaný DJI nenašiel v dvoch dronoch zadné vrátka"
description: "OnDefend našiel pri Air 3S a Matrice 4E iba nízke riziká, zatiaľ čo DJI napáda zaradenie na zoznam FCC."
cover: "/images/library/lib-creative-photographer-2/cover.webp"
coverAlt: "Fotograf drží fotoaparát"
coverCredit: "Foto: CCØ BAY / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Photographer-camera.jpg"
tags: [it-správy, kreatívne nástroje, drony, bezpečnosť]
date: 2026-05-29 13:15
---

Bezpečnostný audit, ktorý si objednal DJI, nenašiel v dvoch dronoch firmy zadné vrátka ani dôkazy, že by dáta opúšťali Spojené štáty. CineD 29. mája 2026 informoval o výsledkoch firmy OnDefend z Jacksonvillu na Floride. DJI s nimi argumentuje v snahe dostať sa zo zoznamu Covered List americkej Federálnej komisie pre komunikácie (FCC).

## Čo sa testovalo

OnDefend, v ktorej tíme pôsobia aj bývalí pracovníci americkej armády a štátnej správy, skúmala dva produkty: spotrebiteľský DJI Air 3S s ovládačom RC 2 a aplikáciou DJI Fly a profesionálny DJI Matrice 4E s ovládačom RC Plus 2 Enterprise a aplikáciou Pilot 2. Práca trvala od októbra 2025 do marca 2026. Z každého modelu testovali dva kusy v interiéri aj exteriéri. Podľa OnDefend boli spotrebiteľské kusy kúpené v bežnom obchode bez upozornenia DJI.

Testy pokryli odolnosť voči jailbreaku a úpravám firmvéru, nevysvetlené rádiové vyžarovanie, manipuláciu v dodávateľskom reťazci a neoprávnené úpravy hardvéru, ako aj sieťovú prevádzku dronov a aplikácií. OnDefend overila aj režim Local Data Mode od DJI. Ten zabránil, aby sa dáta aplikácie dostali na internet, a po návrate do normálneho režimu neunikli ani staršie údaje o letoch, operačný systém ovládača a iné aplikácie sa však naďalej môžu pripájať.

## Zistenia

Audit nenašiel žiadne kritické, vysoké ani stredné riziká. Uviedol desať nízkorizikových zistení a trinásť menších pozorovaní. Patrili k nim autentifikačné tokeny viditeľné v URL v aplikáciách DJI Fly a Pilot 2, slabé nastavenia TLS, uložená chyba cross-site scripting v DJI Fly, problém s odmietnutím služby na otvorenom porte, chyba path traversal vo FlyShare a predvolené zdieľané heslo k Wi-Fi, ktoré DJI medzitým opravil.

Prevádzka smerujúca na americké adresy zahŕňala aj siete na doručovanie obsahu od Alibaby a Tencentu, popri Google, Amazone a Mozille. OnDefend odporučila presmerovať prevádzku na jednoznačnejšie americkú infraštruktúru, odstrániť z amerických modelov anténne štruktúry pre 4G moduly, aby piloti pre skutočnú izoláciu odpájali ovládač od Wi-Fi a aby sa pokyny DJI Trust Center zosúladili so skutočným správaním produktov.

## Zákaz FCC

FCC 22. decembra 2025 zaradila na Covered List DJI, Autel a v praxi všetky drony vyrobené v zahraničí. Krok blokuje nové schválenia zariadení, ale už používané drony neuzemňuje. Nasledoval po rozhodnutí medzirezortného orgánu zvolaného Bielym domom podľa paragrafu 1709 amerického zákona o obrannom rozpočte (NDAA) na rok 2025.

DJI sa odvoláva. Podľa CineD argumentuje vedenie globálnej politiky DJI (Adam Welsh) tým, že politika sa má opierať o fakty a technické dôkazy obavy za zaradením na zoznam nepodporujú. DJI poukazuje na viac ako 3000 verejných pripomienok k svojej petícii a chce, aby FCC zohľadnila výsledky OnDefend.

## Výhrady

Samotný CineD prácu opisuje ako audit autorizovaný DJI, ktorý pokrýva len dva modely. Hovorí o tom, aké bezpečné sú tieto platformy, nie o politických dôvodoch obmedzenia. Či FCC rozhodnutie prehodnotí, ostáva otvorené.

Zdroj: [CineD](https://www.cined.com/dji-drone-security-audit-finds-no-backdoors-or-data-leaving-the-us-its-case-against-the-fcc-ban/), 29. mája 2026
