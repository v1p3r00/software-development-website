---
title: "Dobrovoľný program Intelu na zber údajov vraj zapíše na SSD 11,5 GB denne"
description: "Zápisy odhalil používateľ Redditu pri programe Intel Computing Improvement Program. Dá sa odinštalovať a Intel sa zatiaľ nevyjadril."
cover: "/images/library/lib-hw-ssd/cover.webp"
coverAlt: "2,5-palcový disk SSD SATA"
coverCredit: "Foto: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Samsung_870_QVO_8TB_SATA_2,5_Zoll_Internes_Solid_State_Drive_(SSD)_(MZ-77Q8T0BW)_20211008_SSD023_corr.png"
tags: [it-správy, hardware, software]
date: 2026-12-30 07:30
image: /articles/intel-telemetry-ssd-writes/share-sk.jpg
---

Dobrovoľný program Intelu, ktorý zbiera údaje o používaní počítača, zapísal za 24 hodín na SSD notebooku 11,5 GB. Vyplýva to z merania jedného používateľa Redditu, o ktorom 29. decembra 2026 informoval web Wccftech. Program sa volá Intel Computing Improvement Program, skrátene CIP. Intel sa do vydania článku oficiálne nevyjadril.

Používateľ s prezývkou R8Z3RX vyvíja WearWarden, nástroj s otvoreným kódom, ktorý sleduje, koľko údajov programy zapisujú na disk.

## Čo sa meralo

Prvým testovacím počítačom bol Framework Laptop 13 Pro s procesorom Core Ultra X7 358H a 2 TB diskom Crucial P3. Sledovanie udalostí vo Windows zaznamenalo za deň 11,5 GB zápisov od jediného procesu Intelu, `esrv_svc.exe`.

Väčšina smerovala do malých súborov. Do databázy s veľkosťou 96,9 MB sa zapísalo 7,98 GB a do ďalšej so 45,4 MB najmenej 2,81 GB. Vo virtuálnom počítači bez pripojenia, ktorý bol väčšinou nečinný, pripadlo 2,32 GB na databázu s veľkosťou 28,8 MB.

Testovala sa verzia 2.4.11261, ktorú Intel vydal 1. decembra 2026.

## Pravdepodobná príčina

Podľa analýzy program ukladá množstvo drobných meraní po jednom a databáza zakaždým prepíše celý blok s veľkosťou 4 KB. Keď sa tie isté záznamy uložili naraz raz za minútu, objem klesol z 2 315 MB na 68 MB, teda o 97 percent. Intel toto vysvetlenie nepotvrdil.

Treba počítať aj s ďalším obmedzením. Čísla ukazujú, koľko Windows zapísal do súborov, a to sa nemusí rovnať skutočnému opotrebeniu pamäťových čipov. Navyše pochádzajú od jedného človeka a z dvoch systémov.

## Aké je to vážne

Týmto tempom by sa za rok zapísalo približne 4,2 TB. Podľa Wccftech to samo osebe životnosť väčšiny moderných SSD pravdepodobne výrazne neskráti. Web však považuje väčšinu zápisov za zbytočnú, najmä keď disky zdraželi. Podobné hlásenia sa nedávno týkali aj ovládačov AMD a Nvidia.

## Čo program zbiera

Podľa stránky podpory Intelu CIP zaznamenáva používanie softvéru, údaje o hardvéri a systéme a kategórie navštívených webov. Presné adresy stránok, mená ani e-maily podľa Intelu nezbiera. Údaje môže uchovávať až sedem rokov. Nič sa nezbiera, kým na výzve nekliknete na súhlas. Výzva sa môže objaviť aj pri nástroji Intel Driver & Support Assistant.

## Čo to znamená pre vašu firmu

Overte si, či program na vašich počítačoch nie je. V nastaveniach Windows otvorte zoznam nainštalovaných aplikácií a hľadajte Intel Computing Improvement Program. Môžete ho tam odinštalovať a ovládače Intelu zostanú na mieste. Ak chcete zápisy vidieť sami, spustite `resmon`, otvorte kartu Disk a zoraďte procesy podľa rýchlosti zápisu.

Na firemných počítačoch je tu aj druhý dôvod. Nástroj, ktorý zaznamenáva používanie aplikácií a kategórie webov, má bežať len po vedomom rozhodnutí. Nemal by zostať v počítači preto, že niekto pri aktualizácii ovládača klikol na súhlas.

Zdroj: [Wccftech](https://wccftech.com/after-amd-and-nvidia-intels-optional-telemetry-software-is-reportedly-writing-11-5-gb-of-data-to-ssds-every-day/), [Intel](https://intel.com/content/www/us/en/support/topics/idsa-cip.html)
