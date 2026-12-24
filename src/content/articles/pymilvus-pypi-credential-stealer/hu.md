---
title: "Jelszólopó került a PyMilvus 3.0.6-os verziójába, a 3.0.5 a biztonságos"
description: "A Milvus adatbázis hivatalos Python-csomagja nagyjából 30 percig volt fertőzött. Egy hiba miatt a kártevő nem tudta elküldeni az adatokat."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, programming, supply-chain]
date: 2026-12-24 07:14
image: /articles/pymilvus-pypi-credential-stealer/share-hu.jpg
---

Támadók hitelesítő adatokat lopó kódot rejtettek a PyMilvus 3.0.6-os verziójába. Ez a Milvus vektoradatbázis hivatalos Python-csomagja. Az esetről december 22-én számolt be a The Hacker News. A fertőzött verzió körülbelül 30 percig volt elérhető a PyPI-n, a Python-csomagok fő tárhelyén, aztán eltávolították. Az utolsó biztonságos verzió a 3.0.5.

A Milvust a Zilliz fejleszti. Az ilyen vektoradatbázisokat gyakran használják AI-alkalmazásokban, hogy jelentés alapján lehessen keresni a dokumentumokban.

## Hogyan jutottak be a támadók

A csomag a projekt saját kiadási rendszerén keresztül jelent meg. A beszámoló szerint a támadás egyetlen módosításra vezethető vissza, amelyet a projekt `sre-ci-robot` nevű automatikus fiókja végzett. Ez több mint 160 sort adott a `pymilvus/__init__.py` fájlhoz.

A támadók ezután a meglévő kiadási folyamatot és a PyPI Trusted Publishing funkcióját használták. Ezzel egy projekt tárolt jelszó nélkül tud csomagot kiadni. A funkció igazolja, hol készült a csomag, azt viszont nem látja, hogy káros-e a benne lévő kód.

Ezt megelőzően egy tesztverzió, a 3.1.0rc122 is felkerült a TestPyPI-ra.

## Mit keresett a kártevő

A kód azonnal elindult, amint egy program importálta a csomagot. Ezeket kereste:

- felhős hitelesítő adatok
- forráskódtárak hozzáférési tokenjei
- környezeti változók
- AI-fejlesztőeszközök belépési adatai, köztük a Claude Code, a Gemini CLI, az OpenCode és az OpenClaw

Az adatokat titkosítatlan kapcsolaton küldte volna el egy szerverre, de idáig nem jutott el. Kunal Singh, a SafeDep biztonsági cég munkatársa szerint a kártevő hibás, a fájlok gyűjtése közben összeomlik, és nem éri el a küldést végző kódot.

Az esetről az Aikido, az Endor Labs, a JFrog, az OX Security, a Socket és a StepSecurity is közölt elemzést.

## Hasonló támadás érte az Open Interpretert

A The Hacker News egy második, hasonló esetet is leír. Az Open Interpreter projekthez írási joggal rendelkező fiók három kódtárba tett fel automatikus munkafolyamatokat. Ezek 22 titkos adatot kerestek, köztük az Apple, az Azure és az AWS kiadási hozzáféréseit. Lehet, hogy magát a fiókot is feltörték.

A támadók mindkét esetben rövid életű ágakban dolgoztak, amelyek neve az i betűből és egy számból állt. A minta a Redist, a Juliát és a Bexet érintő esetekre is illik. Az elnevezés az ARTEX nevű, behatolási tesztekre készült AI-eszközére hasonlít. A SafeDep szerint a nyomok nem bizonyítják, hogy AI-ügynök vagy egyetlen támadó állna az esetek mögött.

## Mit jelent ez a vállalkozásodnak

Ha a cégednél Milvusra épülő AI-kereső vagy chatbot fut, még ma nézesd át ezeket a fejlesztőddel:

- Keressétek meg a 3.0.6-os verziót a függőségi fájlokban, a telepített csomagok között, a konténerekben és a build naplókban.
- Ha megvan, töröljétek, rögzítsétek a verziót 3.0.5-re, és üres gyorsítótárral építsétek újra a környezetet.
- Cseréljetek le minden jelszót, kulcsot és tokent, amely az érintett gépről elérhető volt. Az ismert hiba miatt a lopás nem valószínű, de a kulcscsere olcsóbb, mint a tévedés.
- Nézzétek át a felhős és a forráskódos fiókok belépési naplóit.

A tanulság minden Python-projektre érvényes. Rögzíts pontos verziókat, és várj néhány napot, mielőtt átállsz egy új kiadásra. Ebben az esetben egyetlen óra késés is elég lett volna.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html)
