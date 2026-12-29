---
title: "Nagyjából 2 billió paraméteres Nemotron-modellen dolgozik az Nvidia egy kutatója szerint"
description: "George Grigorev szerint a csúcsmodell 2027-ben érkezik, és egyszerre körülbelül 100 milliárd paramétert használ. Hivatalos bejelentés még nincs."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Szerversorok egy egyetemi adatközpontban"
coverCredit: "Fotó: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-hírek, ai, nvidia]
date: 2026-12-29 07:29
image: /articles/nvidia-nemotron-2-trillion/share-hu.jpg
---

Körülbelül 2 billió paraméteres AI-modellt fejleszt az Nvidia, mondta George Grigorev, a cég modellek betanításával foglalkozó kutatója. A kijelentés egy MTS Markets-interjúban hangzott el, a Wccftech december 28-án írt róla. A modell a jövő év későbbi részében, vagyis 2027-ben jelenhet meg.

A paraméterek azok a számok, amelyeket a modell a tanítás során beállít. Ha több van belőlük, több tudás fér beléjük, de több memória és számítási teljesítmény is kell hozzájuk. A magyar billió ezermilliárdot jelent, ez az angol trillion.

## Egyszerre csak egy része dolgozik

Grigorev nagyjából kétbillió paraméterről beszélt, amelyből 100 milliárd aktív. A teljes szám tehát közelítő érték, az aktív rész pedig egy-egy token, vagyis egy kis szövegdarab feldolgozásához kell.

Ezt a felépítést szakértők keverékének (mixture of experts) hívják. A modell sok specializált részből áll, és lépésenként csak néhányat kapcsol be. Így olcsóbb kiszámolni egy választ, mint ha mindig a teljes modell dolgozna. A memóriában viszont az összes paraméternek el kell férnie.

A méretet egy saját, durva számítás is érzékelteti. Ha minden paramétert fél bájtra tömörítenek, a 2 billió akkor is körülbelül 1 terabájt. Ez sem egy átlagos PC-be, sem egyetlen videokártyába nem fér bele.

## Hatszoros sebességet ígérnek

Grigorev hatszoros gyorsulást említett. A cikkből nem derül ki, mihez képest, ezért a szám egyelőre keveset mond. A kutató szerint az Nvidia a sebességre és arra összpontosít, hogy minél több szöveget lehessen feldolgozni a Vera Rubinon, a cég új adatközponti platformján.

## Kisebb változat az asztalra

Készül egy helyben futtatható, kisebb modell is. Grigorev szerint ehhez kivághatják a ritkán használt szakértőket. A célgép a DGX Spark, az Nvidia AI-fejlesztőknek szánt kis számítógépe. A Wccftech szerint ez a munka még az elején jár. A kisebb modell mérete nem ismert.

## Amit nem tudunk

A hír egyetlen interjún alapul. Nincs mögötte hivatalos Nvidia-közlemény, pontos dátum, teszteredmény, ár vagy licencfeltétel. Egy készülő modell tervei még változhatnak.

A cikkből az sem világos, hogyan kapcsolódik ez a modell a [Nemotron 4-hez](/hu/articles/nvidia-nemotron-4-open-models/), a decemberben bemutatott nyílt modellcsaládhoz. Annak első tagja, a Nemotron 4 Super 2027 elején várható.

## Mit jelent ez a vállalkozásodnak

Egyelőre nincs mit megvenni, és dönteni sem kell semmiről. Ekkora modell adatközpontban fut, így a legtöbb cég legfeljebb felhőszolgáltatáson keresztül használná.

A kisebb változat hasznosabb lehet, mert a saját gépen futó modellnél a dokumentumok a cégen belül maradnak. Ha ez érdekel, próbálj ki egy már elérhető nyílt modellt valódi feladaton, például a beérkező levelek szétválogatásán. Megtudod, milyen minőségre van szükséged, és később könnyebben megítéled az új modelleket.

Forrás: [Wccftech](https://wccftech.com/nvidia-2t-parameter-nemotron-model-2027-launch/)
