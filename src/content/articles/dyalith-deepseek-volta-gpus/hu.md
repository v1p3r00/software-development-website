---
title: "Négy 2017-es Nvidia-kártyán fut a DeepSeek V4.1 Flash, a fejlesztő szerint akár 284 token/s-mal"
description: "A Dyalith Rustban írt AI-motor, amely CUDA-könyvtárak nélkül dolgozik. A sebességadatok a projekttől származnak, a licence pedig nem nyílt forráskódú."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-hírek, ai, programming]
date: 2027-01-02 07:24
image: /articles/dyalith-deepseek-volta-gpus/share-hu.jpg
---

Négy darab 2017-es, Volta generációs Nvidia-kártyán is futtatható a DeepSeek V4.1 Flash nyelvi modell egy új AI-motorral, a Dyalithtal. Ezt a fejlesztő állítja, aki legjobb eredményként másodpercenként 284,1 tokent közöl. A projektről a Wccftech írt 2027. január 1-jén, a kód a GitHubon érhető el.

Minden sebességadat a fejlesztőtől származik. Független tesztet, amely megerősítené, nem találtunk.

## Milyen gép kell hozzá

A kártyák régiek, a gép többi része viszont komoly:

- négy Volta kártya, egyenként 32 GB, összesen 128 GB memóriával
- két Intel Xeon Gold 6240R szerverprocesszor
- 640 GB rendszermemória
- PCIe 3.0 kapcsolat a kártyák között, az Nvidia gyorsabb NVLinkje nélkül

A rendszermemória itt elengedhetetlen. A modell teljes változata 476 GiB, ez majdnem négyszer annyi, mint amennyi a kártyákon összesen elfér. A DeepSeek V4.1 Flash úgynevezett mixture-of-experts modell, vagyis egy-egy szóhoz csak néhány része kell. A Dyalith a sokat használt részeket a kártyákon tartja, a többit a gép memóriájában.

## Mit mutatnak a számok

A legmagasabb értékhez kell némi magyarázat. A 284,1 token/s egy erősen tömörített, IQ2_XXS formátumú változattal, programozási feladaton jött ki. Az ilyen tömörítés memóriát spórol, de általában rontja a válaszok minőségét.

A nagyobb, MXFP4 formátumú változat a Wccftech szerint legfeljebb 142,3 token/s-ot ért el. A projekt GitHub-oldalán hidegindításra 45-82,6 token/s szerepel, vagyis akkor, amikor a szükséges adatok még nincsenek a kártyákon.

A Dyalith nagyjából 10,5 millió tokenes kontextust is ígér, amelyhez a modell munkamemóriáját tömöríti. A Wccftech megjegyzi, hogy a csúcssebességet nem ilyen teli kontextussal mérték. A tömörített modell 829 000 tokennél 102,2 token/s-ot adott.

## Miben más

Az Nvidia-kártyákra írt AI-szoftverek többsége a cég CUDA nevű programozási platformjára épül. A Dyalith ennek a könyvtárait kihagyja. Rustban írták, közvetlenül az Nvidia linuxos meghajtójával kommunikál, és saját alacsony szintű kódot futtat a chipeken. Az Nvidia kernelmeghajtója így is kell hozzá, tehát nem teljesen független a gyártó szoftverétől.

A program két chipcsaládon működik. Az egyik a Volta, ide tartozik a V100 és a Titan V, a másik a mostani Blackwell, például az RTX 5080 és az 5090. A köztes generációk egyelőre csak a tervek között szerepelnek. Van webes felülete és az OpenAI-éval kompatibilis interfésze is, így meglévő programok is csatlakozhatnak hozzá.

## Kivétel van a licencben

A kódot bárki elolvashatja, de a szokásos értelemben nem nyílt forráskódú. Maga a projekt is „source-available”, azaz elérhető forráskódú szoftvernek nevezi. A feltételek az MIT-licencre hasonlítanak, de két céget, az Anthropicot és az OpenAI-t kizárják. A nyílt forráskód szokásos meghatározása nem enged meg ilyen kizárást.

A projekt nagyon fiatal is. Amikor megnéztük a GitHub-oldalát, 13 commit volt benne, és egyetlen csillagot sem kapott.

## Mit jelent ez a vállalkozásodnak

A használt szerverkártya olcsó útnak tűnhet a saját gépen futó, zárt AI-hoz. Ez a projekt azt jelzi, hogy a régi kártya is hasznos lehet, ha a szoftvert pontosan hozzá igazítják. Mielőtt bármit vennél, gondold végig ezeket:

- **Számít a memória.** A 640 GB memóriás gép már szerver, és a memória többe kerülhet, mint a régi kártyák.
- **Az üzemeltetés is pénz.** Négy adatközponti kártya sok áramot és komoly hűtést igényel.
- **Ki segít, ha elromlik.** Egy új, egyszemélyes projekt kockázatos a napi működésben.
- **Tesztelj magad.** Mérd meg a sebességet és a válaszok minőségét a saját dokumentumaiddal, azzal a modellváltozattal, amelyet használni akarsz.

Egy cégnek a Dyalith egyelőre érdekes kísérlet. Éles használatra biztonságosabbak a bevált eszközök, amelyek mögött nagyobb közösség áll.

Forrás: [Wccftech](https://wccftech.com/four-nvidia-gpus-from-2017-run-deepseek-v4-1-flash-at-up-to-284-tokens-per-second-without-cuda-support-10-5-million-token-context/), [Dyalith a GitHubon](https://github.com/dyalith/dyalith)
