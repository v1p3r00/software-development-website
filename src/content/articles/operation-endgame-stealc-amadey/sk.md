---
title: "Operácia Endgame zasiahla siete malvéru StealC a Amadey"
description: "Medzi súkromnými partnermi boli Microsoft a Proofpoint."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, malvér]
date: 2026-06-24 18:15
---

Medzinárodná policajná operácia narušila siete malvéru StealC a Amadey. Podľa správy Help Net Security z 24. júna 2026 zásah v rámci dlhodobej Operation Endgame vyradil stovky serverov a zmrazil kryptoaktíva za viac než 41 miliónov eur. Medzi partnermi zo súkromného sektora boli Microsoft a Proofpoint.

## Čo zasiahli

Podľa Europolu zásah postihol 326 serverov a 142 domén, čo vážne ochromilo distribučnú sieť malvéru. Vyšetrovatelia identifikovali a zmrazili súvisiace kryptoaktíva za viac než 41 miliónov eur, približne 47 miliónov dolárov. Europol tiež uvádza, že sledovali takmer 27 miliónov ukradnutých prihlasovacích údajov.

Amadey a StealC vytvorili rôzne zločinecké skupiny, no používajú sa spolu. Podľa jednotky Digital Crimes Unit spoločnosti Microsoft (Steven Masada) Amadey pomáha útočníkom získať prístup k zariadeniam a StealC kradne heslá a ďalšie citlivé údaje. Obe rodiny malvéru súviseli len v prvých dvoch týždňoch mája 2026 s viac než 140-tisíc infikovanými počítačmi na svete.

## Právne kroky Microsoftu

Digital Crimes Unit spoločnosti Microsoft podala žalobu na viacerých údajných pomocníkov vrátane prevádzkovateľov malvéru ako služby a ich partnerov a vyradila súvisiacu infraštruktúru. Využila americký zákon RICO, aby ich posudzovala ako jedno sprisahanie. Microsoft identifikoval viac než 18-tisíc počítačov obetí, prerušil nad nimi kontrolu zločincov a s telekomunikačnými firmami pracuje na ochrane zákazníkov. Jeho [analýza hrozby](https://www.microsoft.com/en-us/security/blog/2026/06/24/stealc-and-amadey-breaking-down-infostealers-and-the-cybercrime-services-that-deliver-them/) obsahuje aj indikátory kompromitácie.

## Malvér zvnútra

Proofpoint a IBM X-Force podporili operáciu výskumom. Využili zraniteľnosť v riadiacom paneli StealC, získali konfigurácie a postavili emulátor, ktorý sa správa ako bot StealC. V jednom pozorovanom prípade StealC doručil XTinyLoader, ktorý potom stiahol ransomvér LockBit Black. Tento reťazec ukazuje, ako môže byť infekcia malvérom na krádež údajov prvým krokom k útoku ransomvérom.

## Súčasť väčšej kampane

Zásah nadviazal na fázu z 18. júna 2026, keď úrady Holandska, Kanady, USA a Nemecka s podporou Europolu a Eurojustu narušili framework SocGholish. Táto fáza vyradila 106 serverov a domén a vyčistila takmer 15-tisíc napadnutých webov. Prihlasovacie údaje z prípadu SocGholish pribudli do služby Have I Been Pwned. Zatiaľ nie je jasné, či sa tam dostane aj 27 miliónov údajov z tejto fázy.

[Oznámenie](https://www.europol.europa.eu/media-press/newsroom/news/global-cyber-strike-disrupts-socgholish-amadey-and-stealc-malware-networks) Europolu opisuje obe fázy.

Písali o tom aj: [Proofpoint](https://www.proofpoint.com/us/blog/threat-insight/stealc-you-later-proofpoint-and-ibm-x-force-support-operation-endgame).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/06/24/operation-endgame-stealc-amadey-malware-disrupted/), 24. júna 2026
