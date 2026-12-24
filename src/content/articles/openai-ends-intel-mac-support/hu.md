---
title: "Január 15-én megszűnik a ChatGPT és a Codex támogatása az inteles Maceken"
description: "A ChatGPT asztali alkalmazása, a Codex CLI és a Codex szerkesztőbővítménye is érintett. A telepített példányok tovább futnak, de javításra nincs garancia."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Háttérvilágítású laptop-billentyűzet"
coverCredit: "Fotó: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-hírek, apple, ai]
date: 2026-12-24 07:39
image: /articles/openai-ends-intel-mac-support/share-hu.jpg
---

Az OpenAI 2027. január 15-én három termékénél is befejezi az Intel processzoros Macek támogatását. A változás a ChatGPT asztali alkalmazását, a Codex parancssoros eszközét és a Codex kódszerkesztőkhöz készült bővítményét érinti, írta december 23-án a 9to5Mac.

A bejelentés a ChatGPT december 18-i kiadási jegyzetei között szerepel. A 9to5Mac szerint elsőként a MacMagazine vette észre.

## Mi szűnik meg, és mi működik tovább

A határnapon semmit sem kapcsolnak le. Az OpenAI azt írja, hogy a meglévő telepítéseket nem tiltja le, és a határidő után is adhat ki frissített változatokat.

A garancia viszont megszűnik. Január 15-től az OpenAI nem vállalja, hogy a programok kompatibilisek maradnak az inteles gépekkel, és a javításokat sem ígéri. Ha egy későbbi verzió összeomlik vagy egy funkció elromlik egy inteles Macen, ne számíts rá, hogy kijavítják.

Az érintett termékek:

- a ChatGPT macOS-es asztali alkalmazása
- a Codex CLI, a `codex exec` paranccsal együtt
- a Codex IDE-bővítménye

A böngészős ChatGPT-t a változás nem érinti, a szokásos beszélgetésekhez inteles Macen is használhatod. Az OpenAI súgóoldala arra is emlékeztet, hogy maga az Apple is továbblépett: a macOS 27 az első nagy rendszerverzió, amelyhez Apple chip kell.

## Nézd meg, melyik változat fut nálad

Előfordulhat, hogy Apple chipes Maceden is az alkalmazás inteles változata van telepítve, mert az Apple Rosetta nevű megoldásával ott is elindul. Ilyenkor ugyanazon a gépen egyszerűen átválthatsz a natív Apple chipes verzióra.

Az ellenőrzéshez jelöld ki az alkalmazást a Finderben, nyisd meg a File menü Get Info pontját (magyar rendszeren ennek a magyar megfelelőjét), és nézd meg a Kind, vagyis a fajta sort. Ott látod, hogy inteles vagy Apple chipes változatról van szó.

## Az automatizált feladatokra figyelni kell

A változás leginkább azokat a fejlesztőket érheti váratlanul, akik szkriptből vagy folyamatos integrációs rendszerben futtatják a `codex exec` parancsot. Ezek a feladatok gyakran olyan gépen futnak, amelyre senki sem néz rá naponta, és egy sarokban álló régi, inteles Mac miniről könnyű megfeledkezni.

A javaslat szerint érdemes megnézni, melyik feladatot melyik gép futtatja, majd az intelesekről Apple chipes Macre vagy kompatibilis linuxos gépre költöztetni a munkát. A régi gépet csak akkor állítsd le, ha az újon már minden feladat hibátlanul lefutott.

## Mit jelent ez a vállalkozásodnak

A határidőig három hét van hátra, és ennek egy része ünnep. A legtöbb cégnek elég egy rövid leltár:

- Írd össze a használt Maceket, és jelöld meg az inteleseket. A processzort az Apple menüben, a gép névjegyénél látod.
- Az Apple chipes gépeken ellenőrizd, hogy a ChatGPT natív változata van-e telepítve.
- Kérdezd meg a fejlesztőidet, fut-e a Codex valamelyik build- vagy telepítési szkriptben, és melyik gépen.
- Gépcserénél te másold át a fájlokat, kódtárakat és projekteket. A beszélgetések a fiókban maradnak, a hozzájuk tartozó fájlok viszont nem költöznek maguktól.
- Ha egy inteles Macnek szolgálatban kell maradnia, ne építs kritikus folyamatot az ott futó ChatGPT-re vagy Codexre.

Önmagában emiatt nem kell lecserélned egy olyan gépet, amely a többi feladatát jól ellátja. A ChatGPT-t böngészőben ezután is megnyithatod rajta.

Források: [OpenAI](https://help.openai.com/en/articles/20001756), [9to5Mac](https://9to5mac.com/2026/12/23/openai-is-dropping-intel-mac-support-for-chatgpt-and-codex-next-month/)
