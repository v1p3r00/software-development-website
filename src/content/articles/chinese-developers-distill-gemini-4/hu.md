---
title: "Kínai fejlesztők a Gemini 4-et próbálják desztillálni"
description: "A hírek szerint azután fordultak a Gemini 4 felé, hogy az Anthropic és az OpenAI lezárta modelljeit."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [ai-hírek, ai-modellek]
date: 2026-12-10 14:00
---

Kínai AI-fejlesztők egyre gyakrabban próbálják lemásolni a Google Gemini 4 modelljeinek képességeit egy desztillációnak nevezett módszerrel, miután az Anthropic és az OpenAI megerősítette a védelmét, írta a The Information. A The Decoder december 5-én foglalta össze a beszámolót. Eszerint a próbálkozások eddig kevés eredményt hoztak.

## Mi a desztilláció

A desztilláció azt jelenti, hogy egy modellt egy másik modell kimenetein tanítanak. A fejlesztő rengeteg kérdést küld egy erős modellnek, összegyűjti a válaszait, ideális esetben a lépésenkénti gondolatmenetét is, és ezekkel tanítja a saját modelljét. Nagy léptékben ez rövidítést adhat olyan képességekhez, amelyek az eredeti fejlesztőnek milliárdokba kerültek. A legtöbb AI-cég felhasználási feltételei tiltják.

## Fordulás a Google felé

A The Information szerint a célpontok a Gemini 4 Carbon és a Gemini 4 Neon. Kínai AI-cégek munkatársai szerint a Gemini desztillálására tett kísérleteik kevés eredményt hoztak. Két, a Google belső egyeztetéseit ismerő forrás szerint a Google DeepMind nemrég szokatlan hozzáférési mintákat észlelt, gyanús fiókokat tilt le, és további védelmet készít elő. A Google szóvivője szerint a DeepMind aktívan figyeli a desztillációs kísérleteket, és még vállalati fiókokat is letilt, ha erre utaló bizonyítékot talál.

## Miért nehezebb célpont az Anthropic és az OpenAI

Az Anthropic a beszámolók szerint 90-99 százalékkal csökkentette a Claude belső gondolatmenetének kinyerhetőségét, és több tízezer fiókot tiltott le. Az OpenAI megerősítette GPT-6.2 modelljeinek védelmét. Belső automatikus tesztekben azok a kérések, amelyek egy korábbi GPT-6 modellnél az esetek 54 százalékában kinyerték a védett gondolatmenetet, a GPT-6.2-nél már csak 0,2 százalékban működtek. Az OpenAI szerint hetente ezer és több tízezer közötti fiókot tilt le, amelyek összehangolt kampányokhoz kötődnek.

A Google már látott ilyen kampányokat. Szeptemberben a fenyegetéselemző csoportja közölte, hogy egyes, a Gemini elleni összehangolt kampányok egyenként több mint 100 millió kérést küldtek proxyhálózatokon, lopott hitelesítő adatokkal és hamis fiókokkal.

## Miért fontos

A desztilláció az egyik módja annak, hogy a kínai laborok a fejlett chipekhez való korlátozott hozzáférés ellenére is lépést tartsanak az amerikai modellekkel. A DeepSeek kutatói becslése szerint desztilláció nélkül a vezető amerikai modellekhez képesti lemaradás a mostani három-hat hónapról kilenc hónapra nőhet. Ahogy az amerikai laborok lezárják modelljeiket, Washington pedig szigorítja a chipekre és az adatközpontokra vonatkozó ellenőrzést, a lemaradás nőhet, ezért a desztilláció körüli küzdelem az amerikai-kínai AI-verseny újabb frontja lett.

Forrás: [The Decoder](https://the-decoder.com/chinese-ai-developers-target-googles-gemini-4-for-distillation-after-anthropic-and-openai-lock-down-their-models/), 2026. december 5.
