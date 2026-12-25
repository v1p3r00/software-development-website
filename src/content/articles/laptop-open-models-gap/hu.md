---
title: "Epoch AI: nagyjából 11 hónap a laptopon futó nyílt modellek lemaradása"
description: "A 48 GB-os MacBook Prón elférő nyílt modellek átlagosan egy éven belül beérik az élmezőnyt, tényszerű tudásban viszont körülbelül 28 hónappal járnak mögötte."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-hírek, ai, open-models]
date: 2026-12-25 07:19
image: /articles/laptop-open-models-gap/share-hu.jpg
---

A laptopon is elfutó nyílt AI-modellek körülbelül 11 hónap késéssel érik el a világ legjobb modelljeinek szintjét, számolta ki az Epoch AI kutatócsoport. Avery Yen december 22-én közzétett elemzése a 2024 januárja óta megjelent modelleket vizsgálja. Egy világos gyenge pontot is talált: a kis modellek jóval kevesebb tényt jegyeznek meg, mint a nagyok.

## Hogyan mérték a különbséget

Az Epoch a 40 milliárd paraméter alatti, nyílt súlyú modelleket nézte, amelyek elférnek egy 48 GB memóriás MacBook Prón. Ezeket a saját mutatóján, az Epoch Capabilities Indexen (ECI) hasonlította össze, amely sok teszt eredményét vonja össze egy pontszámba.

Az átlagos lemaradás 11,2 hónap volt, a 90 százalékos megbízhatósági tartomány 9,8 és 12,2 hónap közé esik. A kis modellek évente nagyjából 13,5 pontot javulnak, az élmezőny 17,2 pontot. A pontokban mért távolság tehát nő, miközben a kis modellek is folyamatosan fejlődnek.

A kis kategória csúcstartója most a Meta december 18-án kiadott Muse Glimmer 1.5 modellje 156,3 ponttal. Ez közel van a Claude Opus 4.6 és a Gemini 3.1 Pro szintjéhez, mindkettő 2026 februári. A modellről [a Muse Glimmer 1.5-ről szóló cikkünkben](/hu/articles/meta-muse-glimmer-1-5-open-model/) írtunk részletesen. Mögötte a Thinking Machines Inkling 2 Mini modellje áll 151,0 ponttal, majd az Alibaba Qwen 3.8 27B következik 150,7 ponttal.

## Kódban jó, tényekben gyenge

Az átlag mögött feladatonként nagy eltérések vannak:

- Az önálló kódolásban és a tudományos érvelésben a kis nyílt modellek nagyjából öt-hét hónappal vannak lemaradva. Több vezető modellnek egyes teszteken nincs közzétett eredménye, ezért a valódi különbség nagyobb is lehet.
- Az internet nélküli tényfelidézésben körülbelül 28 hónap a hátrány.

A SimpleQA Verified tényteszten a legjobb kis nyílt modell, a Qwen4 35B-A3B 12,9 százalékot ért el. A GPT-4o 2024 augusztusában 26,0 százalékon állt. Az Epoch szerint ezen a teszten főleg a paraméterek száma számít, a megjelenés ideje alig. Egy újabb kis modell tehát nem feltétlenül tud többet.

## Egy óra kódolás laptopon

A csoport egy nagyjából egyórás kódolási feladatot is kipróbált egy M5 Pro chipes, 48 GB memóriás MacBook Prón. A Muse Glimmer 1.5, az Inkling 2 Mini és a Qwen4 35B-A3B is időben végzett a kódolási résszel, és mindegyik legalább 256 000 tokennyi kontextussal tudott dolgozni.

A Muse Glimmer 1.5 másodpercenként 38,3, az Inkling 2 Mini 71,9 tokent állított elő. Ezek a sebességek egyetlen feladatból származnak, máshol eltérhetnek.

## Mi jön ezután

Ha a trend kitart, egy laptopra való nyílt modell 2027 közepe táján érheti el a Claude Fable 5 szintjét. Az Epoch 90 százalékos tartománya 2027 májusától novemberéig tart. Ez a korábbi eredményekre épülő előrejelzés, és a modellek felépítésének változása módosíthatja az időpontot.

## Mit jelent ez a vállalkozásodnak

A saját gépeden futó modellel a forráskód és a dokumentumok a cégen belül maradnak, és felhőszolgáltatóra sincs szükséged. A tanulmány alapján látszik, mire reális ez ma.

- Használd a helyi modelleket kódoláshoz, összefoglalókhoz és az általad megadott szövegek feldolgozásához.
- Ne bízz abban, amit fejből mondanak a tényekről. Kösd össze őket a saját dokumentumaiddal vagy egy keresővel, és ellenőrizd a választ.
- Ha ilyen munkára veszel laptopot, először a memóriát nézd. A tanulmányban 48 GB-os gép szerepelt.
- Próbálj ki két-három modellt a saját feladataidon, mert egy indexpontszám nem mutatja meg, hogyan boldogul a modell magyarul vagy a te adataiddal.

Forrás: [Epoch AI](https://epoch.ai/data-insights/laptop-open-models-eci-gap)
