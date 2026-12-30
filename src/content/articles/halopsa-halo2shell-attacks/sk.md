---
title: "Útočníci zneužívajú chybu Halo2Shell na serveroch HaloPSA, ktoré používajú IT firmy"
description: "Halo svoj cloud už opravilo, vlastné servery s HaloPSA potrebujú verziu 2.250.115 alebo 2.264.9. Aktualizácia útočníka, ktorý je už vnútri, neodstráni."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, security, software]
date: 2026-12-30 07:37
image: /articles/halopsa-halo2shell-attacks/share-sk.jpg
---

Útočníci zneužívajú kritickú chybu Halo2Shell na neaktualizovaných serveroch HaloPSA. Výrobca softvéru, firma Halo, to potvrdil 28. decembra 2026. HaloPSA používajú dodávatelia IT služieb a firemné IT tímy na požiadavky podpory, fakturáciu a komunikáciu s klientmi. Cudzí človek môže cez chybu bez prihlásenia získať práva správcu a potom ovládnuť celý server s Windows.

## Koho sa to týka

Ohrození sú zákazníci, ktorí majú HaloPSA na vlastných serveroch. Cloudové inštalácie sú podľa Halo všetky opravené a známky napadnutia na nich firma nenašla.

Bezpečnostná firma Huntress uvádza, že do 28. decembra bola zasiahnutá najmenej jedna organizácia. Aktualizáciu ešte nemala nainštalovanú a útok sa podarilo zastaviť skôr, než pokročil. Podľa BleepingComputer zaznamenal Huntress viac než 220 útočných požiadaviek z troch IP adries.

Úspešný útok môže odhaliť údaje zákazníkov, heslá a kľúče API. Ohrozené sú aj prihlasovacie údaje pripojených služieb, napríklad Microsoft 365 a nástrojov na vzdialenú správu. Útok na jedného dodávateľa IT sa preto môže dotknúť mnohých jeho klientov.

## Ako reagovalo Halo

Podrobnosti a funkčný útočný kód sú na internete od 27. decembra. Zverejnenie sa pripisuje menu Sean Bales, ide o nezávislý bezpečnostný výskum. Halo podľa BleepingComputer reagovalo v priebehu niekoľkých hodín:

- 27. december, 20:35 UTC: kód je na internete. Asi o hodinu Halo zapína prvé filtre.
- 22:37 UTC: firma z opatrnosti odpája všetkých cloudových zákazníkov v šiestich regiónoch.
- 28. december, 6:25 UTC: všetky cloudové inštalácie sú opravené a opäť bežia.
- 28. december popoludní: Halo potvrdzuje útoky na servery v správe zákazníkov.

Chyba zatiaľ nemá číslo CVE, takže ju nástroje, ktoré sa o tieto čísla opierajú, nemusia odhaliť.

## Ako chybu opraviť

Opravené verzie sú 2.250.115 (stabilná) a 2.264.9 (beta). Halo dôrazne odporúča vlastný server do inštalácie opravy odpojiť. Ešte predtým si uložte záznamy a zálohu databázy, môžete ich potrebovať ako dôkaz.

Firma zároveň upozorňuje, že aktualizácia neodstráni útočníka, ktorý sa už dostal dnu. Ukradnuté kľúče API, zmenené heslá a zanechané účty Windows môžu fungovať aj po nej. Skontrolovať treba každý vlastný server bez ohľadu na to, kedy opravu dostal. V aktivite od 27. decembra hľadajte:

- kľúče API a účty správcov, ktoré nevytvoril nikto z vášho tímu
- nové účty Windows, služby alebo naplánované úlohy
- súbor web.config v priečinku SentItems
- nezvyčajné programy spustené webovým serverom

Halo tiež radí overiť, že účet SQL Servera, ktorý HaloPSA používa, nemá najvyššiu rolu sysadmin. Pri podozrení na prienik počítač izolujte, záznamy uchovajte a obráťte sa na podporu Halo.

## Čo to znamená pre vašu firmu

Aj keď ste o HaloPSA nikdy nepočuli, môže ho používať váš dodávateľ IT. Pošlite mu krátky e-mail a žiadajte písomnú odpoveď na tri veci: či ho prevádzkuje na vlastnom serveri, kedy ho aktualizoval a či hľadal stopy prieniku.

Ak vás odpoveď neupokojí, vymeňte heslá a kľúče API, ktoré má dodávateľ uložené. Začnite správcovskými účtami Microsoft 365 a vzdialeným prístupom. Prístupy, ktoré už dodávateľ nepotrebuje, zrušte a pri ostatných zapnite viacfaktorové prihlásenie.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/halo-confirms-hackers-are-exploiting.html), [BleepingComputer](https://www.bleepingcomputer.com/news/security/halopsa-urges-self-hosted-users-to-go-offline-amid-zero-day-attacks/)
