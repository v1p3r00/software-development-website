---
title: "Számítógép nélkül kalibrálható a Ninja rögzítők kijelzője az AtomOS 12.9-cel"
description: "A Ninja TX, TX GO és RAW ingyenes frissítése ProRes RAW felvételt hoz a Panasonic LUMIX SHX1-hez, és több kamerát tud vezérelni."
cover: "/images/library/lib-creative-camera-2/cover.webp"
coverAlt: "Kompakt tükör nélküli fényképezőgép zoomobjektívvel"
coverCredit: "Fotó: Petar Milošević / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Panasonic_Lumix_DMC-G80.jpg"
tags: [it-hírek, creative-tools, video-production]
date: 2026-12-25 07:05
image: /articles/atomos-12-9-calibration-prores-raw/share-hu.jpg
---

Megjelent az AtomOS 12.9.0, az Atomos ingyenes firmware-frissítése a Ninja TX, a Ninja TX GO és a Ninja RAW monitor-rögzítőkhöz. Az eszközök mostantól számítógép nélkül kalibrálják a saját kijelzőjüket. A december 22-i kiadási jegyzék szerint a Panasonic LUMIX SHX1 ProRes RAW felvétele és további 17 kamera vezérlése is bekerült.

## Kalibrálás magán az eszközön

A kijelző színeinek beállításához eddig számítógéphez kellett kötni a rögzítőt, és azon futtatni az Atomos Calibrator programját. A 12.9-cel elég egy színmérőt USB-n a rögzítőhöz csatlakoztatnod, és a folyamat ott fut le.

Öt mérőeszköz támogatott:

- X-Rite i1D3 OEM
- X-Rite i1Display Pro
- X-Rite i1Display Pro Plus
- Calibrite Display Plus HL
- Calibrite Display Pro HL

A CineD felhívja a figyelmet arra, hogy a spektrofotométerek hivatalosan nem támogatottak. A kiadási jegyzék arról sem ír, milyen színszabványokra és fényerőre lehet kalibrálni, és mennyi ideig tart a művelet.

## ProRes RAW a LUMIX SHX1-ről

Az elérhető módok a rögzítőtől függnek:

- **6000 x 4000, open gate:** legfeljebb 29,97 fps, csak Ninja TX-en
- **5888 x 3312:** legfeljebb 29,97 fps mindhárom eszközön
- **5728 x 3024:** legfeljebb 29,97 fps mindhárom eszközön, 50 és 59,94 fps a Ninja TX-en
- **4096 x 2160:** legfeljebb 59,94 fps mindhárom eszközön, 100 és 119,88 fps a Ninja TX-en

Az SHX1 önmagában is rögzít ProRes RAW-t, 5,8K-ban 29,97 fps-ig, C4K-ban 59,94 fps-ig. Külső rögzítőt ezért főleg a Ninja TX miatt érdemes használni, mert az adja hozzá a teljes 3:2-es szenzorterületet és a nagyobb képkockasebességet.

## Több kamera vezérlése és fókusza érintéssel

A rögzítő érintőképernyőjéről ezek a kamerák is vezérelhetők, és a fókuszpontjuk is beállítható:

- **USB-C, Panasonic:** LUMIX SHX1, S1II NT, G9II, BS1H, BGH1, AW-UB10 és AW-UB50
- **USB-C, Nikon:** Z50II, Z5II, Zf és Z fc
- **Ethernet, Canon:** EOS C50, C80 és C400
- **Ethernet, Z CAM:** E2, E2-M4 és E2-F6

Egyik rögzítőn sincs Ethernet-csatlakozó, ezért a Canon és a Z CAM modellekhez USB-C-s hálózati adapter kell. A CineD szerint a jegyzék nem nevez meg megfelelő típust.

Javult a Fujifilm GFX ETERNA 55 nyers képének feldolgozása is, erről nincsenek további részletek.

## Mit jelent ez neked

Ha van támogatott színmérőd, a forgatáson sokkal egyszerűbb lesz a kalibrálás, mert nem kell hozzá laptop. Ha nincs, a frissítés önmagában még nem kalibrál semmit. Fizetős munka előtt időben telepítsd, és készíts próbafelvételt pontosan abban a módban, amelyet használni fogsz. A telepítési útmutató az Atomos terméktámogatási oldalain található.

A cég júniusban az [AtomOS 12.7-tel](/hu/articles/atomos-12-7-prores-raw/) három másik kamerát tett támogatottá.

Források: [Atomos kiadási jegyzék](https://www.atomos.com/wp-content/uploads/2026/12/AtomOS_12_9_0_Release_Notes_NINJATX_TXGO_RAW.html), [CineD](https://www.cined.com/atomos-12-9-released-on-device-calibration-lumix-shx1-prores-raw/)
