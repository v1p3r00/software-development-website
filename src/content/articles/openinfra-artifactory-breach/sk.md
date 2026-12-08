---
title: "Útočníci prenikli do servera Artifactory organizácie OpenInfra Europe"
description: "Balíky stiahnuté od 28. augusta do 15. septembra 2026 môžu byť napadnuté."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, open source, malvér]
date: 2026-09-30 14:15
---

OpenInfra Europe oznámila, že útočníci prenikli do jej vlastného servera JFrog Artifactory na adrese artifactory.nordix.org. Ktokoľvek z neho medzi 28. augustom a 15. septembrom 2026 stiahol alebo nainštaloval balíky, by ich mal považovať za potenciálne kompromitované. Help Net Security o oznámení informoval 30. septembra 2026.

## Čo sa stalo

OpenInfra Europe je regionálnym centrom OpenInfra Foundation, ktorá je súčasťou Linux Foundation a je známa najmä projektom OpenStack. Inštancia Artifactory bežala na zraniteľnej verzii softvéru. Útočníci použili CVE-2026-82329, obídenie overenia, ktoré neoverenému útočníkovi umožní získať práva správcu. S takým prístupom sa dajú meniť nasadenia, balíky, prihlasovacie údaje aj integrácie.

Podľa OpenInfra k prieniku došlo 31. augusta a odhalili ho 15. septembra, keď systém odmietol prístup oprávnenému používateľovi. Server izolovali a začalo sa vyšetrovanie. V čase správy neboli celý rozsah a dopad známe a oznámenie nemenovalo konkrétne balíky ani projekty.

## Známa a zneužívaná chyba

CVE-2026-82329 bola zverejnená 28. augusta 2026. Bezpečnostné firmy Fastly a Wiz zaznamenali jej zneužívanie od 31. augusta a CISA ju 2. septembra zaradila do katalógu aktívne zneužívaných zraniteľností. [Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-jfrog-artifactory-exploitation-20260918-cs/) opísala, ako ju útočníci spájali s ďalšími chybami Artifactory na ovládnutie serverov. JFrog vydal bezpečnostné upozornenie a opravené verzie.

Prípad OpenInfra ukazuje, ako rýchlo sa takéto chyby zneužívajú. Server bol napadnutý tri dni po zverejnení chyby, takže na aktualizáciu zostalo málo času.

## Čo majú používatelia urobiť

Podľa oznámenia OpenInfra majú používatelia dotknutých balíkov okamžite prestať ich používať, odstrániť ich zo svojich pipeline a považovať ich za potenciálne kompromitované. Tímy, ktoré v danom období preberali buildy z artifactory.nordix.org, by ich mali znova zostaviť z overených zdrojov, vymeniť prihlasovacie údaje, ktoré mohli cez server prejsť, a skontrolovať pipeline kvôli nečakaným zmenám.

## Prečo je to dôležité

Úložiská balíkov stoja v strede dodávateľského reťazca softvéru. Podvrhnutý balík sa z nich môže dostať do každého systému, ktorý ho nainštaluje. Open source nadácie často prevádzkujú takúto infraštruktúru s malými tímami, preto je rýchla aktualizácia verejných služieb ťažšia, no rovnako dôležitá.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/09/30/openinfra-jfrog-artifactory-instance-compromised/), 30. septembra 2026
