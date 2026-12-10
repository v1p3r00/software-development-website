---
title: "Az Evolve benchmark szerint akár 9,6-szor gyorsabb a DirectX 12 neurális renderelés NVIDIA, AMD és Intel GPU-kon"
description: "A Traverse Research a DirectX új LinAlg API-jával tesztelte a neurális radiance cachinget. Az NVIDIA vezet a támogatásban, az AMD-nél és az Intelnél hiányok vannak."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passzív hűtésű videokártya HDMI kimenettel"
coverCredit: "Fotó: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-hírek, hardver, játék]
date: 2026-12-10 07:13
---

A Traverse Research, az Evolve GPU-benchmark fejlesztője, több gyártó videokártyáin végzett mérési eredményeket tett közzé a DirectX 12-n keresztül futó neurális renderelésről. A december 7-én kiadott eredmények szerint ha egy kis neurális hálót a Microsoft új Linear Algebra (LinAlg) API-ján keresztül futtatnak, az 4,1-9,6-szor gyorsabb, mint ugyanez a munka hagyományos shaderekkel a jelenlegi NVIDIA, AMD és Intel kártyákon. A Wccftech december 9-én számolt be az eredményekről.

## Mit teszteltek

A Microsoft a Shader Model 6.10-zel és az Agility SDK 1.621-gyel adta hozzá a LinAlg API-t a DirectX 12-höz. Ez egységes, gyártófüggetlen utat ad a játékfejlesztőknek ahhoz, hogy a modern GPU-k mátrixműveletekre szolgáló hardverét, például az NVIDIA Tensor magjait, egy képkockán belüli gépi tanulási feladatokra használják.

A Traverse Research ezt a Neural Radiance Caching (NRC) technikához alkalmazta, amelyet az NVIDIA Research 2021-ben publikált először. Egy kis neurális háló renderelés közben tanulja meg becsülni az indirekt megvilágítást, ami csökkenti a további fénypattanások kiszámításának költségét. Az Evolve hibrid renderelője alapból 1440p-ben fut, a globális megvilágítás és a tükröződések fél felbontáson. Az NRC-pontszám csak az inferenciát méri, amely képkockánként háromszor fut le, a tanítást nem.

A LinAlg három hatókört kínál Thread, ThreadGroup és Wave néven. Ezek abban különböznek, hogyan oszlik el a munka a GPU-n, és még nem minden gyártó támogatja mindhármat.

## A számok

A táblázat a képkockánkénti medián inferenciaidőt hasonlítja össze a hagyományos szoftveres megvalósítás és az adott kártyán leggyorsabb LinAlg mód között:

| GPU | Hagyományos shaderek | Leggyorsabb LinAlg | Gyorsulás |
|---|---|---|---|
| NVIDIA GeForce RTX 5070 Ti | 2,306 ms | 0,240 ms | 9,6x |
| NVIDIA GeForce RTX 4090 | 1,240 ms | 0,163 ms | 7,6x |
| Intel Arc B390 (integrált) | 17,066 ms | 2,421 ms | 7,0x |
| AMD Radeon RX 9070 XT | 1,546 ms | 0,379 ms | 4,1x |

A Wccftech kiemeli, hogy ezek a számok egyetlen renderelési feladatot írnak le, nem a játékok teljes képkockasebességét.

## Egyenetlen drivertámogatás

A Traverse Research szerint az NVIDIA 635.05-ös fejlesztői drivere mindhárom LinAlg hatókört támogatja. Az Intel támogatja a Wave módot, a ThreadGroupot nem, a Thread módból pedig hiányzik két tanítási művelet, ezért a benchmark Intel hardveren kikapcsolja a Threadet. Az AMD a Wave és a Thread módot támogatja, a ThreadGroupot nem, és a Thread mód lassú. Inferenciában csak nagyjából 1,1-szer gyorsabb a szoftveres útnál, a tanítás visszafelé irányuló lépése pedig képkockánként mintegy 40 ms-ig tartott, szemben a hagyományos shaderekkel mért 0,151 ms-mal.

A driverek gyorsan változnak. Az AMD 26.20.12.04-es drivere, amely még nem érhető el a cég szokásos letöltőoldalain, nagyjából 1,7-szeresére gyorsította a Thread inferenciát a korábbi 26.20.12.01-hez képest. Az NVIDIA-nál a 621.40-ról a 635.05-ös driverre váltás körülbelül 7 százalékkal gyorsította a ThreadGroupot, a Threadet viszont mintegy 10 százalékkal lassította. A Traverse Research következtetése, hogy a legjobb hatókör gyártótól és drivertől függ, és driverfrissítések után érdemes újra lefuttatni a benchmarkot. A megvalósítás részleteit egy későbbi bejegyzésben mutatják be.

## Mit jelent ez neked

Ha PC-n játszol, egyik napról a másikra semmi nem változik. A játékoknak előbb át kell állniuk a Shader Model 6.10-re és az NRC-hez hasonló technikákra, a tesztekben használt driverek pedig fejlesztői verziók, nem rendes kiadások. Az eredmények viszont azt mutatják, hogy ugyanaz a neurális renderelőkód mostantól mindhárom GPU-gyártó dedikált MI-hardverén futhat egyetlen szabványos API-n keresztül, gyártóspecifikus kiterjesztések nélkül. A Wccftech szerint az API a neurális textúratömörítést, a neurális anyagokat és az MI-alapú sugárkövetési zajszűrőket is kiszolgálhatja. AMD és Intel kártyák tulajdonosainak driverfrissítésekre lesz szükségük ahhoz, hogy a teljes előnyt lássák. Ha kíváncsi vagy, letöltheted az Evolve-ot, és összevetheted a saját eredményeidet a ranglistákon.

Forrás: [Wccftech](https://wccftech.com/directx-12-neural-rendering-delivers-up-to-9-6x-faster-ai-inference-across-nvidia-amd-intel-gpus-in-new-evolve-benchmarks/), [Traverse Research](https://www.evolvebenchmark.com/blog-posts/neural-radiance-caching-linear-algebra/), [Microsoft DirectX blog](https://devblogs.microsoft.com/directx/agility-sdk-1-621-retail-and-shader-model-6-10/)
