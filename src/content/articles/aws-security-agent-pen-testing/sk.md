---
title: "Amazon nasadzuje AI agentov na penetračné testy"
description: "AWS tvrdí, že Security Agent skracuje testy z týždňov na deň či dva."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, AI, cloud]
date: 2026-03-31 22:15
---

Amazon Web Services sprístupnil všetkým zákazníkom penetračné testovanie na požiadanie v službe AWS Security Agent. Služba pomocou AI agentov hľadá v aplikáciách slabiny, pokúša sa ich zneužiť a podáva správu o zisteniach. AWS všeobecnú dostupnosť oznámil 31. marca 2026 spolu s plným vydaním AWS DevOps Agent. Obe služby boli prvýkrát predstavené ako ukážky na AWS re:Invent 2025.

## Dni namiesto týždňov

Tradičné penetračné testy robia ľudskí špecialisti niekoľkokrát ročne, pretože sú drahé a pomalé. Medzi testami môže nový kód priniesť nové diery. AWS chce túto medzeru zaplniť testovaním, ktoré sa dá spustiť kedykoľvek. Z vedenia AWS pre AI Swami Sivasubramanian uviedol, že AWS Security Agent skracuje čas penetračného testovania z 2 až 6 týždňov na 1 až 2 dni.

## Ako to funguje

Špecializovaní AI agenti hľadajú, overujú a hlásia zraniteľnosti pomocou viackrokových útočných scenárov prispôsobených každej aplikácii. Agent pomocou cielených dát a útočných reťazcov skúša, či sa slabina dá naozaj zneužiť. Číta aj zdrojový kód, architektonické diagramy a dokumentáciu, aby pochopil, ako sa viacero menších problémov môže spojiť do závažnejšej cesty útoku, ktorú klasické skenery často prehliadnu.

Zistenia obsahujú rizikové skóre CVSS, hodnotenie závažnosti pre konkrétnu aplikáciu, kroky na zopakovanie problému a návrhy na opravu. Služba sa neobmedzuje na AWS a dokáže testovať aplikácie v Azure, Google Cloud, u iných poskytovateľov aj v lokálnych systémoch.

## Dostupnosť a cena

AWS Security Agent je dostupný v šiestich regiónoch: USA východ (Severná Virgínia), USA západ (Oregon), Európa (Írsko), Európa (Frankfurt), Ázia a Tichomorie (Sydney) a Ázia a Tichomorie (Tokio). Noví zákazníci dostanú dvojmesačnú skúšobnú verziu zadarmo. Podľa AWS stojí autonómne testovanie zlomok ceny manuálnych testov, podrobnosti však odkazuje na cenník.

## DevOps Agent

Druhý agent vydaný v ten istý deň sa zameriava na prevádzku. AWS DevOps Agent vyšetruje incidenty prepájaním telemetrie, kódu a údajov o nasadeniach. Pripája sa k nástrojom na monitorovanie, runbookom, repozitárom kódu a pipeline CI/CD, navrhuje plány nápravy a vytvára mapy závislostí medzi časťami aplikácie. Aj on funguje v AWS, v iných cloudoch aj v lokálnych systémoch.

## Prečo na tom záleží

Bezpečnostné tímy majú len zriedka dosť ľudí na testovanie každého vydania. Automatizované testovanie, ktoré nájde a potvrdí skutočné cesty útoku, im môže pomôcť udržať krok.
Písali o tom aj: [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/03/aws-security-agent-ondemand-penetration)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/aws-security-agent-penetration-testing/), 31. marca 2026
