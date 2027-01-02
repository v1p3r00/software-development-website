---
title: "Nepotvrdené: ovládač AMD naznačuje karty RDNA 5 až so 192 výpočtovými jednotkami"
description: "Limit v ovládači Adrenalin 26.12.1 by umožnil trojnásobok jednotiek oproti RX 9070 XT. Ide iba o softvérový strop a AMD nič nepotvrdila."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Grafická karta pre stolový počítač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-správy, hardware]
date: 2027-01-02 07:28
image: /articles/amd-rdna-5-192-compute-units/share-sk.jpg
---

Najnovší grafický ovládač AMD pre Windows zrejme počíta s čipom novej generácie, ktorý by mal až 192 výpočtových jednotiek. To je trikrát viac ako v karte Radeon RX 9070 XT. Tom's Hardware a Wccftech o tom informujú 1. januára na základe zistení, ktoré zverejňuje Tomasz Gawroński, známy únikmi o hardvéri. AMD informáciu nepotvrdila.

Nález sa týka balíka Adrenalin 26.12.1. Jeho ovládač jadra údajne povoľuje 12 shader engine pre grafické čipy s označením GFX13, čo je pravdepodobne interný názov RDNA 5. Pri súčasnej generácii RDNA 4 je limit šesť.

## Odkiaľ pochádza číslo 192

Číslo je výsledkom výpočtu a v ovládači nie je uvedené ako produkt. V RDNA 4 má jeden shader engine dve polia a každé najviac osem výpočtových jednotiek. To je 16 jednotiek na jeden blok.

- **Radeon RX 9070 XT:** 4 bloky, 64 výpočtových jednotiek
- **Limit RDNA 4 v ovládači:** 6 blokov, 96 jednotiek
- **Limit RDNA 5 v ovládači pre Windows:** 12 blokov, 192 jednotiek
- **Limit RDNA 5 v kóde pre Linux:** 8 blokov, 128 jednotiek

Zoznam zároveň ukazuje, prečo treba byť opatrný. Ovládač pre RDNA 4 povoľuje šesť blokov, no AMD takú kartu nikdy nepredávala. Tom's Hardware to zhŕňa slovami: „Toto je maximálny limit ovládača, nie potvrdený produkt.“

Nevie sa ani to, či RDNA 5 zachová rovnaké vnútorné usporiadanie. Ak AMD zmení počet jednotiek v jednom bloku, výpočet prestane platiť. Otvorené zostáva aj to, prečo sa ovládače pre Windows a Linux líšia.

## Čo ešte únik obsahuje

Názvy viacerých čipov kolujú už dlhšie. Najväčší sa má volať AT0, podľa Tom's Hardware však po ňom v ovládači niet stopy. Menšie čipy majú označenia AT1, AT2 a AT3.

Pri AT2 hovorí Wccftech o najmenej 17 variantoch so 44, 48 a najviac 64 výpočtovými jednotkami. Takéto záznamy často zahŕňajú stolové karty, notebooky aj pracovné stanice a nie všetky sa dostanú do predaja.

Únik spomína aj integrovanú grafiku budúcich procesorov Medusa. Najsilnejšia verzia má mať 8 výpočtových jednotiek, zatiaľ čo niektoré súčasné čipy Ryzen AI ich majú až 16. Časť rozdielu môžu podľa Wccftech vyrovnať vyššie takty a rýchlejšia pamäť.

## Výkon a termín

Trojnásobok výpočtových jednotiek neznamená trojnásobok snímok za sekundu. Rýchlosť závisí aj od taktu, pamäte a spotreby. Tom's Hardware považuje čip so 192 jednotkami za uskutočniteľný a na papieri by podľa neho mohol dosiahnuť úroveň GeForce RTX 5090. Táto karta je v testoch webu v rozlíšení 4K približne o 86 % rýchlejšia ako RX 9070 XT. Ide o odhad, kartu RDNA 5 ešte nikto netestoval.

Neistý je aj termín. Výrobcovia kariet na vlaňajšom Computexe očakávali druhú polovicu roka 2027, iné odhady hovoria o začiatku roka 2028. AMD zverejnila prvé úpravy GFX13 pre Linux v novembri a odvtedy sme písali aj o [príprave RDNA 5 v Linuxe 7.5](/sk/articles/amd-rdna5-linux-7-5/).

Viac sa podľa Wccftech môže ukázať okolo veľtrhu CES 2027. AMD tam predstavenie RDNA 5 nesľúbila.

## Čo to znamená pre vás

Pre tento únik nákup neodkladajte. Ak grafickú kartu potrebujete teraz, vyberajte podľa aktuálnych testov a cien, lebo nová generácia môže prísť až o rok alebo neskôr. Karta so 192 jednotkami by navyše bola pravdepodobne drahá a mohla by byť určená pre pracovné stanice.

Ak vám súčasná karta stačí, čakanie nič nestojí. Užitočné informácie prinesú až oficiálne parametre a nezávislé testy.

Zdroj: [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/amds-next-gen-rdna-5-gpus-could-pack-3x-the-compute-units-of-the-flagship-rx-9070-xt-latest-adrenalin-driver-reportedly-leaves-room-for-up-to-192), [Wccftech](https://wccftech.com/amds-next-gen-rdna-5-gpus-medusa-igpus-spotted-up-to-192-cus/)
