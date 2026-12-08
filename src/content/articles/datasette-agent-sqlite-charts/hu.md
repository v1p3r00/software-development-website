---
title: "Datasette Agent: AI-ágens készít diagramot SQLite-adatokból"
description: "Egy bemutató szerint az AI-ágens a Datasette-ben elemzi az SQLite-adatokat és diagramot rajzol."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-09 10:00
---

Simon Willison videós bemutatót tett közzé a Datasette Agentről, amely egy MI-asszisztens nyílt forrású Datasette nevű adateszközéhez. A december 5-én, egy Datasette-adventi naptár részeként megjelent videó azt mutatja, hogyan vizsgál meg az ágens adatokat egy SQLite-adatbázisban, és hogyan lát el megjegyzésekkel grafikonokat.

https://www.youtube.com/watch?v=K3cf-0cBg9A

## Mit tud a Datasette Agent

A Datasette SQLite-ban tárolt adatok közzétételére és feltárására szolgáló eszköz. Willison szerint az új bővítmény a Datasette MI-asszisztense, amely segít elemezni és feltárni egy SQLite-adatbázisban tárolt adatokat. A felhasználó hétköznapi nyelven kérdez, az ágens pedig SQL-lekérdezéseket ír és futtat a válaszhoz. A bővítmény Willison LLM nevű szoftverét hozza be a Datasette-be, és további, új eszközöket adó bővítményekkel bővíthető.

A legújabb videó a Datasette Charts kapcsolatra összpontosít. A bemutatóban Willison arra kéri az ágenst, hogy egy grafikonon magyarázza meg az adatokban lévő hézagot, és az ágens ezt meg is teszi. A grafikonokat a datasette-agent-charts bővítmény rajzolja meg az Observable Plot könyvtárral.

## Modellek és bővítmények

A Datasette Agent a projekt szerint több száz eszközhívásra képes modellel működik. Ezek között vannak az OpenAI, az Anthropic és a Google modelljei, valamint helyben futó, nyílt súlyú modellek is. A május 21-én bejelentett első alfaváltozatot a Gemini 3.1 Flash-Lite modellel mutatták be az llm-gemini bővítményen keresztül. Helyi használatra a dokumentáció az LM Studióval kiszolgált Qwen 3.5 9B modellt említi. Egy másik bővítmény, az llm-openai-via-codex, lehetővé teszi, hogy a felhasználók külön API-kulcs helyett meglévő ChatGPT-előfizetésüket használják.

További bővítmények is vannak. Az egyik ChatGPT Images 2.0-val készít képeket. Egy másik, a datasette-agent-sprites, tartós Fly Sprites homokozóban futtat kódot. A beszélgetések Markdown formátumban exportálhatók.

Az eredeti, májusi bemutatón Willison azt kérdezte az ágenstől, mikor látott utoljára pelikánt, és az ágens olyan SQL-lekérdezést írt, amely megfigyelési bejegyzéseinek címeiben és megjegyzéseiben keresett, dátum szerint rendezve. A példaadatbázisok között van a World Resources Institute globális erőműadatbázisa és Willison blogjának mentése.

## Kipróbálás

Egy előnézeti példány az agent.datasette.io címen fut. GitHub-bejelentkezést kér, ami Willison szerint csak a visszaélések visszaszorítását szolgálja. A beállítást a [Datasette blogbejegyzése](https://datasette.io/blog/2026/datasette-agent) írja le, Willison [bemutatója](https://simonwillison.net/2026/Dec/5/datasette-agent/) pedig a videóra is hivatkozik.

Forrás: [AI.info](https://ai.info/news/datasette-agent-sqlite-analysis-chart-demo), 2026. december 7.
