---
title: "Másodpercenként akár 1249 tokent ér el a Qwen4-35B a 8 MB-os Nibbler motorral az RTX Spark laptopokon"
description: "A Nibbler 0.4.2 átlagosan 411 token/s sebességgel futtatja a Qwen4-35B-A3B-t kódolási feladatokban az NVIDIA RTX Spark chipes Windows on Arm laptopokon."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, mi, llm, nvidia]
date: 2026-12-19 07:04
image: /articles/nibbler-engine-qwen4-rtx-spark/share-hu.jpg
---

Egy független fejlesztő olyan kis méretű inferenciamotort készített, amely az Alibaba Qwen4-35B nyelvi modelljét helyben, Windows on Arm laptopokon a népszerű llama.cpp-nél jóval gyorsabban futtatja. A Helge Keck által C++ és CUDA nyelven írt, 8 MB-os Nibbler 0.4.2 15 kódolási teszt átlagában másodpercenként 411 tokent állított elő, egy fájl átírásakor pedig a csúcsa 1249 token/s volt, írta a Wccftech 2026. december 18-án. A motor az NVIDIA RTX Spark (N1X) processzorával szerelt laptopokat célozza, és MIT-licenc alatt nyílt forráskódú.

## A modell és a hardver

A Nibbler a Qwen4-35B-A3B-t futtatja, amely hibrid Mixture-of-Experts modell. A Wccftech szerint összesen 57 milliárd paramétere van, ebből a szöveges gerinc 35 milliárd, de tokenenként csak 3 milliárd paraméter aktív. A modell tartalmaz egy nagyjából 20 milliárd paraméteres n-gram beágyazási táblát, egy 2 milliárd paraméteres Multi-Token Prediction (MTP) modult, és egymillió tokenes kontextusablakkal dolgozik.

A motor az NVIDIA saját, 4 bites NVFP4 változatát használja (nvidia/Qwen4-35B-A3B-NVFP4), a súlyok újrakvantálása és visszaalakítási lépés nélkül. A méréseket egy 128 GB egyesített memóriájú Surface Laptop Ultrán végezték, amelyből legalább 32 GB a GPU-é volt. A Nibblerhez Windows 11 on Arm, RTX Spark chip és legalább 616.41-es NVIDIA-meghajtó kell. x86-os PC-ken és különálló GeForce RTX videókártyákon nem fut. A modell letöltése körülbelül 45 GB.

## A számok

A projekt GitHub-oldala a Nibblert egy másik motorral, a Basalt 0.8.0-val és a llama.cpp b13358-as buildjével veti össze, C++, C# és JavaScript feladatokon, december 17-i mérések alapján. Néhány eredmény token/s-ban:

- Új kód írása: Nibbler 224-257, Basalt 149-166, llama.cpp 57-58
- Teljes fájl átírása: Nibbler 563-1249, Basalt 291-358, llama.cpp 74-81
- Fájl szerkesztése: Nibbler 543-575, Basalt 284-314, llama.cpp 77-81
- Folyó szöveg: Nibbler 128-160, Basalt 77-91, llama.cpp 40-48
- 32K-s prompt előfeldolgozása: Nibbler 7867, Basalt 7198, llama.cpp 2547
- 1 millió tokenes prompt előfeldolgozása: Nibbler 5093, Basalt 4051, a llama.cpp kifutott a GPU memóriájából
- Nyolc párhuzamos kérés: Nibbler 572, Basalt 481, llama.cpp 134

A Wccftech címében szereplő „akár 15-ször gyorsabb” állítás a legjobb esetre, a fájl átírására vonatkozik, ahol az 1249 token/s a llama.cpp 74-81-es értékével áll szemben. Hétköznapibb feladatoknál, például új kód vagy folyó szöveg írásakor a különbség nagyjából háromszoros-négyszeres.

## Honnan jön a sebesség, és mik a korlátok

Az átviteli sebesség nagy része az MTP modulon múlik, amely előre megír több tokent, ezeket pedig a fő modell elfogadja vagy elveti. A Wccftech szerint az elfogadási arány átírásnál és refaktorálásnál 73-76 százalék, eredeti szövegnél viszont csak 34-45 százalék. Ezért sokkal gyorsabb egy fájl átírása, mint valami új megírása. A lap figyelmeztet, hogy nem minden promptnál kell 1249 token/s sebességre számítani.

A fejlesztő pontossági adatokat is közölt. A Qwen eredeti BF16 modelljéhez mérve a Nibbler 0.4.2 átlagos KL-divergenciája szövegnél 0,064, kódnál 0,027, és az esetek 89,8, illetve 95,7 százalékában ugyanazt a legvalószínűbb tokent választja. A llama.cpp ugyanazokkal az NVIDIA-súlyokkal 0,076-ot és 0,030-at, illetve 88,8 és 95,7 százalékot ér el. Vagyis ezek alapján a gyorsulás nem jár látható minőségromlással.

## Hogyan használható

A motorhoz tartozó asztali alkalmazás, a Nibbler App 0.3.0 telepíti a szervert, betölti és kiüríti a modellt, és élőben mutatja a sebességet. A szerver helyben, qwen4-35b-a3b-nibbler néven teszi elérhetővé a modellt, így a kódolóeszközök csatlakozhatnak hozzá. Az alkalmazás nem használ felhőszolgáltatást és fiókot sem, csak a szerver és a modell letöltéséhez, valamint a frissítések ellenőrzéséhez megy online.

## Mit jelent ez a vállalkozásodnak

Egy jól használható kódolómodell helyi futtatása megszünteti a tokenalapú API-költségeket, és a forráskód a fejlesztő gépén marad, ami a szigorú adatkezelési szabályokkal működő cégeknek fontos. A Nibbler azt mutatja, hogy az új, Arm-alapú RTX Spark laptopok interaktívnak érződő sebességgel képesek kiszolgálni egy ilyen modellt. A hátrány a szűk hardvertámogatás és az, hogy egyszemélyes projektről van szó, ezért a csapatoknak érdemes alaposan kipróbálniuk, mielőtt éles munkában támaszkodnak rá.

Forrás: [Wccftech](https://wccftech.com/custom-c-cuda-engine-nibbler-pushes-qwen4-35b-to-1249-tokens-per-second-on-nvidias-rtx-spark-windows-on-arm-laptops-up-to-15x-faster-than-llama-cpp/), [GitHub: Nibbler App](https://github.com/HelgeMagnusKeck/Nibbler-App)
