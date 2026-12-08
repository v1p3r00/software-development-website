---
title: "Elérte az 1.0-s verziót a helyi AI-t futtató Moose GNOME-alkalmazás"
description: "GTK-ra és libadwaitára épül, a modelleket az Ollamán keresztül futtatja."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, nyílt forráskód, AI]
date: 2026-12-06 13:15
---

A Moose, a helyi és felhős AI-modellekhez készült GNOME-os csevegőalkalmazás elérte az 1.0-s verziót, írta a Phoronix december 6-án. Az alkalmazás GTK-ra és libadwaitára épül, így illeszkedik a GNOME asztal kinézetéhez, a helyi modelleket pedig az Ollamán keresztül futtatja. Ingyenes Flatpakként érhető el a Flathubon x86_64-es és ARM64-es Linuxra.

## Elsősorban helyben, opcionálisan felhőben

A Moose az Ollamán keresztül a felhasználó saját gépére tölt le és ott futtat modelleket. Ez lehet egy olyan Ollama-példány, amelyet maga a Moose kezel a Flatpakon belül, vagy egy már telepített Ollama. Modelleket a Hugging Face-ről is le lehet tölteni. Aki nagyobb modelleket szeretne, saját API-kulccsal felhőszolgáltatásokat is csatlakoztathat, például az OpenRoutert, a Mistral AI-t vagy a DeepSeeket. A Local Only mód minden feldolgozást a gépen tart, és kikapcsolja a webes eszközöket. A csevegések, piszkozatok és fájlok helyben tárolódnak.

## Újdonságok az 1.0-ban

A legnagyobb újítás a képkezelés. A kiadási megjegyzések szerint mostantól a gépen lehet képeket létrehozni, szerkeszteni és felnagyítani, letöltött modellekkel. A Moose helyi szövegfelismeréssel a fotókból és szkennelt PDF-ekből is ki tudja nyerni a szöveget, a látásra képes modellek pedig kérdésekre válaszolnak a fotókról.

A rendszerezés is javult: a csevegések mappákba húzhatók, az oldalsáv átláthatóbb lett, a billentyűparancsok pedig a beállításokban testre szabhatók. A webes keresés és a számológép több olyan felhős modellel működik, amely támogatja az eszközhívásokat. Egy kontextusmérő mutatja, hogy a csevegés mennyit használ a modell kontextusablakából, a szöveg és a képletek pedig megbízhatóbban jelennek meg. A csevegésekből jelentés, táblázat vagy prezentáció is készíthető.

## Gyorsan fejlődő projekt

A Moose fiatal. Első, 0.1.0-s kiadása májusban még csak helyi AI-modellekkel tudott csevegni az Ollamán keresztül. Azóta kapott Flatpakon belül kezelt Ollamát, Markdownt, csevegésenkénti profilokat, keresést és exportot, Vulkan-alapú GPU-gyorsítást, fájl- és képcsatolást, felhőszolgáltatókat és fájlböngészőt.

A Moose más helyi AI-ra épülő GNOME-alkalmazások mellé érkezik, mint az Alpaca és a Newelle. Aki natív asztali csevegőalkalmazást szeretne, amely a saját gépén tartja az adatokat, egyre több közül választhat. A Moose a [Flathubról](https://flathub.org/apps/io.github.moooossee.Moose) telepíthető, a forráskódja a [GitHubon](https://github.com/moooossee/moose) van.

Forrás: [Phoronix](https://www.phoronix.com/news/GNOME-Moose-1.0), 2026. december 6.
