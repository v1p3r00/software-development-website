---
title: "Változatlan tokenárakkal jelent meg az Anthropic két új modellje, a Claude Opus 5.6 és a Sonnet 5.6"
description: "Az árak az 5.5-ös verziókéval egyeznek. Az Anthropic jobb kódolási és irodai eredményekről ír, az érzékeny kérések egy része régebbi modellhez kerül."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, ai, anthropic, ai-modellek]
date: 2026-12-22 07:33
image: /articles/claude-opus-5-6-sonnet-5-6/share-hu.jpg
---

Két új MI-modellt adott ki december 21-én az Anthropic: a Claude Opus 5.6-ot és a Claude Sonnet 5.6-ot. Tokenenként mindkettő annyiba kerül, mint az 5.5-ös elődje. A fizetős Claude-csomagokban mindkét modell elérhető, a claude.ai ingyenes felhasználói pedig alapértelmezetten a Sonnet 5.6-ot kapják. Az alábbi teljesítményadatok az Anthropic saját közleményéből származnak.

## Árak és elérhetőség

Az Opus 5.6 ára egymillió bemeneti tokenenként 4 dollár, egymillió kimeneti tokenenként 20 dollár. A Sonnet 5.6 esetében ez 2, illetve 10 dollár. A modellek az Anthropic saját platformja mellett az AWS-en, a Google Cloudban és a Microsoft Foundryban is elérhetők.

Az azonos tokenár nem jelent feltétlenül azonos számlát. Az Anthropic szerint a Sonnet 5.6 a Claude Code-ban alapbeállítással nagyjából 10 százalékkal drágább, mert több eszközt használ. A fejlesztőknek arra is figyelniük kell, hogy a gondolkodás mindkét modellnél folyamatosan be van kapcsolva, és a kikapcsolását kérő API-hívások hibát adnak vissza.

## Mit mutatnak a tesztek

A parancssori munkát mérő Terminal-Bench 4.1-en az Anthropic 73,0 százalékot közöl az Opus 5.6-ra és 67,9 százalékot a Sonnet 5.6-ra. Ugyanebben a táblázatban az OpenAI GPT-6.3 Astra modellje 67,3, a Google Gemini 4 Neon modellje 65,2 százalékon áll. A FrontierCode 2.0 kódolási teszten az Opus 5.6 57,6, a GPT-6.3 Astra 44,1 százalékot ér el.

Az új modellek nem vezetnek mindenhol. Az AutomationBench 1.5-ön a Gemini 4 Neon 71,0 százalékot kapott, az Opus 5.6 63,0, a Sonnet 5.6 pedig 50,0 százalékot.

Az Anthropic egy 540 oldalnyi céges dokumentumon végzett ellenőrzést is leír. Ebben a Sonnet 5.6 az elrejtett hibák 94 százalékát találta meg, a Sonnet 5.5 pedig 65 százalékát. A közleményben idézett ügyfelek többnyire kedvezően nyilatkoznak, de az egyik tesztelő megjegyzi, hogy az Opus 5.6 több ismert sebezhetőséget talált az elődjénél, és közben több téves riasztást is adott.

## Korlátok az érzékeny témáknál

A kockázatos kéréseket osztályozó rendszerek figyelik, többek között a kiberbiztonság, a biológia és a kriptoanalízis területén. Több területen a megjelölt kérés egy régebbi modellhez kerül, és erről a felhasználó értesítést kap. Az Anthropic szerint az ellenőrzés a kiberbiztonságnál és a biológiánál a munkamenetek kevesebb mint 0,5 százalékában, a kriptoanalízisnél kevesebb mint 0,1 százalékában lép működésbe.

A cég állítása szerint azért halasztotta el az Opus 5.6 nyilvános megjelenését, hogy a biológia terén szigorúbb biztonsági szintet teljesítsen. A következő nagy előtanítást is legalább hat héttel elhalasztotta. A külső tesztelők között volt a brit AI Security Institute és a METR. Egy lábjegyzet szerint ők sem a közleményt, sem a modell rendszerkártyáját nem ellenőrizték, és nem feltétlenül értenek egyet az állításokkal.

## Mit jelent ez a vállalkozásodnak

Ha már használod a Claude-ot API-n keresztül, váltás előtt szánj időt egy rövid tesztre. Egy jellemző feladat teljes költségét hasonlítsd össze, ne csak a tokenárat, és nézd meg, hogy a kódod kikapcsolja-e a gondolkodást. A gyártói mérések kiindulópontnak jók, ezért próbáld ki a modelleket a saját dokumentumaidon vagy kódodon is. Ha a céged biztonsággal, kriptográfiával vagy élettudományokkal foglalkozik, azt is mérd fel, milyen gyakran irányítják át a jogos kéréseidet.

Forrás: [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
