---
title: "Egyetlen munkaállomás-GPU-n fut egy 753 milliárd paraméteres MI-modell a berkeley-i FreeTokennel"
description: "A UC Berkeley kutatóinak nyílt forráskódú FreeToken rendszere 14,9 token/s-ot mér a 753B-s GLM-5.2-vel egy RTX PRO 6000-en és 39,3 token/s-ot egy 8 GB-os laptop GPU-n."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Folyosó szerverszekrények között egy adatközpontban"
coverCredit: "Fotó: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-hírek, mi, nyílt forráskód, llm]
date: 2026-12-19 07:19
image: /articles/berkeley-freetoken-753b-single-gpu/share-hu.jpg
---

A UC Berkeley vezette kutatócsoport nyílt forráskódú motort adott ki FreeToken néven, amely nagyon nagy, Mixture-of-Experts (MoE) felépítésű nyelvi modelleket futtat egyetlen fogyasztói vagy munkaállomás-videokártyán. A projekt tanulmánya és mérései szerint a rendszer a 753 milliárd paraméteres GLM-5.2 modellt egy NVIDIA RTX PRO 6000 kártyán másodpercenként 14,9 tokennel szolgálja ki, egy 35 milliárd paraméteres MoE modellt pedig 39,3 token/s sebességgel egy 8 GB-os RTX 4060-as laptopon. Az eredményekről a Wccftech írt 2026. december 18-án, maga a projekt azonban már nyár óta nyilvános: a MarkTechPost augusztus 23-án mutatta be.

## Hogyan működik

Az MoE modellek sok úgynevezett szakértő alhálózatból állnak, de egy-egy tokennél ezeknek csak kis része dolgozik. A GLM-5.2-nek például összesen 753 milliárd paramétere van, ebből nagyjából 40 milliárd aktív. Korlátozott hardveren az ilyen modelleket általában statikus rétegkiszervezéssel futtatják: néhány réteg a GPU-n marad, a többi a rendszermemóriában. A FreeToken ehelyett a GPU-t, a CPU-t, a memóriát és a PCIe buszt egyetlen összehangolt platformként kezeli.

A fő ötlet a sávszélességhez igazodó végrehajtás. Ha az adott lépéshez szükséges szakértők nincsenek a videomemóriában, az ütemező a mért sávszélesség alapján megosztja a feladatot: a súlyok egy részét átmásolja PCIe-n, a többit közvetlenül a processzoron számolja ki. A két részeredmény pontosan összeadódik. A MarkTechPost jelzi a különbség nagyságát: a kétcsatornás DDR5 memória nagyjából 80-90 GB/s-ot tud, a GPU memóriája 1-1,8 TB/s-ot.

A rendszer része egy közös, legrégebben használt elemet kiszorító gyorsítótár a szakértőknek, a KV-gyorsítótár mentése speciális tokeneknél, így egy szerkesztett promptnál csak az új részt kell újra feldolgozni, valamint az, hogy újraindítás nélkül átosztható a videomemória a szakértői és a KV-gyorsítótár között.

## A számok

A csapat által közölt és mindkét lap által idézett eredmények:

- GLM-5.2 (753B, 40B aktív) egy 96 GB-os RTX PRO 6000-en: 14,9 token/s, szemben a llama.cpp 7,3 token/s-ával ugyanazon a gépen.
- DeepSeek-V4-Flash (284B) RTX 5090-en: 22-25 token/s.
- Qwen3.6-35B-A3B RTX 5090-en: 77-83 token/s.
- Egy NVFP4 formátumú 35B-s MoE modell 8 GB-os RTX 4060-as laptopon: 39,3 token/s.

A tesztekben a dekódolási sebesség 1,5-2,3-szorosa volt a legerősebb összehasonlítási alapnak a llama.cpp, az Ollama és a KTransformers közül. Az első token megjelenéséig eltelt idő a legrosszabb esetben is 44 másodperc alatt maradt, míg a llama.cpp-nél 232, az Ollamánál 179, a KTransformersnél 946 másodperc volt. Azonos gyorsítótár-méretnél a FreeToken az esetek 16 százalékában nem találta a szükséges szakértőt a gyorsítótárban, a KTransformers 41, a llama.cpp 62 százalékban.

## A feltételek

A Wccftech szerint a szakértők futtatása bitre pontos, vagyis a FreeToken nem tesz hozzá saját, pontosságot rontó egyszerűsítést. Ez nem ugyanaz, mint a teljes pontosság: a mért futások egy része tömör súlyformátumokat, például NVFP4-et és MXFP4-et használ, a motor pedig az MXFP4, NVFP4, FP8, BF16 és GGUF formátumot támogatja.

A másik feltétel a memória. Az inaktív szakértőknek valahol el kell férniük, és ez a rendszermemória. A MarkTechPost szerint csak a DeepSeek-V4-Flash szakértői FP4-ben nagyjából 140 GB-ot foglalnak. A 753B-s eredményhez ráadásul egy 96 GB-os kártya kell, amelyet a Wccftech körülbelül 16 000 dollárra tesz. Ez jóval olcsóbb a lap által nagyjából 300 000 dollárosnak becsült szerverállványnál, de nem játékra szánt PC.

## Elérhetőség

A FreeToken Apache 2.0 licencű, a FlashML szervezet teszi közzé a GitHubon, a projektoldal a flashml.ai. Python-csomagként, parancssori eszközként és Windowsra, illetve Linuxra készült asztali alkalmazásként érhető el, és az NVIDIA RTX 30-as, 40-es és 50-es sorozatát támogatja. OpenAI- és Anthropic-kompatibilis API-t is kínál. A tanulmány szerzői között szerepel Kurt Keutzer, Song Han, Matei Zaharia és Ion Stoica.

## Mit jelent ez a vállalkozásodnak

A nagy, nyílt súlyú modellek helyi futtatása vonzó azoknak a cégeknek, amelyek nem küldhetnek forráskódot vagy ügyféladatot felhős API-ba. A FreeToken azt mutatja, hogy egyetlen jól felszerelt, sok memóriával rendelkező munkaállomás olyan modelleket is kiszolgálhat, amelyekhez korábban több GPU-s szerver kellett, interaktív munkára alkalmas sebességgel. Aki már kísérletezik llama.cpp-vel vagy Ollamával, saját feladatain kipróbálhatja, mert ugyanazokat az API-formátumokat beszéli. A közölt számok a szerzőktől származnak, ezért vásárlási döntés előtt érdemes saját hardveren is mérni.

Forrás: [Wccftech](https://wccftech.com/uc-berkeley-freetoken-753b-single-gpu/), [MarkTechPost](https://www.marktechpost.com/2026/08/23/meet-freetoken-an-edge-native-moe-serving-engine-that-runs-753b-glm-5-2-on-a-single-workstation-gpu/), [FreeToken a GitHubon](https://github.com/FlashML-org/FreeToken)
