---
title: "A DeepMind nyílt forráskódúvá tette a CellGemmát"
description: "A modell azt jelzi előre, hogyan reagálnak a sejtek a gyógyszerekre, és egyetlen munkaállomás-GPU-n fut."
cover: "/images/library/lib-science-lab/cover.webp"
coverAlt: "Modern biokémiai laboratórium"
coverCredit: "Fotó: Masur / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Biochemistry_laboratory_MPI-CBG-panorama.JPG"
tags: [ai-hírek, tudomány]
date: 2026-12-17 12:00
---

A Google DeepMind kiadta a CellGemmát, egy nyílt MI-modellt, amely előre jelzi, hogyan reagálnak az emberi sejtek gyógyszerekre és más kezelésekre. A modellt december 1-jén Shekoofeh Azizi és Joelle Barral, a Google DeepMind kutatói jelentették be. Apache 2.0 licenccel érhető el a Hugging Face-en, a Google Colabban és a Google AI Studióban.

## Egy GPU is elég

A CellGemma a Gemma 4 E4B-re, a Google egyik kis nyílt modelljére épül. A DeepMind szerint nagyjából hatoda akkora, mint a Google előző évben kiadott, 27 milliárd paraméteres sejtmodellje, és egyetlen munkaállomás-GPU-n fut, felhős fürt nélkül. Ez az egyetemi laboroknak és a kis biotechnológiai cégeknek fontos, mert nincs nagy számítási keretük.

## Hogyan működik

A modellt több mint 564 millió sejtállapoton tanították. Minden sejtet „sejtmondatként” ábrázol, vagyis a gének aktivitás szerint rendezett listájaként. Közel 20 000 emberi gén mindegyikének saját tokenje van. A gyógyszerekhez a molekulaszerkezetük, a genetikai és citokin-célpontokhoz fehérjehálózatok tartoznak. Egy sejtből és egy kezelésből a modell rövid listát ad azokról a génekről, amelyek az átlagos válaszhoz képest erősebben vagy gyengébben működnek.

Előre tudja jelezni a kis molekulás gyógyszerekre, citokinekre, CRISPR-es génmódosításokra és a betegek daganatadataiban rögzített valós kezelésekre adott választ, és több genetikai változás együttes hatását is modellezi.

## Eredmények

A DeepMind szerint a CellGemma közel 50 százalékkal több biológiai jelet ragad meg, mint egy egyszerű statisztikai átlag, és a vizsgálatban ez volt az egyetlen modell, amely mind a 32 tesztben felülmúlta ezt az átlagot.

A csapat egy előrejelzést laborban is kipróbált. Több mint egymillió virtuális szimulációval közel 20 000 gént és 15 000 gyógyszert vizsgált át, hogyan lehetne növelni egy GPNMB nevű fehérje szintjét a rákos sejteken. Pajzsmirigyrák-sejtvonalakon a modell által előre sorolt gyógyszerek közül több valóban növelte a GPNMB szintjét. Az így kezelt daganatsejteket aztán a GPNMB-t célzó CAR T-sejtek elpusztították, a kezeletleneket viszont nem. Ez laborkísérlet volt, nem klinikai eredmény.

## Mi jön ezután

A DeepMind közzétett egy előzetes tanulmányt „Predicting Transcriptional Responses to Diverse Perturbations with CellGemma” címmel, és együttműködésre hívja a kutatócsoportokat. Az ilyen előrejelzések segíthetnek a laboroknak eldönteni, mely kísérleteket futtassák először, de valódi sejteken, végül pedig betegeken is igazolni kell őket.

Forrás: [Google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/), 2026. december 1.
