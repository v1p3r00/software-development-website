---
title: "A Meta kiadta a Muse Glimmer 1.5-öt, egy 30 milliárd paraméteres nyílt modellt, amely egy játékos GPU-n is fut"
description: "Az Apache 2.0 licencű modell 31 pontot ér el az Artificial Analysis indexén, megelőzi a Qwen 4 35B-A3B-t, és 24 GB-os kártyán is fut."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, mi, nyílt modellek, meta]
date: 2026-12-20 07:44
image: /articles/meta-muse-glimmer-1-5-open-model/share-hu.jpg
---

A Meta Superintelligence Labs december 18-án kiadta a Muse Glimmer 1.5-öt, nyílt súlyú modelljének frissített változatát, amelyet egyetlen fogyasztói videókártyán való futtatásra terveztek. A 30 milliárd paraméteres, sűrű, multimodális modell Apache 2.0 licenccel jelent meg. A Wccftech szerint 31 pontot ér el az Artificial Analysis Intelligence Index v5.1-es változatán, így megelőzi az Alibaba 24 pontos Qwen 4 35B-A3B modelljét, és a méretkategóriája legjobbra értékelt nyílt súlyú modellje lett.

https://x.com/AIatMeta/status/2134035004175028414

## Mit változtatott a Meta

A Muse Glimmer 1.5 ugyanarra az architektúrára épül, mint az 1.0-s verzió. Sűrű modell, nem mixture-of-experts felépítésű, és natívan fogad kép- és videóbemenetet. A Meta kutatási blogja szerint a frissítés az ágensként végzett munkát és a programozást erősíti, kevesebb eszközhívással és gondolkodási tokennel dolgozik, és gyorsabb helyi futtatást kínál. A gondolkodás mértéke a low és az xhigh fokozat között állítható, és az 1.0-hoz készült keretrendszerek továbbra is használhatók.

Az első verzióhoz képest nagy az ugrás az ágens- és kódolási teszteken. A Meta adatai szerint a DeepSWE v1.1 eredmény 4,4-ről 74,1-re, a Terminal-Bench 4.1 0,5-ről 34,9-re, az OSWorld v2.1 pedig 1,9-ről 32,1-re nőtt. A Wccftech szerint az elődmodell 6 pontot kapott az Artificial Analysis indexén. A Meta saját blogja a legmagasabb gondolkodási fokozaton 34 pontos indexértéket közöl az új modellre.

## Összevetés a Qwen 4-gyel

A Meta közvetlen összehasonlító táblázatot tett közzé a Qwen 4 35B-A3B ellen, és azt állítja, hogy a bemutatott 17 tesztből 16-ban az ő modellje nyer. Néhány példa: Agent's Last Exam 39,7% a 28,9% ellen, DeepSWE v1.1 74,1% a 63,0% ellen, FrontierCode-AA 2.0 26,2% a 16,1% ellen, Terminal-Bench 4.1 34,9% a 21,2% ellen, OSWorld v2.1 32,1% a 17,2% ellen, HLE Diamond 24,7% a 11,1% ellen.

A modell a tokenekkel is takarékosabban bánik. A Wccftech feladatonként nagyjából 66 200 kimeneti tokent említ a Qwen 4 205 100-as értékével szemben, ez közel 68%-os csökkenés, amelyet még az index előző változatán mértek. Az Artificial Analysis szerint a Muse Glimmer 1.5 általános intelligenciában jóval nagyobb modelleket is megelőz, például a Xiaomi MiMo-V2.6-Prót és a Mistral Large 4-et. A tényszerű tudás viszonylag gyenge pontja maradt, és a DeepSeek V4.1 Flash, valamint a Kimi K3.1 Pro összesített pontszáma továbbra is magasabb.

## Helyi futtatás

A Meta a teljes pontosságú súlyokat a Hugging Face-en és a dev.meta.ai oldalon teszi elérhetővé, INT4 és NVFP4 kvantált változatokkal, valamint a spekulatív dekódoláshoz használható DFlash-2 segédmodellekkel. A kvantált változatok elférnek a 24 GB-os kártyákon, például az RTX 3090-en, 4090-en és 5090-en, 512 ezer tokenes kontextussal, vagy egymillió tokennel, ha a képfeldolgozó részt a processzorra helyezik át. A Meta szerint a kvantálás okozta pontosságvesztés 16 teszt átlagában nagyjából 2,0% INT4 és 1,3% NVFP4 esetén.

Sebességben a Meta 1-es kötegmérettel körülbelül 258,6 token/másodpercet mért egy RTX 5090-en NVFP4-gyel, egy Apple M5 Max gépen pedig nagyjából 55,6 token/másodpercet. A Wccftech az INT4 változatra spekulatív dekódolással körülbelül 272 token/másodpercet említ. A Meta kiadta a nyílt forráskódú muse-inference csomagot is helyi futtatáshoz, és támogatja a llama.cpp, az ExecuTorch, a vLLM, az SGLang, valamint finomhangoláshoz a TorchTitan használatát.

A Meta közlése szerint a modellt a saját Superintelligence Scaling Framework keretrendszere alapján értékelték, és teljesítette a kiadási küszöböket.

## Mit jelent ez a vállalkozásodnak

Egy megengedő licencű modell, amely egyetlen munkaállomás-GPU-n fut, lehetővé teszi, hogy a cégek saját hardveren működtessenek kódolási asszisztenseket és ágenseket, anélkül hogy forráskódot vagy dokumentumokat küldenének felhős API-nak. Az Apache 2.0 megengedi a kereskedelmi használatot és a módosítást. A feladatonkénti kisebb tokenhasználat a válaszidőt és a futtatási költséget is csökkenti. A tesztek csak kiindulópontot adnak, ezért érdemes a modellt saját feladatokon kipróbálni, főleg ott, ahol a tények pontossága számít.

Forrás: [Wccftech](https://wccftech.com/metas-new-muse-glimmer-1-5-dethrones-alibabas-qwen-4-as-the-most-intelligent-open-weight-ai-model-in-its-class-runs-on-a-single-gaming-gpu/), [Meta AI Research](https://research.meta.ai/blog/muse-glimmer-1-5)
