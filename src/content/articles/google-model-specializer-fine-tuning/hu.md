---
title: "A Google Research teszteli a Model Specializert, amely ügynökökkel hangol nyelvi modelleket szakértőknek"
description: "Négy együttműködő ügynök ellenőrzi az adatokat, választ finomhangolás és promptoptimalizálás között, és minden mérőszámot igazol. A szimulált futások 76 százalékában javult az eredmény."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, ai, programozás]
date: 2026-12-21 07:22
image: /articles/google-model-specializer-fine-tuning/share-hu.jpg
---

A Google Research bemutatta a Model Specializert, egy kísérleti, AI-ügynökökből álló rendszert, amellyel a szakterületi szakértők hétköznapi nyelven leírva igazíthatják saját adataikhoz a nyelvi modelleket. Peggy Bui és Andy Gao kutatók a Google Research december 18-i blogbejegyzésében mutatták be, egy arXiv-tanulmány kíséretében. A rendszer kutatási előzetes, csak korai hozzáféréssel érhető el.

## Hogyan működik

A MarkTechPost szerint a Model Specializer négy ügynök hierarchiájaként fut, egy a Google által üzemeltetett, elszigetelt sandboxban. A Processor ügynök kezeli az adatokat és a felhasználó információit. A Researcher tanulmányokat, benchmarkokat és bevált gyakorlatokat keres. A Coder írja a kódot. Az Auditor pedig minden állított mérőszámot összevet a sandbox futtatási nyugtáival, és megvétózhatja azokat az eredményeket, amelyek mögött nincs valódi kódkimenet. A Google szerint ez csökkenti azt a torzítást, amely abból ered, hogy egy modell a saját munkáját értékeli.

Egy állapotgép rögzíti a lépések sorrendjét. A rendszernek elemeznie kell az adatokat, fel kell osztania őket, mérőszámokat kell választania és le kell futtatnia egy alapváltozatot, mielőtt stratégiát választ. Ezután dönt a felügyelt finomhangolás, vagyis az SFT, az automatikus promptoptimalizálás és a hagyományos gépi tanulási alapmodellek között. Ha a hangolás nem múlja felül az alapváltozatot, a hangolatlan változat marad.

Sem a blogbejegyzés, sem a MarkTechPost nem írja le pontosan, mi alapján választ a rendszer az SFT és a promptoptimalizálás között. A blog egyik példája mutatja a logikát: egy Cochrane orvosi összefoglalókra épülő feladatnál a rendszer a promptoptimalizálást választotta az újratanítás helyett, mert a finomhangolás azzal a kockázattal járt, hogy a modell túltanulja az írásstílust, vagy kitalált állításokat ad.

## Eredmények szimulált környezetben

A Google szimulált környezetben, nyilvános és belső, anonimizált adatokkal tesztelte a rendszert. Tizenhárom adathalmazon az esetek 98 százalékában követte a helyes gépi tanulási gyakorlatot. Öt fő feladaton és 50 futtatáson a hangolás a futások 76 százalékában javította a teljesítményt a félretett tesztadatokon. Az átlagos javulás nyílt súlyú modelleknél 11,7, API-modelleknél 7,5 pont volt.

Nyílt súlyú modellként a Gemma 3 4B IT és a MedGemma 1.5 4B IT, API-n keresztül a Gemini 3.1 Flash Lite szerepelt. A legnagyobb javulás a Civil Comments toxicitási feladaton jött, 29,37 pont a nyílt súlyú modellnél, miután a rendszer kiszűrte a duplikátumokat és a macro-F1 mérőszámra váltott. A MedFact feladaton a macro-F1 53,0-ról 72,6 százalékra nőtt. A legkisebb javulás 0,39 pont volt a ChemProt feladaton.

Egy teljes futás nagyjából öt párbeszédkörből állt, és átlagosan kevesebb mint 1,5 óráig tartott, egyes feladatoknál akár körülbelül 45 percig. Százötven terheléses teszten, szimulált felhasználókkal, például kezdővel és szkeptikus szakértővel, a hibaarány 14,7-ről 5,3 százalékra csökkent. Kezdő felhasználóknál az Auditor 24-ről 4 százalékra vitte le a hibákat.

## Elérhetőség és korlátok

Nyilvános API és saját üzemeltetésű változat nincs. A hozzáférés egy korai hozzáférési űrlapon keresztül igényelhető, és a Google a korai használatot nem klinikai vagy anonimizált adatokon végzett kutatásra korlátozza. A blog hangsúlyozza, hogy az eszköz nem orvostechnikai eszköz, és hogy az eddigi eredmények mind szimulációból származnak.

## Mit jelent ez a vállalkozásodnak

A finomhangoláshoz ma is gépi tanulási mérnökök kellenek, akik sok cégnél hiányoznak. Egy olyan rendszer, amely ellenőrzi az adatokat, módszert választ és elutasítja a nem igazolt eredményeket, gyorsabbá teheti, hogy a szakterületi szakértők saját modelleket építsenek. A csapatok számára már most hasznos tanulság a felépítés: külön ügynök végzi a munkát és külön ellenőrzi, és a hangolatlan alapváltozat marad, hacsak a hangolás egyértelműen jobb nála.

Forrás: [Google Research](https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/), [MarkTechPost](https://www.marktechpost.com/2026/12/19/oogle-research-model-specializer-agentic-llm-fine-tuning/)
