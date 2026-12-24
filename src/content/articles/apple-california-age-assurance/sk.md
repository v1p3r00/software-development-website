---
title: "Apple od 1. januára overuje vek pri nových účtoch v Kalifornii, Alabama zatiaľ čaká"
description: "Od 1. januára 2027 musí v Kalifornii rodič potvrdiť vek osôb do 18 rokov pri novom účte Apple. Zavedenie v Alabame firma zatiaľ pozastavila."
cover: "/images/library/lib-regulation-court-2/cover.webp"
coverAlt: "Súdna sieň s dreveným obložením"
coverCredit: "Foto: Brandonrush / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Boone_County_Courthouse_Courtroom.jpg"
tags: [it-správy, apple, regulation]
date: 2026-12-24 07:09
image: /articles/apple-california-age-assurance/share-sk.jpg
---

Od 1. januára 2027 bude musieť v Kalifornii rodič alebo zákonný zástupca potvrdiť vek každého, kto si vytvára účet Apple a nemá 18 rokov. Apple vysvetľuje zmenu vývojárom, informoval 23. decembra web 9to5Mac. Podobné pravidlá v Alabame mali začať platiť v rovnaký deň, ich zavedenie však firma pozastavila.

## Čo sa mení v Kalifornii

Pravidlo sa týka účtov vytvorených 1. januára alebo neskôr. Pri nich vývojári aplikácií automaticky dostanú vekovú kategóriu používateľa. Údaj im odovzdá programové rozhranie (API) od Applu s názvom Declared Age Range.

Nové správanie vyžaduje aspoň iOS 27.3, iPadOS 27.3 alebo macOS 27.3.

## Prečo Alabama čaká

Alabamský zákon HB161 nadobúda účinnosť tiež 1. januára. Podľa Applu sa však vykonávacie pravidlá ešte len pripravujú a môžu ovplyvniť, čo budú musieť firmy splniť. Plánované zavedenie preto zatiaľ zastavil.

Podobná situácia už nastala. O rok skôr Apple po rozhodnutí súdu pozastavil zmeny v Texase a v júni ich napokon zaviedol. Aj prestávka v Alabame teda môže byť dočasná, nový termín však firma neuvádza.

Ďalšie na zozname sú Indonézia a Spojené arabské emiráty. Požiadavky pre obe krajiny majú podľa Applu prísť čoskoro, dátumy zatiaľ chýbajú.

## Čo musia urobiť vývojári

Stránka podpory Applu necháva väčšinu práce na vývojároch. Hlavné body sú tieto:

- Kde to vyžaduje zákon, aplikácia musí overiť vek používateľa cez Declared Age Range API.
- Vlastné vekové obmedzenia aplikácie Apple nevynucuje, zodpovedá za ne vývojár.
- Hodnotenie 18+ nezbavuje povinnosti použiť API tam, kde je predpísané.
- Pri významnej aktualizácii môže dieťa potrebovať súhlas rodiča. Čo je významné, posudzuje vývojár podľa platného práva.
- Ak rodič súhlas odvolá, Apple aplikáciu nedovolí spustiť.

Apple zároveň odporúča poradiť sa o vlastných povinnostiach s právnikom. Pravidlá sa dajú vyskúšať v testovacom prostredí Sandbox vrátane vekových rozsahov, obmedzení podľa polohy a odvolaného súhlasu.

Mimo oblastí s takýmito zákonmi vidí aplikácia vekový rozsah len vtedy, keď sa ho používateľ rozhodne zdieľať.

## Čo to znamená pre vašu firmu

Ak je vaša aplikácia dostupná iba v Európe, toto oznámenie pre vás zatiaľ nič nemení. Ak sa dá stiahnuť aj v USA, pred 1. januárom si overte tri veci:

- či je dostupná v Kalifornii a má obsah alebo funkcie obmedzené vekom,
- či už používa Declared Age Range API a čo urobí, keď vek nedostane,
- či správne reaguje na odvolaný súhlas rodiča.

Zbierajte len údaje o veku, ktoré naozaj potrebujete. Aj veková kategória je osobným údajom dieťaťa, preto v zásadách ochrany súkromia uveďte, na čo ju používate.

Zdroje: [9to5Mac](https://9to5mac.com/2026/12/23/apple-details-age-assurance-requirements-for-california-alabama-rollout-paused/), [Apple Developer](https://developer.apple.com/support/age-assurance)
