---
title: "Zahraniční hackeri sa podľa správ dostali do dvoch sietí amerického Kybernetického velenia"
description: "Podľa NBC News prenikol zahraničný protivník do dvoch interných sietí US Cyber Command. Pentagón prienik nepotvrdil a hovorí o plánovaných modernizáciách."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, pentagon, us-cyber-command]
date: 2026-12-12 07:45
image: /articles/us-cyber-command-breach-report/share-sk.jpg
---

Zahraničný protivník nedávno prenikol do dvoch interných sietí amerického Kybernetického velenia (US Cyber Command), teda útvaru, ktorý bráni siete Pentagónu a vedie aj útočné kybernetické operácie. Informovala o tom vo štvrtok 10. decembra stanica NBC News s odvolaním na dva zdroje oboznámené s vecou. Správa nepomenovala útočníka ani neuviedla, kedy k prieniku došlo a čo bolo ukradnuté. Kybernetické velenie sa odmietlo vyjadriť a Pentagón žiadny prienik nepotvrdil.

Správa prichádza v čase, keď americké obranné a federálne systémy zasahuje séria incidentov, vrátane prieniku do cloudovej platformy Cloud One amerického letectva a príkazu zo 4. decembra odpojiť niekoľko softvérových tovární ministerstva obrany. Správu prevzali aj BleepingComputer a The Next Web. The Next Web upozorňuje, že ju nezávisle neoveril.

## Podozriví a nástroje

Podľa The Next Web portál Nextgov/FCW uviedol, že jeden zo zdrojov spája podozrivých s čínskou vládou. Oba zdroje podľa neho tvrdia, že útočníci mohli použiť verziu nástroja Artex, hackerského nástroja založeného na AI, ktorý sa spája aj s ďalšími nedávnymi prienikmi do federálnych systémov. Nič z toho nebolo oficiálne potvrdené.

## Odpojené softvérové továrne

V piatok 4. decembra ministerstvo obrany nariadilo odpojiť niekoľko svojich softvérových tovární. NBC tento príkaz spája s kybernetickou kampaňou zameranou na softvérový dodávateľský reťazec ministerstva. Podľa Nicolasa Chaillana, bývalého šéfa pre softvér v americkom letectve, medzi odpojenými sú Rogue Blue, ktorú prevádzkuje Lockheed Martin pre americké Strategické velenie, a Unified Platform, vlastná továreň Kybernetického velenia na kybernetické zbrane.

Chaillan pre ISMG uvádza, že bezpečnostná kontrola našla v kóde tovární heslá a prístupové kľúče, a označuje to za „začiatočnícku chybu“ (rookie error). Vo štvrtok podľa správ jeden veľký komerčný dodávateľ softvéru varoval, že niekto mohol zasahovať do jeho zdrojového kódu. Zasiahnuté mali byť platformy Platform One, Cloud One a Big Bang.

Nezávisle od toho Reuters 10. decembra informoval, že letectvo obmedzilo prístup k Platform One po tom, ako v jej programoch našlo kód čínskeho pôvodu. Firma American Intelligence, ktorá sa venuje AI, v blogu z 27. novembra uviedla, že 22 kontajnerových obrazov v repozitári Iron Bank využívalo kód od firiem Alibaba, Tencent, Huawei a Baidu a aspoň jeden aj kód ruského Yandexu. Reuters nedokázal potvrdiť, že práve tento kód bol dôvodom uzavretia.

## Pentagón popiera, kritici oponujú

Pentagón žiadny prienik nepotvrdil. Hovorca hovorí o „plánovaných, starostlivo koordinovaných modernizáciách“ (planned, highly coordinated upgrades) niekoľkých neutajovaných sietí a uvádza, že kritické misie nie sú dotknuté. Chaillan toto vysvetlenie odmieta a pre Reuters hovorí: „Každý vie, že to tak nebolo“ (Everybody knows it wasn't).

Reuters 27. novembra informoval, že hackeri prenikli do Cloud One, cloudu letectva, na ktorom beží aj Platform One, a že na posúdenie škôd bolo privolané Kybernetické velenie. Podľa NBC je prienik do Kybernetického velenia samostatný incident a nie je jasné, či spolu súvisia.

NBC uvádza aj ďalšie nedávne prieniky do federálnych systémov: podľa správ boli napadnuté neutajovaný systém, ktorý používa CIA a dve ďalšie spravodajské služby, kriminálna databáza a náborový portál FBI a ministerstvo poľnohospodárstva. Ministerstvo zahraničných vecí po prieniku vypnulo platobný systém veľvyslanectiev.

## Čo to znamená pre vašu firmu

Ak je správa pravdivá, útočníci sa dostali do sietí útvaru, ktorého úlohou je brániť Pentagón. Viaceré detaily ukazujú na softvérový dodávateľský reťazec: prihlasovacie údaje ponechané v kóde, možná manipulácia so zdrojovým kódom dodávateľa a komponenty tretích strán v spoločnom repozitári kontajnerov. Rovnaké slabiny majú aj mnohé súkromné firmy. Prehľadajte svoje repozitáre, či v nich nie sú natvrdo zapísané tajné kľúče, veďte evidenciu open-source a externých komponentov vo svojich kontajneroch a dohodnite sa s dodávateľmi, aby vás rýchlo informovali, ak bude ich kód kompromitovaný. Firmy, ktoré dodávajú softvér alebo služby štátnym inštitúciám, by mali po tejto sérii incidentov počítať s prísnejšími bezpečnostnými kontrolami.

Zdroj: [The Next Web](https://thenextweb.com/news/cyber-command-hacked-pentagon-software-factories-offline), [BleepingComputer](https://www.bleepingcomputer.com/news/security/hackers-reportedly-breach-us-cyber-command-target-pentagon/)
