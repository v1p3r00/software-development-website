---
title: "SAP mlčí o detailoch prieniku do svojho prostredia na GitHube"
description: "SAP tvrdí, že nenašiel stopy prístupu k obchodným dátam zákazníkov."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, únik dát]
date: 2026-11-30 15:15
---

SAP potvrdil bezpečnostný incident v prostredí GitHub, ale nezverejnil takmer žiadne podrobnosti. Nemecké médiá uvádzajú, že útočníci ukradli autentifikačné tokeny zamestnancov a s nimi pristupovali k zdrojovému kódu, kopírovali ho a menili. O reakcii SAP informoval 30. novembra 2026 Help Net Security v článku s podpisom Zeljka Zorz.

## Čo hovorí SAP

SAP vo vyhlásení pre Help Net Security uviedol, že zistil podozrivú činnosť a okamžite prijal potrebné opatrenia na ochranu zákazníkov. Dodal, že na základe doterajšieho vyšetrovania nenašiel dôkazy o neoprávnenom prístupe k obchodným dátam zákazníkov. K samotnému incidentu na GitHube uviedol, že zákazníci mu zverujú ochranu svojich dát a to zostáva jeho najvyššou prioritou. Vyhlásenie opakuje odpoveď, ktorú SAP dal iným médiám v predchádzajúcich dňoch.

## Čo sa vie

Der Spiegel správu priniesol 26. novembra. Mal k dispozícii interné oznámenie, ktoré zamestnancom zakazovalo hovoriť o prieniku mimo firmy. Podľa zdrojov Der Spiegel sa útočníci zamerali na prostredie GitHub firmy SAP, možno s pomocou agentov AI. Údajne ukradli autentifikačné tokeny zamestnancov SAP a s nimi pristupovali k zdrojovému kódu, ktorý SAP hostí na GitHube, kopírovali ho a menili. SAP tieto podrobnosti nepotvrdil a žiadny útočník nebol menovaný.

Podľa Handelsblatt SAP dočasne obmedzil prístup k prostrediu GitHub, zastavil automatizované procesy vo vývoji softvéru a vymenil kľúče na podpisovanie kódu. Vývojári majú vo vlastných archívoch programov hľadať podozrivé vzorce.

## Otvorené otázky

Help Net Security vymenúva otázky, na ktoré SAP neodpovedal. Nie je jasné, či je incident úplne pod kontrolou, či sa upravený zdrojový kód dostal do vydaných verzií, ani či prienik súvisí so starším útokom.

## Prečo na tom záleží

Softvér SAP riadi kľúčové firemné procesy ako financie, logistiku a ľudské zdroje v mnohých najväčších firmách sveta. Ak útočníci mohli meniť zdrojový kód, hlavným rizikom je útok na dodávateľský reťazec, pri ktorom sa škodlivý kód dostane k zákazníkom cez bežné aktualizácie. Výmena podpisových kľúčov naznačuje, že SAP toto riziko berie vážne, pretože ukradnutými kľúčmi by sa dal upravený softvér vydávať za pravý.

Zákazníci čakajú na úplnejšie vysvetlenie. Podľa Handelsblatt už teraz žiadajú dôkladné objasnenie.

Písali o tom aj [Der Spiegel](https://www.spiegel.de/netzwelt/sap-wird-opfer-von-hackerangriff-a-6648b5ce-5d74-48dc-86ea-9469705bb91d).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/11/30/sap-breach-github/), 30. novembra 2026
