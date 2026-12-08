---
title: "Docusign pre nedostatok hardvéru presunul 300-terabajtovú databázu do Azure"
description: "Podľa inžiniera Docusign vyhnali databázu služby eSignature do cloudu dodacie lehoty serverov v mesiacoch a plánovanie kapacity na rok dopredu."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rady serverov v univerzitnom dátovom centre"
coverCredit: "Foto: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-správy, cloud, nedostatok hardvéru]
date: 2026-12-08 07:37
---

Spoločnosť Docusign presunula z vlastných dátových centier do Microsoft Azure hlavnú databázu svojej služby eSignature, ktorá narástla na viac ako 300 terabajtov. Jedným z dôvodov bolo, že už nedokázala dostatočne rýchlo zaobstarať servery na rozširovanie vo vlastnej réžii. Podrobnosti pochádzajú zo série blogov Josha Meiera, vedúceho inžiniera (Senior Principal Engineer) v Docusign, a 7. decembra 2026 o nich s odkazom na The Register informoval web Tom's Hardware.

„Naša databáza eSignature narástla na viac ako 300 TB v piatich lokalitách a pridávanie hardvéru prestalo pomáhať,“ napísal Meier v prvej časti série.

## Databáza, ktorá prestala rásť

Jadrom služby Docusign eSignature bola databáza DSDB na Microsoft SQL Server. Podľa Meiera bol limitom samotný databázový engine, nie disky, procesory ani pamäť. Tom's Hardware to zhrnul tak, že pridávanie ďalších jadier situáciu ešte zhoršovalo.

Tím inžinierov sa rozhodol DSDB rozdeliť a dáta s najvyšším objemom rozložiť do množstva menších databáz, čo sa nazýva sharding. Niektoré oblasti, napríklad metadáta blobov a šablóny, dostali vlastné databázy. Obálky (envelopes), teda základný záznam dokumentu odoslaného na podpis, rozdelili do novej skupiny databáz EVDB, pričom identifikátor každej obálky nesie číslo shardu, na ktorom je uložená.

## Prečo rozhodol hardvér

Sharding si vyžaduje stály prísun nových serverov. Každý shard je samostatná databáza na vlastnom stroji a jeho pridanie vo firemnom dátovom centre znamená miesto v racku, napájanie, sieť a nový hardvér.

Meier napísal, že dodacie lehoty hardvéru sa merali v mesiacoch a plány kapacity bolo treba záväzne určiť približne rok vopred. Tom's Hardware dodáva, že situácia na trhu tieto lehoty predĺžila a urobila menej predvídateľnými, a preto Docusign upustil od plánov rozširovať vlastné servery.

„V našich vlastných dátových centrách je nový shard objednávka,“ napísal Meier. V Azure je podľa citácie Tom's Hardware spustenie nového shardu len nasadenie, takže kapacita môže sledovať skutočnú záťaž namiesto predpovede spred roka.

## Dôležité bolo aj umiestnenie dát

Presun pomáha aj s požiadavkami zákazníkov, aby ich dáta zostávali v konkrétnych krajinách. „Vďaka cloudovým regiónom je prítomnosť v krajine projekt na mesiace, nie na roky,“ napísal Meier.

Podľa blogu sa päť lokalít presúvalo niekoľko mesiacov a cieľom bolo, aby plánovaný výpadok pri každom prepnutí trval menej ako 15 minút. Presné dátumy presunu Docusign v tomto príspevku neuviedol.

## Znak napätého trhu

Rozhodnutie Docusign prichádza v čase, keď je nákup serverov zložitý. Tom's Hardware uvádza, že ceny pamätí podľa správ za 12 mesiacov vzrástli o 500 percent a výrobcovia AI serverov zdvihli ceny až o 45 percent, pretože komponenty pohlcuje dopyt AI dátových centier.

Cenou je závislosť od jedného poskytovateľa cloudu. Tom's Hardware pripomína, že výpadky Azure môžu zasiahnuť naraz veľa zákazníkov a Docusign je im teraz vystavený tiež.

## Čo to znamená pre vašu firmu

Ak servery načas nezíska ani firma veľkosti Docusign, menšie spoločnosti, ktoré plánujú obnovu hardvéru, by mali rátať s rovnakým problémom.

- Overte si dodacie lehoty a ceny serverov, pamätí a úložísk ešte pred uzavretím rozpočtu na budúci rok.
- Pri nepredvídateľne rastúcej záťaži porovnajte náklady na cloudovú kapacitu s nákupom hardvéru rok dopredu vrátane rizika chybného odhadu.
- Pred pridaním hardvéru sa pozrite na návrh databázy. Skúsenosť Docusign ukazuje, že väčší stroj nevyrieši databázu, ktorá narazila na limity enginu.
- Pripravte sa na výpadky poskytovateľa cloudu pomocou záloh, nasadenia vo viacerých regiónoch alebo zdokumentovaného náhradného riešenia.
- Využite cloudové regióny na splnenie pravidiel o umiestnení dát, ak zákazníci chcú spracovanie v rámci krajiny.

Zdroj: [Tom's Hardware](https://www.tomshardware.com/tech-industry/data-centers/docusign-forced-to-move-300-tb-of-data-to-the-cloud-due-to-hardware-shortages-contracting-data-moved-to-azure-as-server-demand-squeezes-enterprise), [Docusign blog](https://www.docusign.com/blog/how-we-migrated-esign-to-microsoft-azure-part-1)
