---
title: "Claymation: gyurmafilmes 3D-jelenetek three.js-kóddal"
description: "Az ingyenes készlettel egy kódoló AI-ügynök szöveges kérésből épít stop-motion jelenetet, videós AI nélkül. A saját tesztjén tízből három lett jó."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Grafikus rajzol egy tollas kijelzőn"
coverCredit: "Fotó: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-hírek, 3d-graphics, three-js, ai-ügynökök]
date: 2026-12-29 07:11
image: /articles/claymation-threejs/share-hu.jpg
---

A Claymation ingyenes eszközkészlet, amely a three.js 3D-könyvtárral gyurmafilmre emlékeztető jeleneteket készít. Fournarin nevű fejlesztője a GitHubon tette közzé, MIT licenccel. A projekt oldala szerint 2026. december 28-án az első helyre került a Hacker Newson.

## Hogyan működik

Leírod a jelenetet egy kódoló AI-ügynöknek, például a Claude Code-nak, a Codexnek vagy a Cursornak. A projekt példája egy gyurmamacska, amely az ablakpárkányon alszik, miközben az üvegen csorog az eső. Az ügynök megírja a kódot, képeket készít, egy lista alapján ellenőrzi őket, és kijavítja a hibákat.

Minden forma kódból születik. A készlet nem tölt le kész modelleket, és nem használ videót generáló AI-t. A valódi gyurma hatását horpadások, ujjnyomok, meleg lámpafény és olyan lencsehatás adja, amelytől az egész apró díszletnek látszik. A figurák másodpercenként csak tizenkétszer váltanak helyzetet, ettől lesz stop-motion jellegű a mozgás.

Az eredmény lehet állókép, MP4-, WebP- vagy GIF-animáció, élő jelenet egy weboldalon vagy kis böngészős játék. A mellékelt példák egyikében egy béka ugrál tavirózsaleveleken.

## AI nélkül is használható

A weboldalon van egy rajzolóeszköz, amely böngészőben és telefonon is megy. Rajzolsz egy formát, és gyurmafigura lesz belőle. A projekt szerint semmi nem töltődik fel.

Fejlesztőként npm-ből is telepítheted a készletet, és kézzel is írhatsz jelenetet. Az egyik kész példa, egy weboldalra szánt lebegő sziget a three.js-szel együtt nagyjából 210 KB-ot tölt le. Megáll, ha nincs a képernyőn, és mozdulatlan marad annál, aki a készülékén kevesebb mozgást kért.

## Őszinte teszteredmények

A szerző tíz kérést próbált ki, és minden eredményt közzétett, a gyengéket is. Hármat jónak, ötöt elfogadhatónak, kettőt gyengének értékelt. Egy-egy jelenet nagyjából 3-13 percig készült. A projekt az összes tesztfutására 3-21 perces tartományt ad meg.

Jól sikerült a növényt öntöző robot, a tál rámen és a születésnapi torta. Egy éjszakai világítótornyos jelenetben viszont a hullámok a szerző szerint fehér kolbászokra hasonlítottak. Ezek a készítő saját értékelései, tehát tájékoztatásra jók, független tesztnek nem számítanak.

## Mi kell hozzá, és mit nem tud

- Az ügynökös rendereléshez Node 22.20 vagy újabb kell, videóhoz ffmpeg is.
- A parancssoros változat a three.js 0.162-es kiadását igényli. Weboldalon újabb is használható.
- A részletes jelenetek első képére néhány másodpercet várni kell.
- A kezek és az emberi arcok nehezen sikerülnek.

Maga a projekt is azt írja, hogy tömeghez, valódi archoz vagy város fölött repülő kamerához jobb egy videómodell.

## Mit jelent ez a vállalkozásodnak

Egy kis gyurmajelenet egyedivé tehet egy érkezőoldalt, üdvözletet vagy termékbejelentést, és nem kell hozzá stockvideót venned. Mivel a jelenet kód, átírhatsz egy színt vagy egy tárgyat, a többi pedig marad. Az MIT licenc üzleti célra is megengedi a használatát, ha megtartod a licencszöveget.

Egy rövid animációval kezdj. Próbáld ki régebbi telefonon, mérd meg a betöltési időt, és tegyél mögé tartalék állóképet. A készletet először külön mappába telepítsd, és olvasd el, mit akar futtatni az ügynök, mielőtt jóváhagyod. A kódoló ügynök használati díja ezen felül jön.

Források: [claymation a GitHubon](https://github.com/fournarin/claymation), [közzétett tesztfutások](https://github.com/fournarin/claymation/blob/main/evals/README.md)
