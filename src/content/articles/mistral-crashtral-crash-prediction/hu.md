---
title: "A Mistral Crashtral modellje másodpercek alatt megbecsüli az autóbaleseti kárt"
description: "A fizikai alapmodell korai előzetesben érhető el, nyílt súlyai 2027 januárjában jönnek."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Folyosó szerverszekrények között egy adatközpontban"
coverCredit: "Fotó: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [ai-hírek, ai-modellek]
date: 2026-12-18 20:00
---

A Mistral AI kiadta a Mistral Crash Dynamicset, becenevén Crashtralt, az első fizikai alapmodelljét. A modell előre jelzi, hogyan deformálódik egy jármű frontális ütközésben, milliméteres pontossággal, és másodpercek alatt ad eredményt. A francia cég a Forged modellcsalád részeként mutatja be.

## Órák helyett másodpercek

Az autógyártók az ütközési viselkedést általában végeselemes analízissel (FEA) vizsgálják, vagyis olyan számítógépes szimulációkkal, amelyek egy autót sok millió apró darabra bontanak. Egy futtatás órákig, a legrészletesebbek akár 24 óráig is tarthatnak. A Crashtralt 40 ezer teljes járműves ütközési szimuláción tanították, nyolc járműtípuson. Három méretben készül, 29 millió, 358 millió és 1,5 milliárd paraméterrel, és a legnagyobb a legpontosabb.

A modell egy transzformer, amely egy több millió pontból álló járműhálót néhány ezer tokenre sűrít, külön tokenekkel a hegesztésekhez és illesztésekhez. Kiadja, hogyan mozdul el minden pont, valamint a feszültséget és a maradó alakváltozást minden deformálódó elemben, 5 ezredmásodpercenként. Több mint 20 millió pontos gyári autóhálókat is kezel, és egyetlen Nvidia H200 chipen finomhangolható egy 30 millió pontos hálón.

## Eredmények

Egy korábban sosem látott teherautón a Crashtralnak 44 szimuláció kellett a célzott pontosság eléréséhez, szemben az egyetlen járművön tanított legjobb modell 108 szimulációjával. Egy a tanítóadatainál ötször finomabb hálón legalább 18-szor kevesebb szimuláció kellett neki, mint a nulláról indított tanításnak. Az 1,5 milliárd paraméteres változat nyolc, egy-egy járműre tanított szakértő modellt is felülmúlt, 2,7 százalékkal az elmozdulásban és 4,8 százalékkal a maradó alakváltozásban. Az autóban ülőket érő hatások mérőszámainál a hibája 14-23 százalékkal kisebb volt a legjobb összehasonlító modellénél.

## Partnerek és elérhetőség

A Stellantis a saját ütközési adataival teszteli a modellt, az indiai TCS informatikai cég pedig együttműködést vizsgál. „Az MI iránti bizalom a mérnökök alapos ellenőrzésével épül fel” – mondta Guglielmo Caviasso, a Stellantis alelnöke. A Crashtral korai előzetes változat. A Mistral 2027 januárjában tervezi közzétenni a nyílt súlyokat a Hugging Face-en, a tanulmány 2612.04257 számon érhető el az arXiven.

Forrás: [Mistral AI](https://mistral.ai/news/mistral-crash-dynamics), 2026. december 3.
