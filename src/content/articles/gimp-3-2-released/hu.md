---
title: "Link rétegekkel és SVG-exporttal jelent meg a GIMP 3.2"
description: "A kiadás vektorrétegeket és jobb festőeszközöket is hoz."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Grafikus rajzol egy tollas kijelzőn"
coverCredit: "Fotó: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-hírek, kreatív eszközök, nyílt forráskód, grafika]
date: 2026-03-15 19:15
---

Megjelent a GIMP 3.2, a szabad és nyílt forrású képszerkesztő legújabb stabil változata. Az OMG! Ubuntu 2026. március 15-én írt a kiadásról, nagyjából egy évvel a GIMP 3.0 után. A fő újdonságok a Link Layers, a vektoros rétegek, az új festőeszközök és a szélesebb fájlformátum-támogatás, köztük az SVG-exportálás.

## Csatolt rétegek

A Link Layers olyan roncsolásmentes rétegek, amelyek egy külső fájlra mutatnak, hasonlóan a Photoshop Smart Objects funkciójához. Ha a forrásfájlt szerkesztik, a réteg a GIMP-ben automatikusan frissül. A csapda az, hogy a csatolt fájlnak a helyén kell maradnia, mert áthelyezése vagy törlése megszakítja a kapcsolatot.

## Vektoros rétegek

A GIMP 3.2 vektoros rétegeket hoz, amelyek az Útvonal eszközzel készülnek. A körvonaluk és kitöltésük utólag is állítható, a „Revert Rasterise" lehetőség pedig a raszterizált réteget visszaalakítja vektorossá. Így az egyszerű formák és körvonalak szerkeszthetők maradnak, nem válnak azonnal képpontokká.

## Festés és szöveg

A digitális festőknek a kiadás 20 új MyPaint ecsetbeállítást, automatikus vászonnagyítást és -forgatást a dinamikusabb festéshez, valamint új „Overwrite" festési módot hoz.

A szövegeszköz áthelyezhető szövegdobozokat, ismerős formázási billentyűparancsokat, például Ctrl+B a félkövérhez, és több beállítást kap a szöveg körvonalához.

## Fájlformátumok és szűrők

- a PSD-importálás több rétegstílust támogat, köztük a vetett árnyékot, valamint a Photoshop .pat mintafájljait
- új exportformátumok: JPEG 2000, SVG, vektoros tartalmú PDF és PSB, a Photoshop nagy dokumentumformátuma
- új böngésző a GEGL szűrőkhöz és egy új Vibrance szűrő

A GIMP 3.2 az utolsó változat, amely támogatja a 32 bites Windowst.

## Telepítés Linuxra

A GIMP 3.2 minden nagyobb operációs rendszerre letölthető a gimp.org oldalról. Ubuntun az OMG! Ubuntu a snapcsomagot ajánlja, mert az Ubuntu saját tárolójában lévő DEB régebbi kiadás. Hivatalos AppImage és Flatpak is elérhető, valamint nem hivatalos PPA-k, amelyeket változó gondossággal tartanak karban.

## Miért fontos

A 2025-ös GIMP 3.0 hosszú várakozást zárt le egy nagy frissítéssel, és GTK3-ra vitte át a szerkesztőt. A 3.2 gyorsabb kiadási ütemet mutat. A Link Layers, a vektoros rétegek és a jobb PSD-kezelés néhány régi hiányt pótol a Photoshophoz képest, ami azoknak fontos, akik szabad szoftverre váltanának, de Adobe-felhasználókkal kell fájlokat cserélniük.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/gimp-3-2-release-new-features), 2026. március 15.
