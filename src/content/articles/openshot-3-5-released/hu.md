---
title: "Új idővonalat és kulcskocka-panelt hoz az OpenShot 3.5"
description: "A fejlesztők szerint ez a vágóprogram egyik legnagyobb kiadása."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Vágószoba egy rádióállomáson"
coverCredit: "Fotó: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-hírek, kreatív eszközök, videókészítés, nyílt forráskód]
date: 2026-03-21 03:45
---

Megjelent az OpenShot 3.5, a szabad és nyílt forrású videószerkesztő új változata. Az OMG! Ubuntu 2026. március 21-én számolt be a kiadásról. A fejlesztők szerint ez a projekt 18 éves történetének egyik legnagyobb kiadása. A fő változások az új alapértelmezett idővonal, a maszkolás minden videóeffektnél és a sebességjavulás.

## Új idővonal

Az OpenShot 3.5-ben egy QtWidgets alapú új idővonal lett az alapértelmezett. Korábban tesztkiadásokban volt elérhető. Az új idővonal megtartja a régi minden funkcióját, és kulcskocka-panelt kap, amellyel könnyebb látni és szerkeszteni a klipek és effektek animációs pontjait.

## Effektek és hang

Minden videóeffekt támogatja a maszkolást, új maszkvezérlőkkel, így egy effekt a kép egy részére korlátozható. Az új chroma key effekt, amellyel a zöld vagy kék hátteret lehet eltávolítani, lágyabb széleket ad.

A hangfájlok kezelése gyorsabb, az új hangátmenetekkel pedig könnyebb az áttűnés a klipek között.

## Sebesség és exportálás

A fejlesztők szerint az OpenShot 3.5 akár 35 százalékkal gyorsabb a régebbi kiadásoknál, miután az előző kiadás már nagyjából 32 százalékkal gyorsult. Joey Sneddon, az OMG! Ubuntu szerzője azt tanácsolta, hogy az olvasók saját tesztelés nélkül ne fogadják el készpénznek a számokat.

Az exportálás a fejlesztők szerint kisebb fájlokat ad jó minőségben. A Blenderrel készülő animált feliratoknál mostantól alapból GPU-s renderelés működik.

## Kísérleti AI-eszközök

A kiadás kísérleti integrációt tartalmaz a ComfyUI-jal, egy csomópontalapú eszközzel AI kép- és videómodellek futtatására. Az OpenShot világosan jelzi a korlátokat. A minimális követelmény egy legalább 12 GB-os NVIDIA RTX 5070, egy Ryzen 9 5900 szintű processzor, 64 GB RAM és 200 GB szabad lemezhely, a fejlesztők pedig figyelmeztetnek, hogy a feladatok elakadhatnak, meghiúsulhatnak és instabil eredményt adhatnak.

## A háttérben

Az OpenShot saját C++ könyvtárra, a libopenshotra épül, és még Qt 5-öt használ, a Qt 6-ra való átállás folyamatban van. A kiadás minden támogatott rendszeren, Linuxon, Windowson és macOS-en hibajavításokat is hoz.

## Telepítés Linuxra

Az OpenShot weboldaláról önálló AppImage tölthető le. Az Ubuntu, a Linux Mint és a Pop!_OS felhasználói a hivatalos PPA-t használhatják:

sudo add-apt-repository ppa:openshot.developers/ppa
sudo apt update && sudo apt install openshot-qt python3-openshot

Az új verziók egy-két hét alatt érnek el a PPA-ba.

## Miért fontos

Linuxon az OpenShot olyan ingyenes szerkesztőkkel versenyez, mint a Kdenlive és a Shotcut. Az új idővonal és a beígért gyorsulás az a két változás, amelyet a legtöbb felhasználó elsőként észrevesz.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/openshot-3-5-released), 2026. március 21.
