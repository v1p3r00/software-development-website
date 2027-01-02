---
title: "Hračkársky telefón z Amazonu ukrýva program na posielanie SMS, tvrdí nezávislá analýza"
description: "Kód by serveru hlásil ID karty SIM a na pokyn posielal správy. Hračka nemá slot na SIM ani anténu a nič nenasvedčuje tomu, že niečo odoslala."
cover: "/images/library/lib-maker-solder/cover.webp"
coverAlt: "Elektronický pracovný stôl so spájkovacou stanicou"
coverCredit: "Foto: Windell Oskay from Sunnyvale, CA, USA / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg"
tags: [it-správy, reverse-engineering, gadgets]
date: 2027-01-02 07:31
image: /articles/toy-phone-hidden-texting-program/share-sk.jpg
---

Detský telefón kúpený na Amazone obsahuje skrytý program, ktorý má kontaktovať server a na jeho príkaz posielať správy SMS. Uvádza to Aaddrick Williams v článku na blogu aaddrick.com z 31. decembra 2026. Samotná hračka nemá slot na kartu SIM ani anténu a analýza nenašla dôkaz, že by sa niekedy pripojila k sieti alebo niečo odoslala.

Ide o zistenia jedného človeka, ktoré vznikli s pomocou modelu AI Claude. Iné laboratórium ich zatiaľ nepotvrdilo a podľa článku dotknuté firmy neboli oslovené.

## Čo by program robil

Hračka sa predáva ako „Kids Toys Smartphone“, model PH05. Obsahuje 24 hier a aplikácií a niekoľko detských piesní. Vnútri je čip MediaTek MT2503C určený pre jednoduché mobilné telefóny. Aj softvér pochádza zo sveta telefónov.

Celý firmvér s veľkosťou 16 MB sa podarilo získať úpravou jednej z hier, ktorá potom obsah pamäte zapísala na kartu. V kóde boli dva zamaskované názvy serverov a program s týmito krokmi:

- počká, kým je zariadenie zapnuté spolu 20 dní
- ak je vložená karta SIM, každých 10 hodín kontaktuje server
- nahlási identifikačné číslo SIM, sieť a verziu softvéru
- prijíma príkazy vrátane SMS, ktorej číslo aj text určí server

Program je podľa článku napísaný tak, aby „hlásil serveru identifikačné číslo karty SIM a posielal správy, o ktoré server požiada“. Počítadlo v tejto hračke ukazovalo približne deväť dní, čakacia lehota teda ešte neuplynula.

## Aké silné sú dôkazy

Správanie programu sa ukázalo v emulátore, teda v simulácii telefónu na počítači. Kartu SIM a sieť v nej zastupovali náhrady. Bez simulovanej SIM sa program počas 60 simulovaných dní ani raz nepokúsil pripojiť.

Príkaz na SMS v emulátore fungoval, text však zostal prázdny, pravdepodobne pre chybu v kóde. Príkaz na inštaláciu softvéru alebo zmenu firmvéru v programe nie je.

Nevie sa, kto kód napísal a kto ho do zariadenia vložil. Článok neprináša dôkaz, že by o ňom vedel Amazon, značky KOKODI a UCIDCI alebo výrobcovia telefónov. Možným vysvetlením je, že výrobca hračky znova použil hotový telefónny softvér, dokázané to však nie je.

## Podobný kód v skutočných telefónoch

Vážnejšia je časť o zariadeniach, ktoré slot na SIM majú. Analýza prešla 32 súborov s firmvérom z verejného archívu jednoduchých telefónov a v šiestich našla oba názvy serverov. Patria piatim modelom: BLU Z213, Symphony B69, GoTech S631, GoTech C3310 a falošnému telefónu „Nokia 2660 Flip“.

Verzie BLU, Symphony a GoTech program v emulátore spustili. Vo falošnej Nokii je funkcia na odosielanie prázdna. Niektoré verzie obsahujú aj pravidlá na skrývanie alebo čítanie prichádzajúcich SMS vrátane krátkych prihlasovacích kódov.

Súbory pochádzajú z archívu a neboli overené u výrobcov. Vzorka bola vybraná ručne, takže šesť z 32 nehovorí nič o tom, aký je kód rozšírený.

Doménu singcong.com si pri tejto analýze Aaddrick Williams aj registruje, aby ju neprevzal niekto iný, a server k nej nepripája. Podľa odhadu Cloudflare prišlo za prvých 17 hodín približne 36 500 dopytov na príslušný názov servera. Naznačuje to, že niektoré zariadenia ho môžu stále hľadať, ich počet však z toho nevyplýva.

## Čo to znamená pre vás

Ak máte túto hračku doma, článok nedáva dôvod na paniku. Bez slotu na SIM a antény nemôže poslať SMS. Podľa článku zostáva hračka dieťaťu aj po tejto analýze.

Ak vy alebo starší príbuzný používate niektorý z uvedených telefónov, skontrolujte na faktúre prémiové SMS. Požiadajte operátora o ich zablokovanie a na tento telefón neprijímajte prihlasovacie kódy.

Poučiť sa môžu aj dovozcovia a obchody. V lacnej elektronike často beží softvér, ktorý predajca nikdy neskúmal. Skôr než na škatuľu dáte vlastnú značku, opýtajte sa dodávateľa, odkiaľ firmvér pochádza.

Zdroj: [aaddrick.com](https://aaddrick.com/blog/a-toy-phone-that-knows-how-to-phone-home)
