---
title: "Uber po troch rokoch dokončil presun 750 petabajtov údajov do Google Cloud"
description: "Sedem zón dátových centier a 1,5 milióna jadier procesorov presunul bez zastavenia prevádzky. Asi 99 % úloh prešlo bez zásahu ich vlastníkov."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rady serverov v univerzitnom dátovom centre"
coverCredit: "Foto: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-správy, cloud, devops]
date: 2027-01-02 07:07
image: /articles/uber-data-lake-cloud-migration/share-sk.jpg
---

Uber presunul celé svoje dátové jazero na dávkové spracovanie, približne 750 petabajtov, z vlastných dátových centier do Google Cloud. Migrácia trvala asi tri roky a v novembri 2026 dosiahla 100 %, píše firma na svojom technickom blogu. InfoQ o projekte informoval 30. decembra.

Dátové jazero je centrálne úložisko surových údajov, z ktorého čerpajú analytici a automatické úlohy. V Uberi bežalo na technológii Apache Hadoop v siedmich zónach vlastných dátových centier a využívalo 1,5 milióna jadier procesorov. Prevádzka počas celého presunu fungovala.

## Prečo to nešlo naraz

Uber uvádza štyri obmedzenia:

- každú zónu bolo treba pred vypnutím úplne vyprázdniť
- rozpočet na kapacitu v cloude bol pevný
- sieť medzi starým a novým prostredím mala obmedzenú priepustnosť
- prevádzka sa nesmela zastaviť a údaje mohli meškať len obmedzený čas

Obyčajné kopírovanie preto nestačilo. Autori opisujú projekt skôr ako trojročné cvičenie v tom, ako prevádzkovať dve dátové jazerá ako jedno.

## Dve jazerá, ktoré vyzerajú ako jedno

Uber na to vytvoril systém s názvom Cloudlake. Úlohy si pýtajú tabuľku podľa mena a nepotrebujú vedieť, kde je uložená.

Najdôležitejšie pravidlo znie, že každý súbor údajov sa dá v jednej chvíli zapisovať len na jednom mieste. Inde je zápis zablokovaný. Nemôžu tak vzniknúť dve rôzne verzie tých istých údajov.

Vybrané údaje držal Uber na oboch stranách. Na vrchole začiatkom roka 2025 existovalo v oboch prostrediach 54 % údajov. V druhom štvrťroku 2026 bolo už viac než 85 % iba v cloude.

Samostatná služba meria, o koľko jednotlivé kópie meškajú, a dopyty posiela tam, kde sú údaje dostatočne čerstvé. Plánované úlohy čakajú, kým sú ich vstupy pripravené, alebo kým uplynie stanovený limit.

## Staré cesty, nové úložisko

Súborový systém Hadoopu a Google Cloud Storage fungujú odlišne a mnohé staršie úlohy mali adresy úložiska zapísané priamo v kóde. Uber vytvoril prekladovú vrstvu, ktorá staré cesty mení na nové počas behu úlohy.

Súvisiace úlohy sa sťahovali spoločne. Systém najprv urobil skúšobný beh, potom skopíroval údaje, medzi dvoma plánovanými spusteniami úlohy pozastavil a odovzdal právo zápisu. Pri chybe sa vrátil do predchádzajúceho stavu.

Asi 99 % úloh podľa Uberu prešlo bez akejkoľvek zmeny zo strany vlastníkov. V deviatich prípadoch z desiatich meškali kópie menej než dve minúty.

## Čo zostáva otvorené

Príspevok Uberu sa sústreďuje na technickú stránku. InfoQ cituje čitateľov, ktorých zaujíma, či presun naozaj šetrí peniaze. Podľa jedného z nich museli byť vlastné dátové centrá lacnejšie. V zhrnutiach, z ktorých vychádzame, údaje o nákladoch nie sú. Uber sľubuje ďalšie články o jednotlivých častiach systému.

Všetky výsledky uvádza samotný Uber a nikto nezávislý ich neoveril.

## Čo to znamená pre vašu firmu

Málokto má 750 petabajtov, rovnaké problémy sa však objavia, aj keď malá firma sťahuje databázu, e-shop alebo súborový server.

- **Určte, ktorý systém je rozhodujúci.** Konkrétne údaje by sa v jednej chvíli mali dať meniť iba na jednom mieste.
- **Presúvajte po skupinách.** Programy, ktoré pracujú s rovnakými údajmi, presuňte spolu.
- **Urobte skúšku a nechajte si cestu späť.** Vopred si napíšte, kedy presun zastavíte a vrátite sa k starému systému.
- **Rátajte s dvojitými nákladmi.** Počas prechodu platíte za staré aj nové prostredie.
- **Ak môžete, prevádzku zastavte.** InfoQ cituje článok z platformy Medium, podľa ktorého sa oplatí prevádzkovať dva systémy ako jeden len vtedy, keď zastaviť nemôžete. Pre mnohé malé firmy je plánovaná víkendová odstávka lacnejšia a bezpečnejšia.

Zdroj: [Uber](https://www.uber.com/us/en/blog/uber-data-lake/), [InfoQ](https://www.infoq.com/news/2026/12/uber-data-lake-migration/)
