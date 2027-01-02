---
title: "Egyetlen RTX 5090 memóriájába fér a 95 milliárd paraméteres AI-modell a ZeroLattice-szel"
description: "A fejlesztők másodpercenként több mint 320 tokent mértek. Egy másik projekt 482 milliárd paraméteres videomodellt futtat ugyanezen a kártyán, SSD-ről."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, ai, hardware]
date: 2027-01-02 07:25
image: /articles/zerolattice-95b-model-rtx-5090/share-hu.jpg
---

Két független projekt is megmutatta, hogyan futhat óriási AI-modell egyetlen Nvidia GeForce RTX 5090-en, vagyis egy 32 GB memóriás, otthoni gépbe szánt kártyán. A ZeroLattice teljes egészében a kártyára zsúfol egy 95 milliárd paraméteres Mistral nyelvi modellt. A 482 milliárd paraméteres MAGI-2 videomodell viszont darabonként érkezik az SSD-ről. A Wccftech 2027. január 1-jén hasonlította össze őket.

Az itt szereplő sebességeket maguk a fejlesztők mérték. Független ellenőrzés még nem volt.

## Miért a memória a szűk keresztmetszet

A modell paraméterei olyan számok, amelyeknek számolás közben elérhetőnek kell lenniük. A videómemória nagyon gyors, de kevés van belőle. Ha a modell egy része a rendszermemóriában vagy a meghajtón marad, a kártya az idő nagy részében várakozik.

Ezen segít a kvantálás, amely kevesebb biten tárol minden számot, kicsit úgy, mint amikor egy fotót kisebb és durvább változatban mentesz el. A modell zsugorodik, a válaszai viszont pontatlanabbak lehetnek.

## ZeroLattice: minden a kártyán

Az Encodex programja, a ZeroLattice kifejezetten erre az egy feladatra készült. A modell szokásos 4 bites változatának nagyjából 58 GB kell. A ZeroLattice a különböző részeket eltérő pontossággal tárolja, és így körülbelül 27 GB-ra csökkenti a méretet. A közölt sebességek RTX 5090-en:

- a kártya memóriájába be nem férő 4 bites modell: másodpercenként 3,28 token
- erősen tömörített modell a népszerű llama.cpp programban: 203 token
- ZeroLattice: 320-333 token

A token egy szó vagy annak egy darabja, ez tehát jóval gyorsabb annál, mint ahogy bárki olvas. A modell felépítése is segít. Sok specializált részből áll, és egy-egy tokenen csak körülbelül 6,7 milliárd paraméter dolgozik.

A ZeroLattice nagyjából kétmillió token hosszú szöveget is képes egyszerre kezelni, ilyenkor 244 tokent ír másodpercenként. Ekkora szövegben már kevésbé megbízhatóan találja meg a részleteket. A fejlesztők saját tesztjében is volt sikertelen keresés.

## Minőség és korlátok

A projekt oldala szerint a tömörítés egyes feladatoknál alig ront az eredményen. Egy 50 feladatos programozási teszten a ZeroLattice 41, a llama.cpp 42 feladatot oldott meg. A parancssori munkát mérő teszten 28 lett az 50-ből, a másik programnál 32. Ilyen kis minta keveset árul el a mindennapi használatról.

Az első változat csak szöveget és kódot kezel, Linux kell hozzá, és az Nvidia Blackwell generációjára készült. Maga a modell is előzetes kiadás.

## MAGI-2: adatfolyam a meghajtóról

A Sand AI modellje, a MAGI-2 hangos videót készít. Számonként 2 biten is körülbelül 128 GB, ezért nem fér a kártyára. A ComfyUI programhoz készült kiegészítő mindig a szükséges részeket mozgatja a videómemória, a rendszermemória és az SSD között.

Egy 65 képkockás, 896x512 képpontos tesztvideó 64 GB rendszermemóriával 194, 128 GB-tal 172 másodperc alatt készült el. Nagyobb a különbség a meghajtó terhelésében. Az első gép 714 GB-ot olvasott be az SSD-ről, a második 266 GB-ot. A kiegészítő az RTX 3090-et és a 4090-et is támogatja, 12 GB-os kártyákhoz pedig kisebb változatok vannak.

## Mit jelent ez a vállalkozásodnak

Ha saját gépen futtatod a modellt, a bizalmas dokumentumok a cégnél maradnak, és nem kell minden kérésért fizetned. Ezek a projektek azt jelzik, hogy egy erős asztali gép a korábbinál nagyobb modellekhez is elég lehet.

Egyelőre kísérletként kezeld őket. Először a licencet nézd meg, mert a ZeroLattice magja és súlyai csak nem kereskedelmi célra ingyenesek, a cégeknek külön engedélyt kell kérniük. Utána a saját feladataidon hasonlítsd össze a válaszokat egy felhős szolgáltatáséval. A sebesség csak akkor ér valamit, ha az eredmény is elég jó.

Forrás: [Wccftech](https://wccftech.com/massive-95b-482b-ai-models-can-now-run-on-a-single-rtx-5090-but-theres-a-big-difference-in-how-they-use-your-pcs-memory/), [ZeroLattice a GitHubon](https://github.com/EncodexLabs/ZeroLattice)
