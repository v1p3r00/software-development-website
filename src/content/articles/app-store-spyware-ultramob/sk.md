---
title: "Talianský spyware bol v App Store šesť mesiacov"
description: "Podľa 404 Media mal sledovací softvér firmy UltraMob v obchode pol roka."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, mobil]
date: 2026-12-01 20:45
---

Spyware od talianskej sledovacej firmy bol v Apple App Store asi šesť mesiacov, kým ho Apple odstránil. Výskumníci z talianskej skupiny za digitálne práva Osservatorio Nessuno spyware nazvali UltraMob a vystopovali ho k firme Robco, ktorá predáva sledovacie nástroje vládnym klientom. Zistenia priniesol 404 Media v článku s podpisom Lorenzo Franceschi-Bicchierai a 30. novembra 2026 o nich informoval aj 9to5Mac.

## Ako bol maskovaný

Aplikácia sa volala MySupport a ako vývojár bola uvedená firma Mkv. Ponúkala diagnostiku kvality hovorov, mobilného pokrytia a rýchlosti pripojenia a funkciu na odstránenie duplicitných kontaktov a fotografií. Každá z týchto funkcií slúžila ako zámienka na žiadosť o oprávnenia vrátane prístupu k mikrofónu.

Sledovacie funkcie sa skrývali za niečím, čo vyzeralo ako vylepšenie. Zapínalo ich uplatnenie kódu, prezentované ako odomknutie verzie Pro. Výskumníci Robco spojili aj s dvoma ďalšími talianskymi firmami, Makrovision a Mkv.

## Čo dokázal

Po aktivácii mohol UltraMob nahrávať okolitý zvuk, čítať kontakty, nepretržite sledovať polohu, kopírovať fotky a videá a prijímať push notifikácie, ktorými sa spyware dal znova vypnúť. Podľa výskumníkov bola aplikácia navrhnutá tak, aby sa spyware dal resetovať, zneškodniť a zastaviť jeho schopnosti.

Najnovšia verzia pre iOS mala cez exploit prístup aj k správam, médiám a členstvu v skupinách vo WhatsAppe, a to cez zraniteľnosť, ktorú Apple opravil v auguste. Podľa 404 Media exploit fungoval len na iPhonoch so zastaraným iOS 26.0 až 26.6.1 a iOS 27.0 beta 4. Verzia pre Android, šírená cez phishingové stránky, nie cez Google Play, bola silnejšia a dokázala nahrávať hovory a brániť vlastnému odinštalovaniu.

## Rozsah a reakcia Apple

Sensor Tower odhaduje menej ako 5 000 stiahnutí na iOS. Výskumníci nedokázali identifikovať žiadne obete. Apple pre 404 Media uviedol, že aplikáciu odstránil po nájdení skrytého kódu, ktorý bez upozornenia zbieral údaje používateľov, a že v roku 2025 zamietol viac ako 22 000 aplikácií so skrytými funkciami.

## Prečo na tom záleží

Apple prezentuje kontrolu v App Store ako jeden z hlavných dôvodov, prečo je iPhone bezpečnejší. Tento prípad ukazuje, že aplikácia stavaná na skrývanie skutočného účelu môže kontrolou prejsť a zostať dostupná celé mesiace. Vládny spyware, ktorý sa kedysi spoliehal na drahé exploity bez kliknutia, sa môže k cieľom dostať aj cez obyčajne vyzerajúce aplikácie, najmä keď cieľ niekto presvedčí, aby jednu nainštaloval a zadal kód.

Aktuálny iOS by exploit pre WhatsApp zablokoval. Používatelia by mali byť opatrní pri aplikáciách na podporu alebo diagnostiku, ktoré im niekto iný odporučí nainštalovať.

Písali o tom aj [404 Media](https://www.404media.co/government-malware-was-just-sitting-on-the-apple-app-store-for-months/).

Zdroj: [404 Media](https://www.404media.co/who-asked-for-this/), 1. decembra 2026
