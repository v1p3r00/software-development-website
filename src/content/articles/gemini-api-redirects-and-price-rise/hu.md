---
title: "Átirányítják a Gemini 2.5 API-hívásokat, kétszeresére drágul a Gemini 4 Carbon és Argon"
description: "A régi Gemini 2.5 modellnevek újabb modellekre mutatnak, és egyes paraméterváltozások elronthatják a meglévő kódot."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-22 00:00
---

A Google kivezetett két régebbi Gemini-modellt a fejlesztői API-ból, és megemelte a legújabbak árát. 2026. december 1-jétől a gemini-2.5-pro modellnek küldött kérések a gemini-3.8-flash modellhez, a gemini-2.5-flash modellnek küldöttek pedig a gemini-3.5-flash-lite modellhez kerülnek. Az átirányított kéréseket annak a modellnek az árán számlázzák, amelyik végül kiszolgálja őket. A Google november 2-án küldte ki a kivezetésről szóló értesítést.

Az átirányítás tönkreteheti a meglévő kódot. A Google átállási útmutatója szerint átnevezték a gondolkodást szabályozó paramétert, néhány mintavételi paramétert megszüntettek, a függvényhívásokat pedig szigorúbban ellenőrzik. A Google már júliusban elavultnak nyilvánította az újabb modelleknél a temperature, top_p és top_k mintavételi beállításokat. Akik még a 2.5-ös neveket hívják, futtassák újra a tesztjeiket, és frissítsék a kéréseiket.

Ugyanezen a napon lejártak a Gemini 4 Carbon és a Gemini 4 Argon bevezető árai. Mindkét modell ára millió bemeneti tokenenként 2 helyett 4 dollár, millió kimeneti tokenenként a gondolkodással együtt 10 helyett 20 dollár, a gyorsítótárazott bemenet pedig 0,10 helyett 0,20 dollár. Egy 10 millió bemeneti és egymillió kimeneti tokenből álló feladat így nagyjából 30 helyett 60 dollárba kerül. Az újabb Gemini 4 Neon tokenenként nagyjából 25 százalékkal olcsóbb a Carbonnál és az Argonnál. A Gemini 3.8 Flash ára 2027. január 1-jén emelkedik.

Forrás: [Google](https://ai.google.dev/gemini-api/docs/deprecations), 2026. december 1.
