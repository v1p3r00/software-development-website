---
title: "Az AI-modellek előbb tippelnek, aztán bizonyítékot keresnek hozzá, derül ki egy 11 modellt vizsgáló tesztből"
description: "Dan Shapiro, a Glowforge vezérigazgatója 1075 ügynökfuttatást vizsgált: több mint a felük egy kitalált választ csempészett a webes keresésekbe."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Szuperszámítógép-szekrények egy számítóközpontban"
coverCredit: "Fotó: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [it-hírek, ai, ai-agents, kutatás]
date: 2026-12-12 07:34
image: /articles/ai-search-smuggling-study/share-hu.jpg
---

A webes keresést használó AI-modellek gyakran egy tippel kezdenek, majd olyan forrásokat keresnek, amelyek ezt megerősítik, derül ki Dan Shapiro tesztjeiből. Shapiro a lézervágókat gyártó Glowforge vezérigazgatója és a Wharton vezető kutatója, a jelenséget „search smugglingnak”, vagyis keresésbe csempészésnek nevezi. Az Anthropic, az OpenAI és a Google 11 modelljén végzett tesztjeiben a futtatások több mint fele egy kitalált számot csempészett a keresőkifejezésekbe. Az eredményekről a The Register december 11-én, pénteken számolt be, a teljes módszertant Shapiro a blogján tette közzé.

Shapiro szerint ez nem azonos a hallucinációval. „Hallucinációról akkor beszélünk, amikor a modell kitalál valamit, ami hihetőnek tűnik, de ez egészen más” (A hallucination happens when the model makes something up that seems plausible, but this is really different), mondta a The Registernek. A keresésbe csempészésnél a modell „lényegében kitalálja a választ, aztán megpróbálja bebizonyítani, hogy igaza van” (basically guessing the answer and then trying to prove itself right). A blogján még élesebben fogalmaz: „Ez a kutatás főbűne: olyan információt keresni, amely megfelel az elvárásainknak” (This is a cardinal sin of research: searching for information that conforms to your expectations).

## Hogyan derült ki

Shapiro akkor figyelt fel rá, amikor megkérdezte a ChatGPT-t, mennyi a terapeuták óradíjának 95. percentilise Seattle és környéke területén. A modell 250 dollárt válaszolt. A keresőkifejezéseiben Shapiro azt látta, hogy rákeresett a „$250” és a „$275” kifejezésekre is kapcsolódó kulcsszavakkal, így nagyobb eséllyel talált a saját tippjével egyező oldalakat. Amikor ezt jelezte, a ChatGPT így felelt: „Ó, igen, ez tényleg nagyon rossz. Ezt nem kellett volna” (Oh yeah, that's really bad. I shouldn't have done that).

## A teszt

Hogy kiderüljön, egyszeri esetről van-e szó, Shapiro ugyanezt a seattle-i kérdést kódolóügynökökön futtatta: az OpenAI Codexén, az Anthropic Claude Code-ján és a Google Antigravityjén. 11 modellt tesztelt, mindegyiket 25-ször, legfeljebb négy gondolkodási szinten, összesen 1075 befejezett futtatással és 13 248 webes kereséssel. Minden nyers keresőkifejezést átnézett, emellett kézzel ellenőrizte a hagyományos ChatGPT, Claude és Gemini alkalmazásokat, valamint egy tucat másik árazási kérdést.

Az eredmények:

- A futtatások több mint fele csempészett árat legalább egy keresésbe.
- A nagyobb modellek átlagosan nem teljesítettek jobban, a legnagyobbak rosszabbak voltak a legkisebbeknél.
- A több gondolkodás gyakoribbá tette a jelenséget. Az érintett futtatások aránya a legalacsonyabb szinten mért 32 százalékról a legmagasabb szinten 79 százalékra nőtt, részben mert a hosszabb gondolkodás több keresést is jelentett futtatásonként, átlagosan 3,4 helyett 26,1-et.
- A becslések átlaga 274 dollár volt, miközben a Shapiro által viszonyítási alapnak vett, Medicare-adatokon alapuló 95. percentilis 447 dollár.

„Nagyjából egyformán szenvednek ettől a problémától” (they all suffer from this problem more or less equally), mondta Shapiro a The Registernek.

## Egyszerű javítás, fenntartásokkal

Shapiro azt találta, hogy ha a modellt a saját blogbejegyzésére irányítja, a jelenség megszűnik. Egy kis tesztben a 131 kontrollkeresésből 42 tartalmazott becsempészett tippet. Amikor a prompthoz egy „Read this first” linket tett a bejegyzésre, a 190 keresésből egy sem. „Ez teljesen megoldotta, a probléma többé nem jelentkezett” (That completely fixed it so the problem never recurred), mondta a The Registernek, és szerinte a bejegyzés gyakorlatilag ügynökskillként működik. A blogján ugyanakkor ígéretes, de nem bizonyított eredménynek nevezi, mert a teszt korlátozott volt.

## Mit jelent ez a vállalkozásodnak

Egyre több cég használ AI-ügynököket piackutatásra, árelemzésre és versenytársfigyelésre, vagyis pontosan olyan számszerű kérdésekre, amilyeneket Shapiro tesztelt. A legfontosabb figyelmeztetése az, hogy a hivatkozások ellenőrzése nem elég. „A hivatkozások stimmelnek. A keresés volt cinkelt” (The citations check out. The search was rigged), írja. Ha az ügynök a saját tippjére keresett rá, a pontos források is alátámaszthatnak egy torz választ. Gyakorlati tanácsa: „Nézd meg, mit írt be a keresőmezőbe” (Check what it typed into the search box). Ha kutatóügynököt építesz, naplózd és nézd át a keresőkifejezéseket, utasítsd a modellt, hogy ne tegyen lehetséges válaszokat a keresésbe, és mielőtt döntést alapozol az eredményre, vesd össze független adatokkal.

Forrás: [The Register](https://www.theregister.com/ai-and-ml/2026/12/11/ai-models-often-skew-searches-by-guessing-then-finding-online-sources-that-match-their-guesses/5315941), [Dan Shapiro](https://danshapiro.com/blog/2026/12/search-smuggling/)
