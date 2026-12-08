---
title: "Böngészőben fut az OwlCAD parametrikus CAD-programja 3D-nyomtatáshoz"
description: "A Spare Matter bétája telepítés és fiók nélkül használható."
cover: "/images/library/lib-3dp-printer-2/cover.webp"
coverAlt: "Asztali 3D nyomtató egy könyvtári alkotóműhelyben"
coverCredit: "Fotó: John Abella / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Delaware_Libraries_Ultimaker_3D_Printer_Build-02.jpg"
tags: [it-hírek, maker, 3D-nyomtatás, alkalmazások]
date: 2026-09-30 12:15
---

A Spare Matter Corp kiadta az OwlCAD-et, egy 3D nyomtatáshoz készült, teljesen böngészőben futó parametrikus CAD eszközt. Nem kell telepíteni és fiók sem kell hozzá, a teljes szerkesztő ingyenes, a fizetős Pro csomag pedig MI-alapú tervezési funkciókat és MI-ügynököknek szóló MCP szervert ad. A VoxelMatters 2026. szeptember 30-án számolt be a béta indulásáról.

## Ingyenes szerkesztő a böngészőben

Az OwlCAD a modelleket helyben, a felhasználó gépén dolgozza fel, nem szerveren. A szerkesztőben vannak kényszer alapú vázlatok, kihúzás, forgatás, söprés és loft, lekerekítések és élletörések, illesztésekkel és anyagjegyzékkel ellátott összeállítások, valamint változók és képletek. 33 generátort is kínál gyakori alkatrészekhez, például fogaskerekekhez, menetekhez, zsanérokhoz, dobozokhoz és Gridfinity tárolókhoz.

Nyomtatáshoz illesztési előbeállításokat, túlnyúlás-, vékonyfal- és vízzárósági ellenőrzést, nyomtatóprofilokat, automatikus tájolást, valamint tömeg- és költségbecslést ad. Az STL, 3MF, OBJ, STEP, DXF, SVG és OpenSCAD fájlokat importálja, az OpenSCAD fájlok szerkeszthető faként nyílnak meg. Exportálni STL, 3MF, OBJ, GLB, STEP, DXF és SVG formátumba lehet. Minden exportformátum ingyenes, és a felhasználók licencdíj nélkül árulhatják a nyomatokat és a fájlokat.

## MI, amely szerkeszthetően hagyja a modellt

A Pro csomag havi 12 vagy évi 120 dollárba kerül. MI-módja egyszerű testekből, logikai műveletekből és transzformációkból álló parametrikus csomópontfát ad vissza, így a méretek szerkeszthetők maradnak, a változtatások pedig visszavonhatók. A Modify with AI funkcióval végzett módosítások a modell előzményeibe kerülnek, nem égnek bele a geometriába. Egy kattintásos szobrászati háló-generálás is elérhető.

A cég szerint a háló azt jegyzi meg, hogyan néz ki valami, a parametrikus modell pedig azt, hogyan készült.

## MCP szerver ügynököknek

A Pro felhasználók egy 29 eszközt kínáló, hosztolt MCP szervert is kapnak. Ez a Claude Code-dal, a Claude Desktoppal, a Cursorral vagy bármely HTTP MCP klienssel működik, és nem fogyaszt MI-kreditet. A korlátok: tokenenként napi 2000 hívás, fiókonként napi 100 új projekt, exportnál legfeljebb 8 MB vagy 200 ezer háromszög. A dokumentáció figyelmeztet, hogy a szögek fokban értendők, így egy radiánban tárolt modell szinte forgatás nélkül jelenik meg, és erre nincs egyértelmű figyelmeztetés.

Egy bemutatóban a Gemini 3.6 Flash egy 80 x 60 x 5 mm-es lapot készített négy 4 mm-es furattal, túlnyúlás nélkül, becsült 18,5 gramm PLA felhasználásával.

## A motorháztető alatt és a versenytársak

Az előnézet React és Three.js alapú, a logikai műveleteket a WebAssemblyre fordított Manifold végzi egy Web Workerben, a STEP exporthoz az OpenCascade-et használja. Az OwlCAD a TinkerCAD, az Onshape, a Fusion 360, a FreeCAD, a SelfCAD és az OpenSCAD mellé pozicionálja magát. Az ingyenes böngészős szerkesztő és az ügynöki hozzáférés kombinációja azoknak a makereknek szól, akik MI-eszközök segítségével terveznének nyomtatható alkatrészeket.

Forrás: [VoxelMatters](https://www.voxelmatters.com/owlcad-brings-parametric-cad-and-ai-powered-design-to-the-browser/), 2026. szeptember 30.
