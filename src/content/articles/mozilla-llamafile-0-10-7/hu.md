---
title: "Három hónap után új Llamafile-verziót adott ki a Mozilla"
description: "A Llamafile egyetlen futtatható fájlba csomagol egy nyelvi modellt."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt forráskód, AI]
date: 2026-12-05 14:15
---

A Mozilla kiadta a Llamafile 0.10.7-et, az egyetlen fájlból futó AI-modellfuttatója első frissítését szeptember óta. A Phoronix 2026. december 5-én írt a kiadásról, megjegyezve, hogy ezzel három hónapos szünet ért véget.

## Mi a Llamafile

A Llamafile egy nagy nyelvi modellt és a futtatásához szükséges szoftvert egyetlen futtatható fájlba csomagol. A népszerű nyílt forráskódú llama.cpp futtatómotort a Cosmopolitan Libc-vel kombinálja, amellyel ugyanaz a bináris a legtöbb operációs rendszeren és processzorarchitektúrán telepítés nélkül fut. A projekt Mozilla Builders projektként indult, most a Mozilla.ai tartja karban, amely a 0.10.0-s verziótól új build-rendszerrel építette újra, hogy közelebb maradjon a friss llama.cpp-kiadásokhoz.

## Mi új a 0.10.7-ben

A FOSSWire összefoglalója szerint a fő változás egy jóval újabb llama.cpp alapra való átállás. Ezzel a felső motor modelltámogatási és teljesítménybeli fejlesztései bekerülnek a Llamafile-ba, amely a három hónapos szünet alatt lemaradt.

A kiadás döntési modellek támogatását is hozza a parancssori és a csevegő módban, valamint szerverfejlesztéseket. A beépített beszédfelismerő komponens, a Transcribe.cpp a 0.4.1-es verzióra frissült. A 0.10-es sorozatban korábban a Mozilla.ai egy Transcribe.cpp-re épülő Transcribefile eszközt is hozzáadott. A windowsos felhasználók javításokat kapnak, a dokumentációt pedig az új felhasználók és fejlesztők számára átdolgozták.

## Agentfile

A kiadás leginkább előremutató része az Agentfile, egy nagyon korai parancssori ágens. Az Agent.cpp-re épül, a Mozilla.ai egy külön, C++-ban írt helyi ágensekre szánt projektjére, amely a llama.cpp-n futó kis nyelvi modellekre összpontosít. Davide Eynard, a Mozilla.ai munkatársa fejleszti. Az ötlet ugyanazt a mintát követi, mint maga a Llamafile: önálló eszköz, amely a felhasználó saját gépén fut, nem egy felhős szolgáltatást hív.

## Miért fontos

A Llamafile ugyanazokért a felhasználókért verseng, mint más helyi AI-eszközök, például az Ollama és az LM Studio. A Llamafile erőssége, hogy egy modell egyetlen, szinte bárhol futó fájlként osztható meg. Értéke attól függ, mennyire tartja a lépést a gyorsan változó llama.cpp-vel, így egy hosszú kiadási szünet az újabb modellek hiányát jelenti. A 0.10.7-tel a projekt ismét felzárkózott, az Agentfile pedig jelzi, merre vinné tovább a Mozilla.ai.

Erről írt még a [FOSSWire](https://fosswire.org/news/mozilla-ships-llamafile-0107-with-newer-llamacpp-base-and-ea).

Forrás: [Phoronix](https://www.phoronix.com/news/Llamafile-0.10.7), 2026. december 5.
