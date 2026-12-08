---
title: "12 másodperc alatt tervez nyomtatható csontvázat a ScaffoldForge"
description: "A pekingi rehabilitációs kórház kutatói szerint egy GPU-n nagyjából 12 másodperc kell, a topológiaoptimalizálással 8400."
cover: "/images/library/lib-3dp-bioprint/cover.webp"
coverAlt: "Bionyomtató labor, ahol emberi szövetek modelljeit nyomtatják"
coverCredit: "Fotó: National Center for Advancing Translational Sciences / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:3-D_Bioprinting.jpg"
tags: [it-hírek, maker, 3D-nyomtatás, orvostudomány]
date: 2026-10-31 19:45
---

A pekingi Beijing Rehabilitation Hospital (Capital Medical University) kutatói olyan mesterséges intelligenciás modellt készítettek, amely nagyjából 12 másodperc alatt tervez 3D nyomtatható csontvázszerkezetet (scaffoldot), szemben a szokásos módszer több mint két órájával. A ScaffoldForge nevű modellt Yaohua Zhang, Hongyue Zhang és Huaqing Yang írja le a PLOS ONE folyóiratban. A tanulmányról Joseph Caron-Dawe írt a VoxelMattersen 2026. október 31-én.

## Mi az a csontscaffold

Ha egy beteg sérülés, betegség vagy műtét miatt elveszít egy csontszakaszt, a sebészek porózus vázzal tölthetik ki a hiányt, amely megtámasztja a területet, és lehetővé teszi, hogy új csont nőjön bele. A scaffoldokat gyakran 3D nyomtatják, és a belső szerkezetük fontos. Elég erősnek kell lenniük a terhelés viseléséhez, és elég nyitottnak ahhoz, hogy a folyadékok és sejtek átjussanak rajtuk, hasonlóan a természetes szivacsos (trabekuláris) csonthoz.

## Hogyan működik a ScaffoldForge

A ScaffoldForge egy háromdimenziós, feltételes diffúziós modell, a képgenerálásra használt MI-modellek tágabb családjából. Nyolc jellemzőt kap a szivacsos csontról, köztük a csonttérfogat-arányt, a csontgerendák vastagságát és távolságát, az összekapcsoltságot és az áteresztőképességet, és ezekhez illő vázszerkezetet állít elő egy 64 voxeles kockarácson.

A tanítás során egy fizikai alapú büntetés terelte el a modellt az alacsony becsült nyomószilárdságú, nehezen nyomtatható túlnyúlásokat tartalmazó és rossz áteresztőképességű tervektől. A szerzők szerint ezek a büntetések tapasztalati, laza megkötések, nem pedig a fizikát leíró egyenletek.

## A számok

A tanulmány szerint a ScaffoldForge egyetlen GPU-n körülbelül 12 másodperc alatt készít el egy tervet. A topológiaoptimalizálás, a hagyományos mérnöki módszer, 8400 másodpercig (140 percig) tartott, nagyjából 700-szor tovább. A legerősebb MI-alapú összehasonlító modell, a TriTopo-LGDM 340 másodpercet igényelt.

A ScaffoldForge-tervek becsült nyomószilárdsága 56,6 MPa volt, 8,2%-kal több a topológiaoptimalizálásénál és 6,6%-kal több a TriTopo-LGDM-énél. Öt futás alapján a TriTopo-LGDM-hez mért 3,5 MPa-os előny statisztikailag szignifikáns volt (p = 0,043). A topológiaoptimalizálás áteresztőképessége kicsit jobb maradt.

A generált vázak mind a hét vizsgált alakjellemzőben 0,5 szórásnyi eltérésen belül egyeztek a valódi csonttal. A szigorúbb, 0,3-as határt csak kettő teljesítette, amit a szerzők az 50 valódi csontmintából álló kis készletnek tulajdonítanak. A tanítókészlet 2050 vázra bővítése a még nem látott anatómián 0,079-ről 0,058-ra csökkentette a hibát. Egy külön folyamat a betegek CT-felvételeiből kiemeli a csonthiányt, és a generált vázat ehhez igazítja.

## A korlátok

A tanulmány teljes egészében számítógépes. A VoxelMatters szerint egyetlen vázat sem nyomtattak ki és nem teszteltek mechanikailag. A fizikai, biológiai, gyártási és szabályozási validálást a szerzők a későbbi munkára hagyják.

Ez fontos, mert egy szimulációban erősnek tűnő tervnek a nyomtatást, a sterilizálást és az emberi testet is ki kell bírnia. Ha a későbbi tesztek megerősítik az eredményeket, a másodpercekben mérhető tervezési idő sokkal gyakorlatiasabbá teheti a betegre szabott vázakat a kórházi gyakorlatban.

Erről írt még a [PLOS ONE](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0361041).

Forrás: [VoxelMatters](https://www.voxelmatters.com/beijing-rehabilitation-hospital-researchers-cut-bone-scaffold-design-time-to-12-seconds/), 2026. október 31.
