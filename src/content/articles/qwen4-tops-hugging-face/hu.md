---
title: "Az Alibaba nyílt Qwen4-35B-A3B modellje vezeti a Hugging Face felkapott listáját"
description: "Az Apache 2.0 licencű modell kb. 35 milliárd paraméteres, tokenenként 3,8 milliárd aktív paraméterrel."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [ai-hírek, ai-modellek]
date: 2026-12-16 08:00
---

Az Alibaba Qwen csapata december 4-én kiadta a Qwen4-35B-A3B modellt, és a nyílt modell gyorsan a Hugging Face felkapott listájának élére került. Apache 2.0 licenccel jelent meg, amely üzleti használatot is megenged, és a Qwen3.8-Flash-Next előzetes utáni következő generáció.

## Kis aktív méret, hosszú kontextus

A modellnek nagyjából 35 milliárd fő paramétere van, de tokenenként csak mintegy 3,8 milliárd aktív. Szakértőkeverék-felépítésű, 256 szakértővel, amelyekből tokenenként 8 és egy közös szakértő dolgozik. Ezen felül körülbelül 20,5 milliárd paraméter van egy új, rétegenkénti n-gram beágyazási táblában, így összesen nagyjából 56 milliárd.

A szöveges dekóder kétféle réteget kever. Három Gated DeltaNet réteget, ami a figyelem olcsóbb formája, egy Qwen Sparse Attention réteg követ, és ez a minta tízszer ismétlődik. Ez segít abban, hogy a modell natívan egymillió tokenes kontextust kezeljen. Szöveget, képet és videót fogad, és szöveget ír. A felhasználók a gondolkodás szintjét a kikapcsolttól az „xhigh” fokozatig választhatják meg.

## Gyors egyetlen GPU-n

A Hugging Face szerint a modell egyetlen Nvidia H200 GPU-n, vLLM-mel egy kérésnél másodpercenként nagyjából 330 tokent ad, 64 párhuzamos kérésnél összesen mintegy 2660-at. A kvantált GGUF-változatok llama.cpp-ben futnak, ahol egy beépített vázlatmodell nagyjából 22 százalékkal gyorsította a szöveggenerálást egy Apple M5 chipen. A modellt az első naptól támogatta a transformers, a llama.cpp, a vLLM, az SGLang és az MLX, és elérhető az AWS-en, a Google Cloudon és a Dell helyi telepítésű kínálatában.

## Mennyire jó

A Qwen csapata szerint a jóval nagyobb Qwen3.8-Flash-Nexthez mérhető, és egyes feladatokban jobb is. A tesztpontszámokat csak egy grafikonon tették közzé. A blog egy kis megerősítéses tanulási kísérletet is bemutat biztonsági riasztások osztályozására, ahol egy finomhangolt adapter 12 félretett feladaton 4-ről 6-ra növelte a sikeres megoldások számát.

## Népszerűség

Néhány nap alatt a fő modelloldal nagyjából 103 000 letöltést és közel 6000 kedvelést mutatott, a GGUF-tároló pedig túllépte az 1,1 millió letöltést. Az ilyen kis szakértőkeverék-modellek azért népszerűek a fejlesztők körében, mert egyetlen GPU-n vagy erős laptopon is futnak, miközben sok feladatban felveszik a versenyt jóval nagyobb modellekkel.

Forrás: [Hugging Face](https://huggingface.co/blog/qwen4), 2026. december 3.
