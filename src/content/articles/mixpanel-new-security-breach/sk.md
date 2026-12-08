---
title: "Mixpanel oznámil ďalší únik, ktorý zasiahol zákazníkov"
description: "Útočníci sa do analytickej platformy dostali cez chybu v softvéri tretej strany."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, únik dát]
date: 2026-12-05 22:45
---

Spoločnosť Mixpanel, ktorá sa venuje produktovej analytike, oznámila nový bezpečnostný incident, pri ktorom útočníci získali prístup k jej systémom a zasiahli časť zákazníkov. BleepingComputer o tom informoval 5. decembra 2026 po tom, čo Mixpanel v piatok zverejnil bezpečnostnú správu. Incident sa začal v ten istý týždeň.

## Ako sa útočníci dostali dnu

Podľa Mixpanelu problém vznikol zo zraniteľnosti v otvorenom softvéri tretej strany, ktorý používa jeho webová aplikácia. Firma nepomenovala softvér ani zraniteľnosť a žiadne číslo CVE nebolo zverejnené. Na otázky BleepingComputer neodpovedala.

Neuviedla ani to, či boli ukradnuté nejaké údaje a koľkých zákazníkov sa incident týka.

## Čo Mixpanel zmenil

Podľa oznámenia Mixpanel zraniteľnosť opravil a útočníkom zablokoval prístup. Potom urobil niekoľko krokov, ktoré zákazníci pocítia:

- odhlásil všetkých používateľov a vymenil interné prihlasovacie údaje
- vypol overovanie projektovým API tajomstvom pre exportné a dopytové API, ktoré teraz prijímajú len servisné účty
- zrušil OAuth prístup aplikácií tretích strán
- vymazal obsah z cache

Dotknutých zákazníkov upozornil priamo. Varoval ich pred phishingovými e-mailmi, ktoré žiadajú prihlasovacie údaje alebo platbu, pretože tie po zverejnení incidentu často prichádzajú.

## Druhý incident približne za rok

Pre Mixpanel to nie je prvý únik. V novembri 2025 viedol SMS phishing k úniku, ktorý zasiahol viacerých zákazníkov vrátane OpenAI a CoinTrackeru. V decembri 2025 vydieračská skupina ShinyHunters použila staršie analytické údaje, ktoré podľa nej pochádzali z Mixpanelu, na vydieranie PornHubu. Mixpanel poprel, že by tieto údaje boli ukradnuté pri novembrovom úniku.

## Čo by mali zákazníci urobiť

Tímy, ktoré Mixpanel používajú, sa budú musieť znova prihlásiť, presunúť skripty používajúce projektové API tajomstvá na servisné účty a znova pripojiť aplikácie tretích strán založené na OAuth. Mali by tiež skontrolovať vlastné logy, či v čase incidentu nedošlo k nezvyčajným exportom. Keďže analytické nástroje uchovávajú údaje o správaní koncových používateľov, únik u takého dodávateľa môže siahať ďaleko za jeho priamych zákazníkov. Kým Mixpanel nepovie, či a čo bolo odcudzené, zákazníci musia počítať s najhorším.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/mixpanel-discloses-new-security-breach-impacting-customers/), 5. decembra 2026
