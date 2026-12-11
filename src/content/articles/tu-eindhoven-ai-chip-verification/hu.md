---
title: "Az Eindhoveni Műszaki Egyetem MI-ügynökei három óra alatt ellenőriznek újra egy teljes neuromorf chiptervet"
description: "A kutatók a saját Spike-1 klaszterükön futó, nyílt súlyú modellekkel terveztek és ellenőriztek egy agyműködést utánzó RISC-V chipet. A gyártásra küldés 2027 elején jön."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Szilíciumszelet szivárványos tükröződéssel"
coverCredit: "Fotó: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-hírek, hardver, mesterséges intelligencia]
date: 2026-12-11 07:15
image: /articles/tu-eindhoven-ai-chip-verification/share-hu.jpg
---

A holland Eindhoveni Műszaki Egyetem (TU/e) kutatói egy teljes, az agy működését utánzó chipet terveztek meg úgy, hogy minden lépésnél MI-ügynökök segítettek, a logikai leírástól a gyárthatósági ellenőrzésekig. Minden tervmódosítás után az ügynökök kevesebb mint három óra alatt újraellenőrzik a teljes chipet, ami az egyetem szerint egy szakembernek jellemzően hónapokig tart. A TU/e december 10-én, csütörtökön jelentette be az eredményt, a Wccftech még aznap beszámolt róla.

Az ügynökök a TU/e saját MI-szuperszámítógépén, a Spike-1-en futottak, kereskedelmi felhőszolgáltatások helyett nyílt súlyú modellekkel. Így az érzékeny tervadatok nem hagyták el az egyetem környezetét. A projektet Federico Corradi, a TU/e neuromorf számítástechnikai docense vezeti az Eindhoven AI Systems Institute (EAISI) közreműködésével. Az egyetem szerint a munkát jövő héten egy nemzetközi chipkonferencián díjazzák.

## Egy nehezen ellenőrizhető chip

A chip egy RISC-V alapú egylapkás rendszer, amely egy kis RV32I processzormagot egy lapkára integrált, aszinkron, tüskealapú (spiking) neurális hálózati gyorsítóval kombinál, ez egy 64 × 64 × 64-es tüskés csempe. Az IHP 130 nanométeres SG13S gyártástechnológiájára épül, és gyors, alacsony fogyasztású MI-feldolgozásra készült ott, ahol az adat keletkezik, például hangfeldolgozásra, eseményalapú szenzorokhoz és orvosbiológiai jelek figyelésére.

A neuromorf chipek az agyat utánozzák: csak akkor küldenek rövid elektromos impulzusokat, vagyis tüskéket, ha új feldolgozandó adat érkezik. Ettől energiahatékonyabbak a fix órajellel működő chipeknél, de nehezebb őket megtervezni, és különösen nehéz ellenőrizni, mert nincs állandó órajel, amely az időzítést rendezné.

A terv átment a tervezési szabályok ellenőrzésén (DRC) és a layout és kapcsolási rajz összevetésén (LVS), valamint egy három gyártási sarokpontra kiterjedő kapuszintű időzítési szimuláción, amely a sebességet és a megbízhatóságot vizsgálja különböző gyártási körülmények között. A chip még nem készült el fizikailag. A tape-out, vagyis a végleges terv gyártóhoz küldése 2027 elejére várható, utána laboratóriumi tesztek jönnek.

## Mit csinálnak az ügynökök, és mit nem

A TU/e óvatosan fogalmaz az ügynökök szerepéről. Ők végzik a fárasztó, nagy volumenű munkát, például nagyon hosszú szimulációs naplókban keresik meg azt a pontot, ahol egy áramkör hibázik, és egyszerre sok lehetséges javítást tesztelnek. Minden kritikus döntést emberi szakértők hoznak, és a Wccftech is kiemeli, hogy a fontos architekturális döntések embereknél maradnak. Az ügynökök egyelőre nem terveznek jobb chipeket a szakértőknél. Hogy fognak-e, arra Corradi azt mondta: "nyitott kérdés, vagy csak idő kérdése" (an open question, or just a matter of time). A csapat ellenőrzött vizsgálatot tervez annak mérésére, mennyi időt takarít meg valójában az MI-támogatott folyamat.

"A fejlett chipek tervezése egyre inkább a nagy teljesítményű számítási erőforrásokhoz való hozzáféréstől függ" (Designing advanced chips increasingly depends on access to powerful computing resources), mondta Corradi. Wim Nuijten, az EAISI tudományos igazgatója hozzátette: "Ez megmutatja, miért fektettünk be fejlett számítási infrastruktúrába" (This demonstrates why we invested in advanced computing infrastructure).

## A Spike-1 klaszter

A Spike-1 négy NVIDIA DGX B200 rendszerből áll, összesen 32 Blackwell GPU-val. Egy finnországi adatközpontban működik, 2025 óta használják, és a TU/e Supercomputing Center és az EAISI üzemelteti. Az egyetem szerint az elsők között futtat élvonalbeli minőségű nyílt súlyú modelleket saját klaszteren.

A projekt egy szélesebb trendbe illik. A Wccftech a Google AlphaChipjére hivatkozik, amely hónapok helyett órák alatt készít áramköri alaprajzokat, az Nvidiára, amely MI-eszközökkel fejleszti GPU-inak alapvető áramköreit, valamint azokra a hírekre, amelyek szerint az OpenAI saját modelljeivel és a Broadcommal kilenc hónapra rövidítette egy inferenciachip tervezését.

## Mit jelent ez a vállalkozásodnak

A projekt leginkább átvehető része nem maga a chip, hanem a felállás: egy szerény GPU-klaszter nyílt súlyú modellekkel, így a bizalmas tervek soha nem jutnak el külső MI-szolgáltatóhoz. Mérnöki, gyártó vagy más, érzékeny szellemi tulajdonnal dolgozó cégek ugyanígy bevethetnek MI-ügynököket az ismétlődő ellenőrzési és naplóelemzési feladatokra. Érdemes a TU/e óvatosságát is megjegyezni: az időmegtakarítás elég jelentős ahhoz, hogy beszámoljanak róla, de az egyetem előbb rendesen meg akarja mérni, mielőtt többet állítana.

Forrás: [TU Eindhoven](https://www.tue.nl/en/news-and-events/news-overview/10-12-2026-tue-designs-a-complete-brain-inspired-chip-with-ai-agents-on-its-own-supercomputer), [Wccftech](https://wccftech.com/ai-agents-on-eindhoven-universitys-supercomputer-now-verify-a-notoriously-hard-chip-design-in-under-3-hours-smashing-a-job-that-takes-human-specialists-months/)
