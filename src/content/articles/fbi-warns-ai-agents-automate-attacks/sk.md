---
title: "FBI varuje, že hackeri automatizujú útoky pomocou AI agentov"
description: "Upozornenie menuje ARTEX, open source AI nástroj na penetračné testy, používaný pri útokoch od októbra."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [ai-news, cybersecurity]
date: 2026-12-11 16:00
image: /articles/fbi-warns-ai-agents-automate-attacks/share-sk.jpg
---

FBI varovala, že kriminálni aj štátom podporovaní hackeri používajú AI agentov na automatizáciu kybernetických útokov proti americkým vládnym úradom a súkromným firmám. Centrum FBI pre sťažnosti na internetovú kriminalitu (IC3) zverejnilo varovanie 5. decembra pod názvom „Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector“.

## Čo FBI opisuje

Varovanie aktualizuje skorší materiál FBI z 13. novembra o ARTEX, open-source rámci na autonómne penetračné testovanie. FBI označuje ARTEX za jeden príklad širšieho posunu. Útočníci premenili AI na takzvané agentické útoky, ktoré pokrývajú každú fázu od prieskumu cieľa až po krádež dát.

Najmenej od októbra 2026 takéto kampane zasahujú organizácie po celom svete vo viacerých odvetviach kritickej infraštruktúry vrátane vlády a polície. FBI uvádza typické znaky:

- veľmi rýchle rozhodnutia a rýchle opakovanie neúspešných požiadaviek
- okamžité použitie novo nájdených hesiel a kľúčov
- spájanie drobných chýb v konfigurácii až do plnej administrátorskej kontroly
- únos servisných účtov, API tokenov a iných neľudských identít
- skryté pokyny v e-mailoch, faktúrach alebo tiketoch, ktoré oklamú vlastné AI nástroje firmy

Pozorovaná aktivita zahŕňa skúmanie prihlasovacích systémov, testovanie cloudových prihlasovacích tokov Microsoftu, skriptované pokusy o prihlásenie a skúšanie hesiel cez proxy servery. FBI uvádza aj odtlačky, napríklad user agenty obsahujúce slovo „artex“, a dlhý zoznam IP adries, ktoré treba pred blokovaním overiť, pretože cloudové adresy sa prideľujú znova.

## Čo majú organizácie robiť

Hlavné odporúčania FBI:

- zmenšiť plochu útoku súpisom systémov dostupných z internetu a skrytím administrátorských rozhraní za prístup s nulovou dôverou
- posilniť identity princípom najnižších oprávnení a pravidelnou kontrolou servisných účtov
- obmedziť frekvenciu volaní citlivých API a overovať oprávnenia na serveri
- automatizovať zadržanie útoku, napríklad odvolanie prihlasovacích údajov, a potom nechať zamestnancov skontrolovať situáciu
- nahradiť trvalé strojové prihlasovacie údaje krátkodobými tokenmi
- zabrániť interným AI nástrojom, ktoré čítajú nedôveryhodné dáta, platiť alebo meniť záznamy bez ľudského schválenia
- testovať priebežne, pretože občasné testy v ľudskom tempe nezachytia útoky v strojovej rýchlosti

Obete majú incidenty hlásiť miestnej pobočke FBI alebo na ic3.gov spolu so záznamami a ďalšími dôkazmi.

## Prečo na tom záleží

Varovanie nasleduje po správach, že hackeri napojení na Čínu pravdepodobne použili ARTEX na prienik do sietí CIA a FBI. Je to jasný signál, že americké úrady už považujú útoky poháňané AI za aktuálnu hrozbu a že aj obrancovia musia reagovať strojovou rýchlosťou.

Zdroj: [FBI IC3](https://www.ic3.gov/PSA/2026/PSA261205), 5. decembra 2026
