---
title: "Nem hivatalos porttal, path tracinggel tér vissza PC-re a FromSoftware Ninja Blade-je"
description: "Az Xbox 360-as változat rajongói statikus újrafordítása path tracinget, 5K felbontást, magas képfrissítést, DLSS-t és FSR-t hoz. Saját lemez kell hozzá."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Gamer PC világító alkatrészekkel, üveg oldallap mögött"
coverCredit: "Fotó: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-hírek, modding, gaming, path tracing]
date: 2026-12-20 07:17
image: /articles/ninja-blade-pc-port-path-tracing/share-hu.jpg
---

Újra játszható modern PC-ken a Ninja Blade, az Elden Ringet is jegyző FromSoftware 2009-es akciójátéka, ráadásul path tracinggel. A Ninja Blade Enhanced Edition Recomp nevű rajongói projekt, amelyet OriginalSwayze néven publikáltak a GitHubon, natív Windows-programmá alakítja a játék Xbox 360-as változatát, modern grafikai beállításokkal. A DSOGaming december 18-án írt a megjelenésről.

## Egy játék, amelyet már nem lehetett megvenni

A Ninja Blade 2009-ben jelent meg Xbox 360-ra és PC-re. A FromSoftware kevésbé ismert címei közé tartozik: gyors nindzsaharcra és rengeteg gyorsasági eseményre (QTE) épülő akciójáték. A PC-s változatot 2022-ben levették a boltokból, azóta PC-n nem lehet legálisan megvásárolni.

Az új projekt nem a régi PC-s kiadásra épül, hanem az Xbox 360-as változatra. A játékosoknak saját lemezképet kell biztosítaniuk a World kiadásból, a projektoldal szerint más regionális változatok nem biztos, hogy elindulnak. A csomag nem tartalmaz grafikát, hangot, videót vagy pályaadatot, és az oldal arra kéri a felhasználókat, hogy ne kérjenek és ne osszanak meg lemezképeket.

## Hogyan működik a port

A port statikus újrafordítás. Az eredeti Xbox 360-as kódot natív PC-s kódra fordítják le, ez pedig egy saját futtatókörnyezeten és egy kifejezetten a projekthez írt Direct3D 12-es renderelőn fut. Emulátor nincs a láncban. A GitHub-oldal szerint a játék mind a 3412 shaderét előre átalakították Direct3D 12-re. A munka a hedge-dev XenonRecomp és XenosRecomp eszközeire épül, és merít a Xenia emulátorból, valamint a ReXGlue-ból.

## Path tracing és modern beállítások

A fő újdonság a path tracing. A DSOGaming szerint sugárkövetett árnyékokat, környezeti fényt, visszavert fényt és tükröződéseket ad az egész játékhoz. Az F2 billentyűvel lehet váltani az új megvilágítás és az eredeti Xbox 360-as látvány között.

A belső felbontás akár 5120×2880 is lehet, szemben a konzolos 1280×720-szal. A port támogatja a 21:9-es és 32:9-es kijelzőket, igazított kezelőfelülettel. A képfrissítés 60, 120, 144, 165 és 240 FPS-re állítható, és van korlát nélküli mód is, bár a 30 FPS feletti értékek még kísérletinek számítanak. Elérhető az NVIDIA DLSS és DLAA, az AMD FSR, a képkocka-generálás és a HDR is.

További újdonság a billentyűzet- és egértámogatás, a teljes irányítás-átállítás, a hosszabb QTE-időablak gombnyomva tartási opcióval, a fotómód, mind az 50 achievement, a saját lemezről kinyert, a játékból kimaradt tartalmak galériája, valamint az egyedi textúracsomagok támogatása.

## Követelmények és fenntartások

A porthoz 64 bites Windows 10 vagy 11, AVX-képes processzor és DirectX 12-es videokártya kell. A sugárkövetéshez és a path tracinghez DXR 1.1 támogatás szükséges, a DLSS-hez NVIDIA RTX kártya, a DLSS képkocka-generáláshoz pedig legalább RTX 40-es sorozat. A telepítés nagyjából 4 GB helyet foglal.

A fejlesztő egyértelművé teszi, hogy a munka még folyamatban van. A projektoldal szerint egyetlen, RTX 4090-es gépen tesztelték, és a teljes játékot még nem vitték végig a porttal. A fejlesztő tesztelőket keres. A projekt ingyenes rajongói munka, nem áll kapcsolatban a FromSofttal vagy a Microsofttal, és nem is hagyták jóvá.

## Mit jelent ez neked

Ha még megvan az Xbox 360-as Ninja Blade lemezed, ez a legegyszerűbb módja, hogy mai PC-n játssz vele, ráadásul sokkal szebb látvánnyal, mint az eredeti. Hibákra számíts, mert a port friss és kevéssé tesztelt. Lemez nélkül jelenleg nincs legális út a játékhoz.

Forrás: [DSOGaming](https://www.dsogaming.com/news/fromsoftwares-ninja-blade-gets-unofficial-pc-port-with-path-tracing/), [GitHub](https://github.com/OriginalSwayze/ninja-blade-enhanced-edition-recomp)
