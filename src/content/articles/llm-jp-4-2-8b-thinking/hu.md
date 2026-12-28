---
title: "Nyílt japán AI-modell jelent meg: az LLM-jp-4.2 8B Thinking 5,5 GB-os letöltésben is elfér"
description: "A 8,6 milliárd paraméteres modell a készítők saját tesztjében 67,14 pontot ért el, többet az előző, 33 milliárdos változatnál. A licenc Apache 2.0."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Szervizeléshez szétszedett laptop"
coverCredit: "Fotó: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-hírek, ai, japan]
date: 2026-12-28 07:23
image: /articles/llm-jp-4-2-8b-thinking/share-hu.jpg
---

A japán Nemzeti Informatikai Intézet (NII) december 25-én olyan nyílt AI-modellt adott ki, amely egy otthoni gépen is elfér. Az LLM-jp-4.2 8B Thinking nagyjából 8,6 milliárd paraméteres, a legkisebb közzétett változata 5,5 GB. Az intézet saját tesztjeiben jobb eredményt ért el, mint az előző, 33 milliárd paraméteres modell.

A fejlesztés középpontjában a japán nyelv áll, de az angolt is támogatja. A Notebookcheck szerint a licence Apache 2.0, ez megengedi az üzleti használatot, a módosítást és a továbbadást.

## A számok

Az NII egyetlen összesített pontszámot közöl. Ez öt azonos súlyú terület átlaga: tudás, következtetés, programozás, utasítások követése és ügynöki feladatok. Az utóbbinál a modell eszközöket használva, több lépésben dolgozik.

- LLM-jp-4.2 8B Thinking: 67,14
- Qwen3.5-9B, egy hasonló méretű kínai modell: 67,02
- LLM-jp-4.1 33B, az előző nagy modell: 65,16
- LLM-jp-4.1 8B, a szeptemberi közvetlen előd: 55,45

A Qwen3.5-9B-vel szembeni előny 0,12 pont, ez gyakorlatilag döntetlen. A Notebookcheck hozzáteszi, hogy következtetésben a japán modell gyengébb a Qwennél. Minden szám a fejlesztőtől származik, független mérés még nincs.

## Mi változott szeptember óta

Az új modell az LLM-jp-4.1 8B továbbtanításával készült. Az NII több tananyagot használt, és több olyan feladatot adott neki, amelynek a megoldása ellenőrizhető.

- Az utasításkövetés tanításához körülbelül 35 milliárd tokent használtak, nagyjából háromszor annyit, mint korábban.
- Mintegy 530 ezerre nőtt azoknak a válaszpároknak a száma, amelyekből a modell megtanulja, melyik a jobb válasz. Ez körülbelül 1,7-szeres bővülés.
- A megerősítéses tanulás matematikai és programozási feladatokra épült. Az Aizu Egyetem Aizu Online Judge gyűjteményéből nagyjából 20 ezer új programozási feladat készült.

A modell olyan környezetben is gyakorolt, ahol meg kellett keresnie egy szoftverhibát, ki kellett javítania, majd tesztelnie az eredményt. Az NII szerint ettől jobban teljesít ügynökként. A tanítóadatok egy része nyilvános a Hugging Face-en, ahol a licenc engedi.

## Mi kell a futtatásához

Több változat közül választhatsz. A teljes pontosságú fájl GGUF formátumban 17,2 GB, ezt a formátumot használják a népszerű helyi AI-programok. A 4 bitesre tömörített változat 5,5 GB. A tömörítés memóriát spórol, és általában ront valamennyit a pontosságon. Hogy mennyit, az a közölt pontszámokból nem derül ki.

A kontextusablak 65 536 token. Ennyi szöveget tud egyszerre kezelni, ami hosszú dokumentumokhoz is elég. A hosszú kontextushoz viszont a fájlméreten felül is kell memória.

## Mi következik

Az NII két nagyobb modellt tervez a 4.2-es sorozatban, 32B-A3B és 33B néven. A Notebookcheck jövőre várja őket. Az intézet csak annyit ír, hogy akkor adja ki, amikor elkészültek.

## Mit jelent ez a vállalkozásodnak

Egy ekkora modell a saját gépeden is elfut, így a dokumentumaid nem hagyják el a céget. Ez szerződéseknél, ügyféladatoknál és belső jegyzeteknél hasznos.

Magyar szövegekhez nem ez a kézenfekvő választás, mert japánra és angolra készült. Akkor érdekes, ha japán partnerekkel dolgozol, vagy japán dokumentumokat fordítasz.

A Notebookcheck kutatási kiadásnak nevezi, nem kész terméknek. Mielőtt éles munkára használnád, próbáld ki a saját példáidon, és a válaszait ember is ellenőrizze.

Források: [NII LLMC](https://llmc.nii.ac.jp/topics/llm-jp-4-2-8b/), [Notebookcheck](https://www.notebookcheck.net/Japan-s-new-8B-AI-model-fits-into-a-5-5-GB-download.1488763.0.html), [Hugging Face](https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking)
