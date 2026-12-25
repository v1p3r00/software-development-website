---
title: "Szöveg nélkül választ lépést a játékokban a SenseTime új, nyílt AI-modellje"
description: "A SenseNova-Decision-4B egyetlen lépésben pontozza a lehetséges műveleteket. A tömörített változatnak alig több mint 6 GB videomemória kellhet."
cover: "/images/library/lib-gaming-esports/cover.webp"
coverAlt: "E-sport versenyzők szimulátorokban egy élő eseményen"
coverCredit: "Fotó: Matti Blume / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DTM_esports,_EMS_2024,_Essen_(P1031995).jpg"
tags: [it-hírek, ai, gaming]
date: 2026-12-25 07:16
image: /articles/sensenova-decision-4b-plays-games/share-hu.jpg
---

A kínai SenseTime kiadta a SenseNova-Decision-4B nevű, nyílt súlyú modellt, amely szöveg írása nélkül választ a lehetséges műveletek közül. A december 23-án megjelent modell az egyik bemutatóban a nyílt forráskódú SuperTuxKart autós játékban versenyez, és a negyedik helyről az elsőre jön fel.

A modell nagyjából négymilliárd paraméteres, és szöveget, képet és videót is fogad. Az Alibaba Qwen3.5-4B modelljére épül. A súlyok és a futtatáshoz szükséges kód Apache 2.0 licenccel elérhető a Hugging Face-en.

## Hogyan dönt

Egy hagyományos nyelvi modell darabonként írja meg a válaszát, és minden darab időbe telik. A SenseNova-Decision-4B ezt a szakaszt kihagyja. Egyszer nézi végig a bemenetet, majd erre kialakított kimeneti rétegekkel valószínűséget rendel az egyes lehetőségekhez. Meg tudja jelölni egy tárgy helyét a képen, vagy egy esemény elejét és végét a videóban.

A SenseTime szerint ez olyan feladatokhoz jó, ahol számít a késleltetés, például játékokhoz, robotikához és számítógépes automatizáláshoz. A SuperTuxKartban a modell kormányoz, gázt ad, driftel és nitrót használ. Egy másik bemutatóban egy belső nézetű lövöldözős játék mozgó célpontjait ismeri fel és követi. A Wccftech megjegyzi, hogy a közzétett játékfelvételek gyorsítottak.

## A cég saját számai

A SenseTime a 48 tesztből álló Decision Indexen mérte a modellt.

- **Képi feladatok:** 79,02 pont 11 teszten, ami a cég szerint a legjobb eredmény ebben a méretben
- **Szöveges feladatok:** 75,80 pont 37 teszten, a cég szerint több, mint a Perplexity 27B-s Decider modelljéé
- **Eszközhasználat és automatizálás:** 90,15 pont, ez a legerősebb szöveges kategória
- **Tudás és következtetés:** 65,30 pont, ez a leggyengébb

Minden eredmény magától a SenseTime-tól származik.

## Milyen gép kell hozzá

A teljes súlyfájl 9,09 GB. A 8 bites változatot december 24-re ígérték, és valamivel több mint 6 GB videomemóriát igényelhet, vagyis egy 8 GB-os GeForce RTX 3060 is elég lenne hozzá. Egy még kisebb, 4 bites kiadást is bejelentettek.

## Korlátok és nyitott kérdések

A modell nem tud beszélgetni, és a döntését sem indokolja meg szavakkal. A dokumentáció szerint elkerülhetik a figyelmét az apró tárgyak, az elmosódott részletek és a nagyon rövid események, a magas valószínűség pedig nem garantál helyes választ. A fejlesztők azt javasolják, hogy legyen a lehetőségek között egy ismeretlen opció is, a bizonytalan eseteket pedig nézze át valaki.

A Wccftech felsorolja, mi hiányzik még: a sebesség független mérése, a modell számára ismeretlen játékokban végzett tesztek, valamint az, hogy mennyire lassít le egy igényes játékot ugyanazon a videokártyán. A lap a gép irányította szereplőknél és az automatizált játéktesztelésben lát lehetőséget.

## Mit jelent ez a vállalkozásodnak

Sok irodai feladat inkább döntés, mint írás: melyik osztályhoz kerüljön egy e-mail, hiánytalan-e egy számla, melyik gomb következik egy folyamatban. Egy kis modell, amely csak egy listából választ, a cég saját gépén is futhat, és a válaszait könnyebb ellenőrizni, mint a szabad szöveget.

Mielőtt rábíznál bármit, próbáld ki a saját adataidon. Vesd össze a választásait a kollégáid korábbi döntéseivel, állíts be egy bizonyossági küszöböt, és ami ez alá esik, azt bízd emberre.

Források: [Wccftech](https://wccftech.com/chinas-new-qwen-based-4b-ai-model-can-play-games-without-generating-text-will-run-on-8-gb-gaming-gpus/), [Hugging Face](https://huggingface.co/sensenova/SenseNova-Decision-4B)
