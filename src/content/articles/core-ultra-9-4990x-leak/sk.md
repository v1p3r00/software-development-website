---
title: "Nepotvrdený únik: 52-jadrový Intel Core Ultra 9 4990X prekonal v CPU-Z hranicu 1000 bodov"
description: "Uniknuté snímky ukazujú 52 jadier, 288 MB vyrovnávacej pamäte a takt do 5,7 GHz. Intel čip neohlásil a výsledky sa nedajú overiť."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Procesorový modul s rozvádzačom tepla"
coverCredit: "Foto: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-správy, hardware]
date: 2026-12-31 07:24
image: /articles/core-ultra-9-4990x-leak/share-sk.jpg
---

Budúci vrcholný procesor Intelu pre stolové počítače, Core Ultra 9 4990X BFC, má mať 52 jadier a v teste CPU-Z s jedným jadrom viac než 1000 bodov. Vyplýva to z uniknutých snímok obrazovky, ktoré na sieti X zverejnili účty @wxnod a @harukaze5719. Wccftech o nich písal 30. decembra 2026. Intel tento procesor neohlásil. Všetky údaje pochádzajú z únikov a môžu sa zmeniť.

## Uniknuté parametre

Čip patrí do rodiny Nova Lake, ktorú má Intel predávať ako rad Core Ultra 4000. Snímka a predbežná tabuľka na Wccftechu uvádzajú:

- **Jadrá:** 52, z toho 16 výkonných, 32 úsporných a 4 s veľmi nízkou spotrebou
- **Najvyšší takt:** 5,7 GHz
- **Vyrovnávacia pamäť poslednej úrovne:** 288 MB
- **Pätica:** LGA 1954
- **Spotreba:** krátkodobý limit 474 W, základný limit 175 W

Veľká vyrovnávacia pamäť súvisí s konštrukciou čipu. Má spájať dve výpočtové dlaždice, každú so 144 MB. Model Core Ultra 9 4970K s 28 jadrami by mal jednu.

Názov aj počet jadier zodpovedajú staršiemu úniku. TechPowerUp písal 2. decembra o dvoch modeloch s dvojicou dlaždíc, 4990X BFC a 4980X BFC. Podľa Club386 majú 52 a 44 jadier.

## Výsledky testu

V uniknutom meraní CPU-Z dosiahol procesor 1032 bodov s jedným jadrom a 44 908 so všetkými. Wccftech ho porovnáva s čipmi, ktoré sa už predávajú:

- Core i9-14900KS: 949 bodov s jedným jadrom, doterajšie maximum
- Core Ultra 7 270K Plus: 902
- Core Ultra 9 285K: 894
- Ryzen 9 9950X3D2: 858, so všetkými jadrami 17 349

Pred modelom 285K má pri jednom jadre náskok približne 15%. So všetkými jadrami získal uniknutý čip asi 2,6-násobok bodov Ryzenu od AMD, má však aj viac než trojnásobok jadier. Podľa Wccftechu predbehol aj Threadripper 9960X, procesor pre pracovné stanice.

## Prečo treba opatrnosť

Snímka obrazovky sa dá upraviť a skorá vzorka môže bežať s iným nastavením než hotový výrobok. CPU-Z je navyše krátky syntetický test. Neukáže, ako sa počítač správa v hrách, pri strihu videa alebo pri programovaní.

Dôležitá je aj spotreba. Špička 474 W by si vyžiadala silné chladenie a veľký zdroj. Aké chladenie bolo pri teste použité, nevedno.

## Kedy by mohol prísť

Termíny sa rozchádzajú. Účet @jaykihn0, ktorý cituje Wccftech, očakáva čip na veľtrhu Computex 2027. Prvé modely Core Ultra 4000 sa majú ukázať na januárovom veľtrhu CES. Iný článok Wccftechu kladie vrcholný model na koniec roka 2027. Cenu články, ktoré sme čítali, neuvádzajú.

Písali sme aj o staršom úniku menšieho modelu [Core Ultra 9 4950K](/sk/articles/intel-core-ultra-9-4950k-geekbench/).

## Čo to znamená pre vás

Pre tieto čísla nákup neodkladajte. Takýto čip je určený ľuďom, ktorí renderujú video, zostavujú veľké softvérové projekty alebo spúšťajú veľa úloh naraz, a väčšina z nich môže počkať na nezávislé testy. Na hry bude zrejme rozumnejší procesor s menším počtom jadier a nižšou spotrebou.

Zdroj: [Wccftech](https://wccftech.com/leaked-cpu-z-screenshot-confirms-16324-core-configuration-for-flagship-ultra-9-4990x-bfc/), [Wccftech, testy](https://wccftech.com/intel-flagship-nova-lake-core-ultra-9-4990x-bfc-dismantles-ryzen-9-9950x3d2/), [TechPowerUp](https://www.techpowerup.com/355419/leaker-names-intels-dual-tile-nova-lake-s-chips-4990x-bfc-and-4980x-bfc), [Club386](https://club386.com/intel-core-ultra-9-4990x-bfc-4980x-bfc-nova-lake-leak/)
