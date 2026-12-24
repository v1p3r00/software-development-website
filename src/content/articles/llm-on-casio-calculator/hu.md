---
title: "Casio számológépen beszélget egy 155 ezer paraméteres nyelvi modell"
description: "A USTM-1 körülbelül 98 KB, és egy Casio fx-9750GIII számológépen angolul cseveg, másodpercenként 1,1 tokennel. A modell és a tanítóadatok nyíltak."
cover: "/images/library/lib-hw-motherboard/cover.webp"
coverAlt: "Számítógép-alaplap közelről"
coverCredit: "Fotó: Lenharth Systems / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_Motherboard_Closeup.jpg"
tags: [it-hírek, maker, ai]
date: 2026-12-24 07:02
image: /articles/llm-on-casio-calculator/share-hu.jpg
---

Egy hobbiprojekt kis nyelvi modellt futtat a Casio fx-9750GIII grafikus számológépen. A USTM-1 nevű modellnek 155 ezer paramétere van, és egyszerű angol beszélgetésekre képes a számológép egyszínű kijelzőjén. A Wccftech december 22-én írt róla, a Reddit r/LocalLLaMA közösségében megjelent bejegyzés alapján.

## Hogyan fér el egy számológépen

Az u/Mingay_cat néven író fejlesztő 128 KB, vagy akár csak 64 KB memóriájú eszközökre tervezte a modellt. A súlyok és a szöveget feldolgozható darabokra bontó tokenizáló együtt nagyjából 98 KB helyet foglal.

Ehhez a modell számait tömör, MXFP4 nevű formátumban tárolja. Ez a kvantálás egyik fajtája, vagyis az értékeket kisebb pontossággal őrzi meg, hogy kevesebb hely kelljen nekik.

A tanításhoz sem kellett adatközpont. A fejlesztő 300 millió tokennyi szöveget és egy AMD Radeon 760M-et használt, amely processzorba épített grafikus egység.

## Mire képes

A USTM-1 több fordulón át fenn tud tartani egy beszélgetést. „Tsundere” stílusban válaszol, ami a japán animék egyik jellegzetes karaktertípusa, kívül rideg, belül kedves.

A sebesség a szűk keresztmetszet. A számológép másodpercenként körülbelül 1,1 tokent állít elő, így egy 20 tokenes válasz nagyjából 18 másodpercig tart.

Ekkora modelltől ne várj tudást vagy megbízható tényeket. A cikk annak bemutatójaként írja le, mi fér el nagyon kevés memóriában.

## Bárki kipróbálhatja

A súlyok és a tanítóadatok elérhetők a [Hugging Face](https://huggingface.co/Mingay/USTM-1) és a [GitHub](https://github.com/Mingaycat/USTM-1) oldalán. A Casio fx-GIII számológépek tulajdonosai kész .g1a fájlt tölthetnek le. Más eszközre külön el kell készíteni a modellt futtató programot.

A cikk szerint ugyanez a módszer ESP32 mikrovezérlőkön vagy okosnyomtatókon is használható lehet.

## Mi következik

A fejlesztő szerint a tanítás még nincs teljesen optimalizálva, és készül a második változat. Az nagyobb lesz, de a tervek szerint így is elfér 512 KB tárhelyen és 128 KB memóriában. Időpontot nem adott meg.

## Mit jelent ez neked

Ha van kompatibilis Casio számológéped, ez jó kis kísérlet. Előtte mentsd le a saját programjaidat és adataidat, és számolj azzal, hogy egy hobbifejlesztő szoftverét telepíted. Vizsgára ne vidd be az átalakított gépet úgy, hogy nem néztél utána a szabályoknak.

Ha saját elektronikát építesz, a közzétett kód és adat a hasznosabb rész. Ezekből látszik, hogyan lehet egy modellt olcsó, internet nélkül működő chipre zsugorítani. Valódi termékhez általában hasznosabb egy szűk feladatra, például néhány parancs felismerésére tanított kis modell, mint egy csevegő.

Forrás: [Wccftech](https://wccftech.com/155k-parameter-llm-runs-on-casio-calculator/)
