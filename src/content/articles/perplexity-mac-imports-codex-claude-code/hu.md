---
title: "A Perplexity Mac-alkalmazása már átveszi a projekteket, skilleket és csatlakozókat a Codexből és a Claude Code-ból"
description: "A Perplexity Macen felajánlja a Codex és a Claude Code projektjeinek, skilljeinek és csatlakozóinak átvételét, napokkal a Perplexity for Engineering után."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, mi, fejlesztői eszközök, perplexity]
date: 2026-12-20 07:32
image: /articles/perplexity-mac-imports-codex-claude-code/share-hu.jpg
---

A Perplexity Mac-alkalmazása mostantól projekteket, skilleket és csatlakozókat tud importálni a konkurens MI-alapú kódolóeszközökből, köztük az OpenAI Codexéből és az Anthropic Claude Code-jából. A 9to5Mac december 19-i beszámolója szerint az alkalmazás felismeri, milyen más MI-appok vannak telepítve, és felajánlja a beállításaik átvételét, így a fejlesztőknek nem kell elölről felépíteniük a munkakörnyezetüket. A funkció két nappal azután érkezett, hogy a Perplexity elindította saját kódoló ágensét, a Perplexity for Engineeringet.

## Mi jön át és mi nem

A 9to5Mac szerint az importálási ajánlat magától megjelenik, ha az alkalmazás más MI-eszközöket talál a gépen. A Perplexity Beállítások menüjének Import pontjában kézzel is kiválasztható, mit hozzon át. A cikk egyik képén forrásként a Claude, a ChatGPT, a Grok Build és az Antigravity is szerepel.

Projekt importálásakor az utasításfájl is átkerül, a benne lévő fordítási és tesztelési utasításokkal együtt. Az importált csatlakozókhoz újra be kell jelentkezni. Az importálás egyszeri másolás, nem szinkronizálás. A 9to5Mac szerint a Codexben később végzett módosítások nem jelennek meg a Perplexityben.

A csevegési előzmények kérdésében eltérnek a források. A 9to5Mac azt írja, hogy a csevegések nem jönnek át, és a beszélgetések a Codexben maradnak, a Perplexity súgóoldala a Perplexity for Engineeringről viszont a csevegéseket is felsorolja azok között, amelyek a Claude Code-hoz és a Codexhez hasonló eszközökből importálhatók.

## Röviden a Perplexity for Engineeringről

A december 17-én indult Perplexity for Engineering lehetővé teszi, hogy a Perplexity Computer nevű ágense kódot írjon, teszteljen és ellenőrizzen, valamint pull requesteket készítsen elő. A súgóoldal szerint maga az ágens a Perplexity felhőjében fut, az eszközei viszont, például a parancsok, a fájlszerkesztés és a tesztek, ott futnak, ahol a felhasználó választja: a Macen, egy csatlakoztatott fejlesztői gépen vagy GPU-szerveren, illetve a Perplexity felhőjében. Feladatonként választható modell, és üzenetek között is lehet váltani anélkül, hogy elveszne a munkamenet előzménye.

A munkamenetek a Mac-alkalmazásból vagy a macOS-re és Linuxra elérhető Perplexity CLI-ből indíthatók, és a weben, valamint az iOS- és Android-alkalmazásban követhetők és folytathatók. A funkció a Computert tartalmazó Pro, Max és Enterprise csomagok része, és a csomag Computer-keretéből fogy. Az Enterprise szervezeteknél még fokozatosan érkezik.

## További változások a Mac-alkalmazásban

A Mac-alkalmazásban beépített böngésző is van, külön a Perplexity Comet böngészőjétől. A Shift-Command-B oldalpanelt nyit, ahol a források a válaszok mellett nézhetők meg. Egy másik böngészőből sütik, jelszavak, bővítmények és előzmények is importálhatók, és külön állítható, hol nyíljanak meg a linkek, és melyik böngészőt használja a Computer a feladatokhoz. Kódolási projekteknél az oldalpanel terminált, a projekt fájljait és a Computer által végzett módosításokat is mutathatja. A 26.50.0-s verziótól az Allowed folders beállítással korlátozható, hol hozhat létre, szerkeszthet és törölhet fájlokat a Computer. Ez alapból ki van kapcsolva.

## Mit jelent ez a vállalkozásodnak

A kódoló MI-eszközök keményen versenyeznek azokért a fejlesztőkért, akik már időt fektettek egy másik eszköz skilljeibe, csatlakozóiba és projektutasításaiba. Az importálás csökkenti a váltás költségét, így a csapatok valós munkán hasonlíthatják össze az eszközöket. Importálás előtt érdemes ellenőrizni, mely csatlakozók és hitelesítő adatok kerülnek át egy projekttel, hiszen mindegyikhez újra be kell jelentkezni, és bekapcsolni az Allowed folders beállítást, hogy az ágens ne férjen hozzá érzékeny mappákhoz.

Forrás: [9to5Mac](https://9to5mac.com/2026/12/19/perplexity-for-mac-import-codex-claude-code/), [Perplexity Help Center](https://www.perplexity.ai/help-center/en/articles/2026121702-what-is-perplexity-for-engineering)
