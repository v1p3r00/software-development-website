---
title: "Americké ministerstvo spravodlivosti potvrdilo prienik do vyraďovaného systému núdzových upozornení"
description: "Útočníci skopírovali súbory zo systému DOJ, ktorý mal ísť mimo prevádzky. Výskumníci ho spájajú s vlnou útokov cez chybu NemesIIS a nástroje AI."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Kamery CCTV na okraji strechy"
coverCredit: "Foto: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-správy, bezpečnosť, štátna-správa, umelá-inteligencia]
date: 2026-12-18 07:47
image: /articles/doj-emergency-alert-system-breach/share-sk.jpg
---

Ministerstvo spravodlivosti USA (DOJ) potvrdilo, že útočníci prenikli do jedného z jeho systémov núdzových upozornení, staršej platformy, ktorú práve vyraďovali z prevádzky. Podľa The Register, ktorý o prípade písal 17. decembra, útočníci zo systému skopírovali súbory 10. decembra. Incident prišiel počas vlny útokov na kritickú chybu webových serverov NemesIIS a výskumníci tvrdia, že útočníci pri tom využívali nástroje umelej inteligencie.

## Čo uvádza ministerstvo

DOJ vo vyhlásení pre Politico zo 16. decembra uvádza: "The incident that occurred impacted a legacy system that was being decommissioned", teda že incident zasiahol starý systém určený na vyradenie. Dodáva, že systém je odpojený, vec sa vyšetruje a momentálne nehlási žiadne výrazné výpadky služieb.

Ministerstvo nepotvrdilo, či a aké dáta boli ukradnuté, ani či zohrala úlohu AI. Zdroj magazínu Forbes, ktorý o prieniku informoval ako prvý, tvrdí, že útočníci získali údaje federálnych zamestnancov orgánov činných v trestnom konaní. Podľa správ skopírované súbory zahŕňali databázy, ktoré môžu obsahovať telefónne čísla a textové správy štátnych zamestnancov.

## Ako sa na to prišlo

Izraelská firma Gambit Security odhalila prienik potom, ako útočníci nechali vlastné logy voľne dostupné na internete. Podľa Gambit boli logy na serveri s Artex, ofenzívnym bezpečnostným frameworkom, ktorý používa viacero modelov AI. Firma uvádza, že útočníci pomocou AI analyzovali slabiny systémov DOJ a hľadali ďalšie ciele.

Microsoft pre Forbes uvádza, že videl útočníkov používať verejne dostupné agentové nástroje AI, napríklad Artex, na hromadné vyhľadávanie neaktualizovaných systémov. Hovorca spoločnosti hovorí, že techniky nie sú nové, ale agentové útočné nástroje zrýchľujú prieskum, zneužitie aj činnosť po prieniku.

## Vlna NemesIIS

NemesIIS, evidovaná ako CVE-2026-142748, je kritická zraniteľnosť v klasických aplikáciách ASP.NET bežiacich na webovom serveri Microsoft IIS. Microsoft vydal opravu minulý týždeň, no útočníci začali chybu hromadne zneužívať v priebehu niekoľkých hodín po zverejnení. Americká agentúra pre kybernetickú bezpečnosť CISA dala federálnym civilným úradom termín na záplatovanie do minulej soboty.

Pridali sa aj ďalší. Tím Unit 42 firmy Palo Alto Networks zaznamenal, že útočníci cez chybu nasadzovali ransomvér Sorry a šifrovanie sa začalo v priebehu sekúnd. Britská firma Infrawatch minulý týždeň uviedla, že čínsky hovoriaci hackeri pomocou chyby kompromitovali weby najmenej siedmich federálnych úradov. Terčom boli aj desiatky štátnych a mestských inštitúcií a niekoľko federálnych súdov. Nie je jasné, či za útokom na DOJ stojí rovnaká skupina.

## Čo bude ďalej

Vyšetrovanie DOJ pokračuje. Ministerstvo neuviedlo, kedy zverejní zistenia ani či bude zamestnancov informovať jednotlivo. Oprava Microsoftu pre NemesIIS je dostupná a termín CISA pre federálne civilné úrady už uplynul.

## Čo to znamená pre vašu firmu

- Aj systémy určené na vyradenie sú súčasťou útočnej plochy. Kým je server v sieti, potrebuje záplaty a monitoring až do dňa vypnutia.
- Kto prevádzkuje klasické ASP.NET aplikácie na IIS, mal by overiť nasadenie opravy Microsoftu pre CVE-2026-142748 a preveriť logy kvôli stopám skoršieho zneužitia.
- Zneužívanie dnes začína v priebehu hodín od zverejnenia, s pomocou automatizovaných a AI nástrojov. Pri systémoch dostupných z internetu už lehoty na záplatovanie v týždňoch nestačia.
- V systémoch na rozosielanie upozornení uchovávajte len nevyhnutné kontaktné údaje, pretože takéto databázy sú lákavým cieľom.

Zdroj: [The Register](https://www.theregister.com/security/2026/12/17/us-justice-department-caught-up-in-ai-powered-nemesiis-hacking-spree/5317290)
