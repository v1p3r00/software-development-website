---
title: "Megérkezett a Z.ai GLM 5.4 modellje az OpenRouterre"
description: "A képfelismerésre is képes, egymillió tokenes kontextusú modell ára 1,40 dollár millió bemeneti tokenenként."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Szuperszámítógép-szekrények egy számítóközpontban"
coverCredit: "Fotó: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [ai-hírek, ai-modellek]
date: 2026-12-21 08:00
---

A kínai Z.ai új csúcsmodellje, a GLM 5.4 elérhető az OpenRouteren, amely egyetlen API-n keresztül ad hozzáférést sok MI-modellhez. Az OpenRouter szerint a modell 2026. december 2-án jelent meg. A modell súlyai a Hugging Face-en is elérhetők zai-org/GLM-5.4 néven.

A Z.ai szerint a GLM 5.4 az első olyan csúcsmodellje, amely beépített képfelismeréssel rendelkezik, és az első, amely Loop Transformer architektúrát használ, jobb következtetési és általános programozási képességekkel. Kontextusablaka 1 048 576 token, vagyis nagyjából egymillió, és egy válaszban legfeljebb 131 072 tokent tud előállítani.

Az OpenRouteren több szolgáltató futtatja a modellt, köztük az Inferact vLLM, a Prime Intellect, a Friendli, a Modal, a Baseten, a Crusoe és maga a Z.ai. A legtöbbjük millió bemeneti tokenenként 1,40 dollárt, millió kimeneti tokenenként 4,40 dollárt kér. A legolcsóbb a Prime Intellect, 1,20 dolláros bemeneti és 4 dolláros kimeneti árral. A gyorsítótárazott bemenet millió tokenenként 0,18 és 0,26 dollár között van. A leggyorsabb szolgáltató másodpercenként 177 tokent ért el, a legkisebb késleltetés 0,44 másodperc volt.

A mérőteszteken a GLM 5.4 42,0 pontot ér el az Artificial Analysis intelligencia-indexén, 36,9 százalékot a HLE-Diamond teszten és 79,0 százalékot az MMMU-Pro képértési teszten. A modell nem érhető el az OpenRouter EU-n belüli útválasztásával. A szolgáltatáson eddig a legtöbbet a Claude Code és a pi nevű programozóügynök használta.

Forrás: [OpenRouter](https://openrouter.ai/z-ai/glm-5.4), 2026. december 2.
