---
title: "McKesson priznal únik dát, ShinyHunters tvrdí, že má 284 miliónov záznamov pacientov"
description: "Zdravotnícka firma zistila prienik 25. augusta."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, únik dát, medicína]
date: 2026-08-31 15:15
---

McKesson, jedna z najväčších firiem na distribúciu zdravotníckeho tovaru v Spojených štátoch, oznámila únik dát. Vydieračská skupina ShinyHunters tvrdí, že ukradla približne 1 TB dát vrátane 284 miliónov záznamov s údajmi o pacientoch. Server Help Net Security o oznámení informoval 31. augusta 2026.

## Čo McKesson uviedla

V hlásení pre americkú Komisiu pre cenné papiere (SEC) McKesson uviedla, že prienik zistila 25. augusta 2026. Útočníci získali neoprávnený prístup k niektorým aplikáciám tretích strán a odniesli dáta súvisiace s časťou zákazníkov divízií Oncology & Multispecialty a Medical-Surgical. Podľa firmy je vyšetrovanie v počiatočnej fáze a zatiaľ nezistila, či má incident podstatný vplyv na jej financie alebo prevádzku. Zákazníci môžu občas zaznamenať výpadky služieb, ktoré môžu súvisieť s incidentom.

Podľa Francisca Fragu z vedenia informatiky a technológií McKesson na základe dostupných informácií zákazníci nemusia nič robiť. McKesson neodpája systémy a bude naďalej pozorne sledovať svoje prostredie. Neuviedla, kto za útokom stojí ani koľko dát útočníci odniesli.

## Čo tvrdí ShinyHunters

ShinyHunters pre BleepingComputer uviedla, že zamestnancom McKesson volala v rámci telefonického phishingu (vishing) a ukradnutými prihlasovacími údajmi prevzala účty jednotného prihlásenia Okta. Odtiaľ sa podľa skupiny dostala do prostredí Salesforce a Snowflake firmy McKesson a za štyri dni stiahla približne 1 TB dát.

Číslo 284 miliónov sa týka riadkov databázy, nie jednotlivých pacientov. Podľa skupiny dáta obsahujú mená, adresy, dátumy narodenia, čísla sociálneho poistenia, identifikátory pacientov, údaje Medicaid, čísla zdravotných záznamov, informácie o liekoch a alergiách a údaje o lekároch, ako aj interné záznamy zo Salesforce a údaje o zamestnancoch. Po dokončení 25. augusta skupina podľa vlastných slov požadovala 55 236 150 dolárov a dala McKesson 72 hodín na odpoveď, firma však nereagovala. Tieto tvrdenia neboli nezávisle overené.

## Známy vzorec

ShinyHunters útočí na firmy cez ich účty Salesforce a cloudové účty už dlho, často začína telefonátmi zamestnancom. Help Net Security pripomína aj nedávne incidenty v zdravotníctve vo firmách Boston Scientific, iRhythm a Stryker.

## Prečo je to dôležité

Zdravotné údaje patria k najcitlivejším osobným údajom a nedajú sa zmeniť ako heslo. Ak sú tvrdenia pravdivé, môže to zasiahnuť pacientov mnohých kliník, hoci samotná McKesson je distribútor. Prípad ukazuje aj to, že jednotné prihlásenie je len také silné, ako ľudia, ktorých možno prehovoriť, aby prezradili svoje prihlasovacie údaje.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/08/31/healthcare-company-mckesson-data-breach/), 31. augusta 2026
