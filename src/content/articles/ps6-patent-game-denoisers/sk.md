---
title: "Patentová prihláška Sony opisuje AI filtre šumu pre ray tracing šité na mieru jednotlivým hrám"
description: "Prihláška US 2026/0406372 A1 zverejnená 17. decembra opisuje doladenie predtrénovaného ML filtra šumu pre každú hru. Nadväzuje na všeobecnejšiu prihlášku Sony."
cover: "/images/library/lib-gaming-controller-2/cover.webp"
coverAlt: "Profesionálny herný ovládač spredu"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo-Switch-Pro-Controller-FL.jpg"
tags: [it-správy, gaming, playstation, ray-tracing]
date: 2026-12-19 07:21
image: /articles/ps6-patent-game-denoisers/share-sk.jpg
---

Novo zverejnená patentová prihláška Sony opisuje spôsob, ako môžu jednotlivé videohry dostať vlastné filtre šumu založené na AI pre grafiku s ray tracingom, namiesto jedného všeobecného modelu pre všetky tituly. Prihláška US 2026/0406372 A1 s názvom "Machine Learning Based Denoisers for Images" bola zverejnená 17. decembra 2026. Ako prvý ju zachytil web Patentlyze, ktorý sleduje patenty, a 18. decembra o nej informoval Wccftech. Patentové prihlášky nepotvrdzujú produkty a Sony technológiu nespojilo so žiadnou konzolou.

## Aký problém rieši

Ray tracing počíta, ako sa svetlo v scéne odráža, no v reálnom čase si hra môže dovoliť len málo lúčov na pixel. Surový výsledok je zašumený a zrnitý, preto hry používajú filter šumu, ktorý z neho zrekonštruuje čistý obraz. Nvidia DLSS Ray Reconstruction napríklad nahrádza niekoľko ručne ladených filtrov jediným modelom AI natrénovaným na veľkom množstve obrazových dát.

Všeobecný model musí fungovať pre každý typ scény a výtvarný štýl. Prihláška Sony opisuje "poskytovanie filtrov šumu špecifických pre aplikáciu", teda vziať predtrénovaný filter šumu založený na strojovom učení a "doladiť" ho pre jednu konkrétnu aplikáciu pred nasadením na odstraňovanie šumu v reálnom čase.

## Ako metóda funguje

Dokument opisuje usporiadanie typu učiteľ a žiak. Vývojár pošle zašumené testovacie zábery z hry do cloudovej služby. Tam veľký model AI v úlohe "učiteľa" vytvorí z týchto záberov čisté referenčné snímky. Menší filter šumu v úlohe "žiaka" sa potom doladí na pároch zašumených a čistých snímok, a tak sa naučí vzhľad konkrétnej hry. Výsledný model žiaka beží priamo v hre a podľa opisu spracuje snímku za niekoľko milisekúnd.

Cieľom je zrejme filter šumu dosť malý na to, aby bežal pri každej snímke, no natrénovaný na vzhľade hry, s ktorou sa dodáva. Na konzolách s pevným hardvérom to má veľký význam, pretože každá milisekunda z časového rozpočtu snímky sa počíta.

## Séria súvisiacich prihlášok

Ide približne o druhú takúto prihlášku Sony v priebehu týždňa. Wccftech skôr informoval o všeobecnejšej prihláške Sony na filter šumu s AI, ktorý prirovnal k DLSS Ray Reconstruction. TweakTown s odkazom na Patentlyze 15. decembra opísal ďalšie dve prihlášky Sony Interactive Entertainment: US 2026/0398177 A1 s názvom "Temporally Stable Monte Carlo Denoising Using a Generative Adversarial Network" využíva diskriminátor, ktorý odmieta blikajúce sekvencie snímok a tak znižuje duchovanie, a US 2026/0398328 A1 opisuje model, ktorý do lacného renderu s priamym osvetlením pridáva odrazené svetlo.

TweakTown zdôrazňuje, že ani jedna z týchto prihlášok nespomína PlayStation 6 a Sony z nich neukázalo žiadne výsledky. Podľa webu je "ťažké povedať, či sa tieto technológie niekedy dostanú do herného systému".

## Čo bude ďalej

Veľké firmy podávajú patenty na množstvo nápadov, ktoré sa nikdy nedostanú do výrobkov, a zverejnená prihláška ešte nie je udelený patent. Séria prihlášok však ukazuje, že Sony investuje do strojového učenia pre vykresľovanie s ray tracingom, v oblasti, kde súčasná PlayStation 5 Pro už používa upscaling pomocou AI. Potvrdenie, ako by sa tieto techniky mohli použiť, by s najväčšou pravdepodobnosťou prišlo až s oficiálnym ohlásením hardvéru novej generácie, ktoré Sony zatiaľ neurobilo.

## Čo to znamená pre vás

Pre hráčov sa dnes nič nemení. Ak sa prístup niekedy dostane do konzoly, praktickým prínosom by boli čistejšie svetlá a odrazy s ray tracingom pri nižších nárokoch na výkon, vyladené pre každú hru. Zatiaľ je vhodné brať prihlášky ako signál smeru výskumu, nie ako zoznam funkcií budúcej PlayStation.

Zdroj: [Wccftech](https://wccftech.com/playstation-6-ray-tracing-boost-sony-patent-game-specific-denoisers-dlss-ray-reconstruction-equivalent/), [TweakTown](https://www.tweaktown.com/news/115297/sony-patents-ai-ray-tracing-denoiser-and-lighting-model-but-neither-names-the-ps6/index.html)
