---
title: "A Visual Studio Code 1.118 automatikus modellválasztást hoz a Copilot CLI-be"
description: "A szerkesztő mostantól maga választ modellt a Copilot parancssori feladataihoz."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-hírek, fejlesztőeszközök, AI]
date: 2026-04-30 02:15
---

A Microsoft Visual Studio Code 1.118 automatikus modellválasztást hoz a Copilot CLI-be, billentyűparancsokat az ágensmunkamenetek közötti váltáshoz, és választható TypeScript 7.0 előzetest. A Help Net Security 2026. április 30-án számolt be a kiadásról, amely akkor Insiders buildként volt elérhető.

## A Copilot CLI választja a modellt

A legnagyobb változás a Copilot CLI-t érinti, a GitHub Copilot parancssori változatát, amelyet a VS Code ágensmunkamenetekhez a háttérben is futtathat. Mostantól kérésenként automatikusan választhat modellt. A csevegőpanel válaszai mellett jelvény mutatja, melyik modell kezelte őket, így a fejlesztők látják, melyik modell írta a választ.

Egy technikai változás a háttérben egyszerűsíti a csomagolást. A Copilot CLI SDK a `node-pty` terminálkönyvtárat mostantól magától a VS Code-tól kapja a `hostRequire` segítségével, így bináris fájljait már nem kell külön prebuilds mappába másolni.

## Az Agents alkalmazás

A VS Code ágensmunkamenetekhez tartozó nézete két fejlesztést kap. A munkamenetek címe mostantól a Copilot CLI SDK munkamenetcím-API-jaiból származik, így könnyebb megkülönböztetni őket. A fejlesztők Ctrl+1, Ctrl+2 és hasonló billentyűparancsokkal válthatnak a munkamenetek között, ami akkor segít, ha egyszerre több ágens dolgozik különböző feladatokon.

## Csevegés testreszabása és TypeScript 7.0

A csevegés testreszabási menüje mostantól minden opcióhoz leírást mutat, ezzel a 295151-es GitHub-hibajegyre reagálnak, ahol a felhasználók világosabb magyarázatot kértek.

A TypeScript-fejlesztők számára egy új, választható beállítás a TypeScript 7.0 éjszakai buildjeire állítja át a szerkesztőt. Ebben a főverzióban a Microsoft Go nyelvre portolja a TypeScript fordítóját és nyelvi szolgáltatását, sokkal gyorsabb buildeket és szerkesztői válaszidőt célozva. A stabil TypeScript-szolgáltatás továbbra is elérhető, így a fejlesztők kipróbálhatják az új verziót, és visszaválthatnak.

## Először az Insidersben

A változások először az Insiders csatornán jelentek meg, ahol a Microsoft naponta szállít új VS Code-funkciókat, mielőtt azok a havi stabil kiadásba kerülnek. A Help Net Security beszámolója nem említ biztonsági javításokat ebben a verzióban.

## Miért fontos

A VS Code a legszélesebb körben használt kódszerkesztő, és a Microsoft MI-ágensek központjává alakítja. Az automatikus modellválasztás és a gyorsabb munkamenetváltás ugyanabba az irányba mutat: a fejlesztők várhatóan több MI-asszisztenst futtatnak párhuzamosan, és az eszközre bízzák, melyik modell illik az adott feladathoz, miközben továbbra is látják, mi történt.

Erről írt még: [A VS Code a GitHubon](https://github.com/microsoft/vscode/issues/295151)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/04/30/visual-studio-code-1-118-released/), 2026. április 30.
