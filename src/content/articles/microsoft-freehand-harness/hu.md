---
title: "A Microsoft Freehand keretrendszere jobb eredményt ért el a Codexnél és a Claude Code-nál"
description: "A preprint szerint jobb eredményt adott, mint a modellek saját környezete, 49 százalékkal kisebb költséggel. Nincs lektorálva."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-19 04:00
---

A Microsoft Research kutatói kiadták a Freehandet, egy nyílt forráskódú ügynöki keretrendszert, amely szerintük jobb a nagy MI-laborok hivatalos keretrendszereinél. A „Freehand: The Bitter Lesson Comes to Agent Harnesses” (arXiv:2612.02442) című előzetes tanulmányt december 1-jén tette közzé egy tízfős csapat Zezi Zeng és Chong Luo vezetésével. A tanulmányt még nem lektorálták.

## Adj a modellnek egy parancssort, és ne zavard

Az ügynöki keretrendszer az a szoftver a modell körül, amely eszközöket ad neki, nyilvántartja a beszélgetést, és eldönti, mikor álljon le. A szerzők szerint a bevett keretrendszerek túl sok mindent rögzítenek előre: a promptokat, az eszközkészletet, az időkorlátokat és azt, hogy mikor tömörítsék a régi kontextust. Ezeket az előbeállításokat a gyengébb modellek mankójának és az élvonalbeli modellek ketrecének nevezik. A cím a „keserű leckére” utal, Richard Sutton MI-kutató esszéjére, amely szerint hosszú távon a több számítást kihasználó általános módszerek legyőzik a kézzel írt szabályokat.

A Freehand egyetlen szabályt követ: a modell kapjon egy parancssort, saját memóriát és egy mérőt, minden mást pedig döntsön el maga. A rendszerprompt nagyjából 200 szavas, és csak a futtatókörnyezetet írja le, munkafolyamatok és viselkedési szabályok nélkül. Egyetlen bash eszköz van, és a modell minden parancsnál maga állítja be az időkorlátot. A beszélgetési előzményeket a modell maga szerkesztheti, rögzített küszöbnél bekövetkező automatikus tömörítés nélkül. Minden kör után egy mérő mutatja a kontextus méretét, a felhasznált tokeneket, a költséget és az eltelt időt.

## Eredmények

A csapat a Freehandet a GPT-6-astra, a Claude Opus 5.5 és a Gemini 4 Carbon modellel tesztelte öt mérésen: Terminal-Bench 4, Terminal-Bench Science, Agents' Last Exam, OSWorld 2.1 és AutomationBench. Mind a 11 beállításban a legmagasabb pontszámot érte el a legalacsonyabb költséggel. A laborok saját keretrendszereihez, a Codexhez, a Claude Code-hoz és a Gemini CLI-hez képest átlagosan 5,1 ponttal jobban teljesített 49 százalékkal kisebb költséggel, a többi keretrendszer pedig 17-62 százalékkal tovább dolgozott. Az OpenCode-ot, a Pit és a DeepSeek Harnesst is megelőzte. Kisebb, olcsóbb modellekkel viszont ismét a laborok saját keretrendszerei bizonyultak jobbnak.

A Freehand MIT-licenccel érhető el a GitHubon, a microsoft/FreeHand tárolóban, terminálos és webes felülettel, valamint béta asztali alkalmazással.

Forrás: [Hugging Face Papers](https://huggingface.co/papers/2612.02442), 2026. december 1.
