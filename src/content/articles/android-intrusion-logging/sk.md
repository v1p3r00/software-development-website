---
title: "Android pridáva Intrusion Logging na odhalenie spyware"
description: "Je súčasťou Advanced Protection pre ohrozených používateľov."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Kamery CCTV na okraji strechy"
coverCredit: "Foto: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-správy, bezpečnosť, Android, spyware]
date: 2026-05-12 21:15
---

Google spustil Intrusion Logging, funkciu Androidu, ktorá vedie šifrované forenzné záznamy, aby ciele špehovacieho softvéru mohli útok neskôr dokázať. Je to voliteľná súčasť režimu Android Advanced Protection Mode a vznikla v spolupráci s Amnesty International. TechCrunch o spustení informoval 12. mája 2026, v ten istý deň, keď bezpečnostné laboratórium Amnesty zverejnilo technický návod.

## Čo sa zaznamenáva

Telefón raz denne vytvorí záznamy a uloží ich do účtu Google používateľa, zašifrované kľúčom, ktorý si používateľ sám vygeneruje. Dešifrovať ich môže len používateľ, nie Google ani tretie strany. Uloženie v cloude je dôležité, pretože špehovací softvér často maže stopy priamo v zariadení.

Podľa Amnesty záznamy pokrývajú tri druhy udalostí. Bezpečnostné udalosti zahŕňajú pokusy o odomknutie, príkazy a prenosy súborov cez Android Debug Bridge (ADB), inštaláciu a odinštalovanie aplikácií a spúšťanie procesov aplikácií. Udalosti DNS zaznamenávajú, ktoré názvy hostiteľov ktorá aplikácia vyhľadala a aké IP adresy dostala. Udalosti pripojenia ukazujú spojenia s týmito adresami. TechCrunch dodáva, že záznamy zachytia aj pokusy o ich vymazanie. Každý záznam je vo formáte JSON s časovou pečiatkou a názvom príslušnej aplikácie.

## Pre koho je určená

Advanced Protection Mode vznikol minulý rok a je určený ľuďom, ktorým hrozí štátny špehovací softvér alebo policajné forenzné nástroje, napríklad obrancom ľudských práv, aktivistom, novinárom a disidentom. TechCrunch ho prirovnáva k režimu Lockdown Mode od Apple. Pripomína prípad zo Srbska, kde polícia nástrojom Cellebrite odomkla telefón a potom doň nainštalovala špehovací softvér.

Podľa Amnesty, ktorá bola partnerom pri návrhu, funkcia zásadne mení množstvo a kvalitu forenzných dát dostupných zo zariadení s Androidom. Organizácia aktualizovala svoje open source nástroje AndroidQF a MVT, aby vyšetrovatelia mohli záznamy zbierať a analyzovať. Jej návod opisuje, ako funkciu zapnúť v Nastaveniach v časti Zabezpečenie a ochrana súkromia, Advanced Protection, a ako záznamy stiahnuť a dešifrovať.

## Obmedzenia

Podľa Google sa funkcia momentálne dostáva na všetky zariadenia s decembrovou aktualizáciou Androidu 16 a novšou, zatiaľ však funguje len na telefónoch Pixel. Amnesty očakáva, že neskôr pribudnú ďalší výrobcovia. Zariadenie musí byť prepojené s účtom Google. Záznamy sa nedajú získať spätne, preto musí byť funkcia zapnutá ešte pred útokom. Keďže záznamy obsahujú históriu prehliadania a spojenia, Amnesty zdôrazňuje, že ich treba zdieľať len bezpečne a s informovaným súhlasom používateľa.

Písali o tom aj: [Amnesty International Security Lab](https://securitylab.amnesty.org/latest/2026/05/android-intrusion-logging-as-a-new-source-of-data-for-consensual-forensic-analysis/)

Zdroj: [TechCrunch](https://techcrunch.com/2026/05/12/google-launches-new-android-security-feature-to-help-uncover-spyware-attacks/), 12. mája 2026
