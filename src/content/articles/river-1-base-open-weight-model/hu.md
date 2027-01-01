---
title: "Letölthető a River-1-Base, a River AI 2,66 billió paraméteres nyílt súlyú modellje"
description: "A cég szerint négy ember építette nagyjából 60 nap alatt. Üzleti célra is használható, de nyers alapmodell, nem kész csevegő."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-hírek, ai, open-source]
date: 2027-01-01 07:32
image: /articles/river-1-base-open-weight-model/share-hu.jpg
---

A River AI 2026. december 31-én kiadta a River-1-Base nyelvi modellt. 2,66 billió paramétere van, vagyis ennyi állítható értékben tárolja, amit megtanult. A súlyait bárki letöltheti a Hugging Face oldaláról. A cég szerint egy négyfős csapat építette nagyjából 60 nap alatt.

A lenti teljesítményadatok mind a River AI saját beszámolójából származnak. Független tesztet egyelőre nem találtunk.

## Nagy modell, de egyszerre csak kis része dolgozik

A River-1-Base úgynevezett szakértők keveréke (mixture of experts). A modell sok specializált részből áll, és egy-egy szövegdarabhoz csak néhányat használ. A 2,66 billió paraméterből tokenenként 52,8 milliárd aktív, nagyjából minden ötvenedik. Egy válasz így jóval kevesebb számítást igényel, mint amennyi a teljes méretből következne.

Egyszerre legfeljebb egymillió tokent tud kezelni, ebbe több vastag könyv vagy egy nagy kódbázis is belefér.

## Mi kellett a tanításhoz

A River AI ezeket a számokat közli:

- 2304 NVIDIA GB300 GPU
- 15,42 billió tokennyi tanítószöveg
- körülbelül 1,38 millió GPU-óra
- becsült költség: 6-7,5 millió dollár, az óradíjtól függően

A becslés a gépidőre vonatkozik. A fejlesztés teljes költségét nem mutatja, mert a fizetések, a korábbi kísérletek és az adatok külön tételek.

A beszámoló a gyakorlati gondokra is kitér. A csapat ellenőrzései 544 577 tanítási lépés alatt két olyan hardverhibát fogtak meg, amelynél egyetlen bit átbillent.

## Eredmények és gyenge pontok

A River AI a DeepSeek-V4-Pro-Base modellhez méri a sajátját. Azt 33 billió tokenen tanították, több mint kétszer annyin. A cég szerint:

- a SWE-bench Verified egyik programozási tesztjén a River 59,91, a DeepSeek 44,40 százalékot ért el
- a MATH teszten 82,18 az arány a 71,24-gyel szemben
- a nehéz tudományos kérdésekből álló GPQA Diamondon 57,07 az 51,52-vel szemben

A szerzők saját, nem nyilvános tesztet is készítettek 2026 decemberében megjelent kódokból és kutatási cikkekből, hogy egyik modell se láthassa előre az anyagot. A River a legtöbb részen a legkisebb hibával végzett. Néhány részen a Kimi K3.1 Pro volt jobb, például a kis programozási nyelveknél.

A beszámoló a hiányosságokat is felsorolja. A River-1-Base a SimpleQA és a TriviaQA ismeretteszteken elmarad a DeepSeektől, és gyengébben idézi fel a többnyelvű webes tartalmakat. Az első húsz réteg egységeinek nagyjából negyede inaktív maradt.

## Mit enged a licenc

A River Open Model License engedi az üzleti használatot, a kutatást, a továbbtanítást és a terjesztést. Van egy látható feltétele: a belőle készült modellek nevében szerepelnie kell a „River” szónak. A nyílt súly azt jelenti, hogy a kész modell elérhető. Ebből nem következik, hogy a tanítóadatok is nyilvánosak.

## Mi jön ezután

Ez egy alapmodell. Szöveget folytat, de utasítások követésére és beszélgetésre nem tanították. A következő lépést a River AI az API-ján keresztül kínálja, ahol az ügyfelek a cég felhőjében vagy saját gépparkon szabhatják magukra a modellt.

## Mit jelent ez a vállalkozásodnak

- **Ez nem kész asszisztens.** Ha csevegőre vagy levélíró segítségre van szükséged, válassz utasításokra betanított modellt.
- **Számolj a hardverrel.** Ekkora modell nem fut el irodai gépen vagy egy videokártyás szerveren. A legtöbb kis cégnek egy bérelt szolgáltatás a reális út.
- **Nézd meg a névszabályt.** Ha terméket építesz rá, a „River” kötelező használata a márkádat is érinti. Olvasd el a licencet, mielőtt belevágsz.
- **Próbáld ki magyarul.** A szerzők maguk is gyengébb többnyelvű tudásról írnak, ezért saját szövegeken teszteld, mielőtt döntesz.

Forrás: [River AI](https://river.ai/river-1-base)
