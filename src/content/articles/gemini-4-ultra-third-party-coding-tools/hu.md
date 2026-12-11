---
title: "A Google kísérleti programjában az AI Ultra előfizetők külső kódolóügynökökben, például az Ampben és az OpenCode-ban is használhatják a Gemini 4-et"
description: "Január 9-ig a Google AI Ultra előfizetők külön havi keretet kapnak, hogy hét külső kódolóeszközben futtassák a Gemini 4 modelleket, felár nélkül."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, programozás, google]
date: 2026-12-11 07:21
image: /articles/gemini-4-ultra-third-party-coding-tools/share-hu.jpg
---

A Google kísérleti programot indított, amelyben a Google AI Ultra előfizetők a személyes csomagjukban foglalt Gemini 4 modelleket kiválasztott külső kódolóeszközökben és ügynökökben is használhatják, külön API-díj fizetése nélkül. A programot december 9-én, szerdán jelentette be Seth Odoom és Evan Otero, a Google DeepMind munkatársai a Google blogján, és 2027. január 9-ig tart. A 9to5Google kezdeti, 30 napos kísérletként írt róla.

Induláskor hét eszköz támogatott: az Amp, a Vercel fx nevű eszköze, a Hermes Agent, az omp, az OpenClaw, az OpenCode és a Pi. A Google szerint a program világszerte elérhető mindenhol, ahol a Google AI Ultra és a Gemini API is támogatott, és a cég semmilyen felárat nem kér érte, bár maguk az alkalmazások saját tárhelyükért vagy funkcióikért kérhetnek díjat.

## Milyen modellek, mekkora keret

Az előfizetők külön havi keretet kapnak ezekhez az alkalmazásokhoz, ennek méretét a Google nem hozta nyilvánosságra. Négy modell érhető el: a Gemini 4 Carbon, amelyet a Google a legerősebb érvelő modelljének nevez hosszú projektekhez, mély hibakereséshez és összetett kutatáshoz, a Gemini 4 Neon a mély érveléshez gyors befejezéssel, a Gemini 4 Hydrogen a mindennapi interaktív kódoláshoz és ügynökös munkafolyamatokhoz, valamint a Gemini 3.5 Flash-Lite a gyors keresésekhez és könnyű háttérfeladatokhoz.

A keret nem érinti a Google Antigravity, a Gemini alkalmazás és a Google AI Studio használati korlátait. A Google szerint az Antigravity "marad az elsődleges otthon" (remains the primary home) az Ultra csomagban végzett nagy volumenű napi kódoláshoz, ott vannak a legmagasabb heti korlátok és a legmélyebb Gemini 4 integráció. Ha a külső alkalmazásokra szánt keret elfogy, Gemini API-kulcsot köthetsz be, vagy felhasználhatod az Ultra előfizetéshez tartozó havi API-krediteket. A 9to5Google szerint az Ultra havi 99,99 dollárba kerül az Ultra 5x, és 199,99 dollárba az Ultra 20x szinten.

## Hogyan működik, és ki használhatja

A támogatott alkalmazásban megnyitod a modellszolgáltató beállításait, és Gemini API-kulcs helyett a Google AI Ultra csomagot választod. Megnyílik egy böngészőablak, kiválasztod a személyes Google-fiókodat, és jóváhagyod. A Google hangsúlyozza, hogy a kapcsolat kizárólag a modellek futtatására szolgál: az alkalmazás nem fér hozzá a Gmailhez, a Google Drive-hoz, a Google Chathez, a Gemini-csevegésekhez, a Cloud Billinghez vagy az API-kulcsokhoz. Az alkalmazásokat bármikor leválaszthatod.

A kísérlet az egyéni Ultra előfizetőknek és a személyes @gmail.com fiókkal rendelkező családi csomagkezelőknek szól. A családi csoport további tagjai, a Google AI Pro és Plus előfizetők, valamint a Workspace, Education és Ultra for Business fiókok egyelőre kimaradnak. A Google a nem hivatalos kerülőutakat is egyértelműen elutasítja. "Ez az integráció hivatalosan támogatott, és elkülönül a Google Antigravitytől" (This integration is officially supported and separate from Google Antigravity), áll a bejegyzésben, amely hozzáteszi: "Egy Antigravity-belépés vagy nem hivatalos bővítmény újrahasználata külső alkalmazásban továbbra is sérti az Antigravity felhasználási feltételeit" (Reusing an Antigravity login or unofficial plugin in a third-party app remains against Antigravity's Terms of Service).

## Miért csinálja ezt a Google

A kísérlet a Gemini 4 Neon erős fogadtatását követi. "A Gemini 4 Neon fogadtatása hihetetlen volt" (The reception to Gemini 4 Neon has been incredible), írja a Google. Ha az előfizetők a népszerű külső kódolóügynökökbe is magukkal vihetik a csomagjukat, a Gemini olyan fejlesztőkhöz is eljut, akik ezeket az eszközöket a Google saját Antigravityje helyett használják. A Google szerint a kísérlet alatt gyűjtött visszajelzések döntik el a folytatást, köztük egy lehetséges meghosszabbítást és további partnereket. A támogatott alkalmazások, modellek, korlátok és csomagok változhatnak.

## Mit jelent ez a vállalkozásodnak

Ha fejlesztőként már fizetsz az Ultráért, ez ingyenes lehetőség arra, hogy a megszokott ügynöködben kipróbáld a Gemini 4-et. Cégek számára viszont az apró betűs rész a fontosabb. Maga a Google is fizetős Gemini API-kulcsot javasol munkahelyi vagy kereskedelmi kódhoz, és az üzleti fiókok ki vannak zárva a kísérletből. Ha a csapatod fejlesztői személyes Ultra csomagot kötnek olyan kódolóügynökökhöz, amelyek céges repókon dolgoznak, az kívül esik azon, amire a Google a programot szánta, és a saját adatkezelési szabályaidon is. Érdemes már most világos szabályt hozni arról, mely MI-szolgáltatók és fiókok férhetnek hozzá a céges kódhoz.

Forrás: [Google](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/), [9to5Google](https://9to5google.com/2026/12/09/google-ai-ultra-gemini-agents/)
