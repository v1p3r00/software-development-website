---
title: "A Qualcomm telefonos AI-társprocesszora a saját szimulációjában is túlmelegszik"
description: "A CPN3050 AI-hardvert és egybetokozott DRAM-ot párosít, de a telefon 90 másodpercen belül elérte a burkolat hőmérsékleti határát."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Szilíciumszelet szivárványos tükröződéssel"
coverCredit: "Fotó: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-hírek, hardver, chipek, mobil]
date: 2026-12-05 21:15
---

A Qualcomm egy saját gyors memóriával érkező AI-társprocesszoron dolgozik telefonokhoz, a Notebookcheck által látott dokumentumok szerint. A CPN3050 jelű, Firewheel kódnevű chipet még nem jelentették be. A Notebookcheck munkatársa, Giang Bùi 2026. december 5-én írt róla egy névtelen forrás adatai alapján, és ugyanezek az anyagok azt mutatják, hogy a chip a Qualcomm saját szimulációjában gyorsan eléri a hőhatárt.

## Külön chip a nyelvi modelleknek

A CPN3050 a Qualcomm Hexagon AI-hardverét egyedi DRAM-mal egy tokozásba teszi. A cél az, hogy nagy nyelvi modellek fussanak anélkül, hogy a telefon többi részével versenyeznének a fő memória sávszélességéért. A Qualcomm a dokumentumokban HBM-szintű belső sávszélességről ír, ami az adatközponti gyorsítókban használt nagy sávszélességű memóriára utal. Konkrét számot nem adnak meg. A Notebookcheck szerint ez általában több száz gigabájt per másodpercet jelent, jóval többet a Snapdragon 8 Elite Extreme Gen 6 LPDDR5X-szel elért 84,8 GB/s-nál.

A memóriához tartozó tápellátási vonalak nem egyeznek az LPDDR5X-éivel, ami egyedi DRAM-ra utal. A 10,6 × 8,8 × 1,0 mm-es tokozás lábkiosztása arra utal, hogy a memória a logikai chipre van rétegezve, de ez a Notebookcheck értelmezése. Belül Hexagon DSP, vektorbővítések, tenzorgyorsító, három memóriavezérlő és egy kis Arm-alapú CPU-csoport van.

A társprocesszor PCIe Gen 4-en, legfeljebb négy sávon kapcsolódik a fő Snapdragonhoz. A referenciatervek egy sávot használnak, irányonként nagyjából 2 GB/s-ot, ezért a modellnek a társprocesszor saját memóriájában kell lennie.

## A hőprobléma

A chipet tartós 8 wattra tervezték, saját PMCP3050 tápchippel. A Qualcomm egy SM8975-ös referenciatelefonon végzett szimulációjában állandó 8 W mellett 86 másodperc után éri el a felületi hőmérséklet a határt, és indul a visszafojtás. Egy életszerűbb nyelvimodell-terhelésnél, ahol a prompt feldolgozása 8 W, a szöveg generálása 3,6 W, 227 másodperc után kezdődik a visszafojtás.

Ezek a gyártás előtti előrejelzések, a kész chipek másként viselkedhetnek. Mégis jól mutatják a határt, amellyel minden telefon szembesül: egy vékony, ventilátor nélküli eszköz csak korlátozott hőt tud leadni, akármilyen gyors a szilícium.

## Mi jön ezután

Telefont nem neveztek meg. A Notebookcheck 2027 elejére várja a bejelentést. Ha a chip megjelenik, a gyártóknak el kell dönteniük, megéri-e a gyorsabb eszközön futó AI egy második chipet, extra memóriát és az ezzel járó hőt.

Forrás: [Notebookcheck](https://www.notebookcheck.net/Exclusive-Qualcomm-s-Firewheel-AI-coprocessor-brings-its-own-HBM-class-memory-to-phones.1469164.0.html), 2026. december 5.
