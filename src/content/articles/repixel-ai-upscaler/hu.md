---
title: "A RePixel ingyenes, nyílt forráskódú képnagyító 8 GB-os videokártyán futtat 4 milliárd paraméteres MI-modellt"
description: "A RePixel 0.3.0 helyben futó MI-alapú képnagyítást és fotójavítást kínál fiók és előfizetés nélkül. A Fine detail mód a Kandinsky ImageSR 2.0-t futtatja egy RTX 3070-en."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Grafikus rajzol egy tollas kijelzőn"
coverCredit: "Fotó: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-hírek, kreatív eszközök, mesterséges intelligencia, nyílt forráskód]
date: 2026-12-13 07:07
image: /articles/repixel-ai-upscaler/share-hu.jpg
---

Egy független fejlesztő kiadta a RePixel 0.3.0-s verzióját. Az ingyenes, nyílt forráskódú asztali alkalmazás mesterséges intelligenciával nagyítja és javítja a képeket, teljes egészében a felhasználó saját gépén. A pénteken, december 11-én megjelent frissítés lehetővé teszi, hogy egy 4 milliárd paraméteres generatív modell mindössze 8 GB videomemóriával rendelkező kártyán fusson, írta szombaton a Wccftech.

A RePixel használatához nem kell fiók vagy előfizetés, nincs használati korlát, és a képek nem kerülnek fel a felhőbe.

## Nagy modell átlagos hardveren

A RePixel legfejlettebb módja a Fine detail. Ez a Kandinsky Lab Kandinsky ImageSR 2.0 nevű generatív felbontásnövelő modelljének kvantált változatát használja, amely négymilliárd paraméteres, és akár négyszeresére nagyítja a képeket. A Wccftech szerint a fejlesztő azt állítja, hogy a modell további tömörítés és a paraméterek elhagyása nélkül fut.

A fejlesztő egy 8 GB VRAM-mal szerelt Nvidia GeForce RTX 3070-en tesztelte a módot. A kimenet minden 1024 × 1024 pixeles szelete nagyjából 45 másodperc alatt készül el, az első szelet körülbelül két perc. A beszámolók szerint a 4 GB memóriájú videokártyák támogatásán is dolgoznak.

A projekt GitHub-oldala további követelményeket is felsorol a Fine detail módhoz: legalább 16 GB rendszermemória, 8,1 GB-os modellletöltés és a telepítés alatt nagyjából 13 GB szabad lemezterület, amelyből utána 4,2 GB marad meg.

## Rustban, nem Pythonban

A legtöbb helyben futó MI-s képszerkesztő eszköz Pythonra és PyTorchra épül. A RePixel más utat választott: Rustban írták, a modelleket közvetlenül az alkalmazásban valósították meg, hogy könnyű maradjon, és futás közben nincs szüksége Pythonra vagy JavaScriptre. A kód MIT vagy Apache-2.0 kettős licenc alatt érhető el. A modellsúlyok nincsenek a tárolóban, saját licencük van, és az alkalmazáson belül, a kiadóiktól töltődnek le.

A Wccftech szerint a RePixel hat nagyító modellt kínál fotókhoz, grafikákhoz, képernyőképekhez és erősen tömörített webes képekhez. További funkciók az arcjavítás, a zajcsökkentés, az élesítés, a tömörítési hibák eltávolítása és a kötegelt feldolgozás. A GitHub-oldal egymás melletti és osztott összehasonlító nézetet, az eredetit felül nem író PNG- vagy JPEG-exportot, egyedi kimeneti méreteket és egy repixel-cli nevű parancssori eszközt is említ.

A Wccftech szerint az alkalmazás Windowson, macOS-en és Linuxon fut. A linuxos támogatás egyelőre kezdetleges, a legigényesebb modell pedig jelenleg csak Windowson és Apple Silicon alapú Macen érhető el.

A Wccftech egy olyan figyelmeztetést is hozzátesz, amely minden generatív képnagyítóra igaz: az általuk visszaállított részletek nem feltétlenül tükrözik pontosan az eredeti fotót.

## Mit jelent ez a vállalkozásodnak

Kis stúdióknak, marketingcsapatoknak és mindenkinek, aki termékfotókkal dolgozik, a RePixel ingyenes alternatíva az előfizetéses képnagyító szolgáltatásokkal szemben, ráadásul a képek a saját gépeken maradnak. Ez akkor fontos, ha még be nem jelentett termékekről vagy olyan ügyfélanyagról van szó, amelyet nem szabad külső szerverre feltölteni.

- Éles használat előtt próbáld ki néhány jellemző képen, és hasonlítsd össze az eredményt a jelenlegi eszközöddel.
- Ne használj generatív nagyítást ott, ahol a pontosság számít, például dokumentációnál, bizonyítékoknál vagy műszaki képeknél, mert a kitalált részletek meggyőzőek lehetnek.
- Üzleti felhasználás előtt ellenőrizd minden letöltött modell licencét, mert a súlyok licence eltér az alkalmazásétól.
- Középkategóriás videokártyán számolj lassú feldolgozással, nagyobb munkákhoz használd a kötegelt módot.

Forrás: [Wccftech](https://wccftech.com/free-ai-image-upscaler-repixel-runs-a-powerful-4-billion-parameter-ai-model-on-just-8-gb-of-vram-no-subscriptions-required/), [RePixel a GitHubon](https://github.com/juansebsol/re-pixel)
