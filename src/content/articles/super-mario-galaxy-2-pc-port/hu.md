---
title: "A FaceShip rajongói projekt path tracinggel és DLSS-sel hozza PC-re a Super Mario Galaxy 2-t"
description: "A nem hivatalos, nyílt forráskódú port Rustra fordítja a Wii-játékot, és path tracinget, DLSS Ray Reconstructiont, HDR-t és korlátlan fps-t ad hozzá."
cover: "/images/library/lib-gaming-wii/cover.webp"
coverAlt: "Nintendo Wii konzol a kontrollereivel"
coverCredit: "Fotó: Matthew Paul Argall / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo_Wii_Video_Game_Console_Pal.JPG"
tags: [it-hírek, modding, gaming, nintendo]
date: 2026-12-20 07:43
image: /articles/super-mario-galaxy-2-pc-port/share-hu.jpg
---

Egy FaceShip nevű, nem hivatalos, nyílt forráskódú projekt natív PC-s játékká alakította a Super Mario Galaxy 2-t, a Nintendo 2010-es Wii-s platformjátékát. A GitHubon tangerineturtle1 néven publikáló fejlesztő portja Rust kódra fordítja le a játék eredeti programját, és olyan funkciókat ad hozzá, amelyekre a Wii sosem volt képes: kísérleti path tracinget, NVIDIA DLSS Ray Reconstructiont, HDR-kimenetet és korlátlan képkockasebességet. A Wccftech és a DSOGaming a héten számolt be a megjelenésről.

## Hogyan működik a port

A FaceShip statikus újrafordítást használ. A játék futása közben nem a Wii hardverét emulálja, hanem előre lefordítja a játék PowerPC-s futtatható állományát Rust kódra. Az eredmény natívan fut PC-n, hagyományos emulátor nélkül. A grafikát egy saját fejlesztésű Vulkan-renderelő kezeli.

A port nem tartalmaz Nintendo-tartalmat. A Wccftech szerint a játékosoknak a saját, eredeti észak-amerikai Wii-kiadásukat kell felhasználniuk, mert a projekt nem terjeszti a védett játékfájlokat. A DSOGaming is kiemeli, hogy a port nem tartalmaz játékelemeket. Az 1.0.1-es verzió már több telepítési hibát javított.

## Path tracing és modern grafika

A legfontosabb újdonság a kísérleti, hardveresen gyorsított path tracing. Ez kezeli a közvetett megvilágítást, a tükröződéseket, a sugárkövetett árnyékokat és a fénykibocsátó felületeket az egész játékban. A DSOGaming szerint bármely GPU használhatja, amely támogatja a Vulkan sugárkövetést. Az NVIDIA RTX kártyák tulajdonosai a DLSS Ray Reconstructiont kapják zajszűrésre, más kártyákon a port saját zajszűrője működik.

A Wccftech megjegyzi, hogy a bemutató előzetes path tracinges összehasonlításait offline renderelték 4K-ban és 60 fps-sel, Quality módú DLSS Ray Reconstructionnel és négy fénypattanással. Átlagos hardveren valós időben valószínűleg gyengébb lesz a teljesítmény.

A többi funkció egy modern PC-s kiadásra emlékeztet:

- Felskálázás NVIDIA DLSS-sel, AMD FSR 3.1-gyel és Intel XeSS-szel, valamint DLSS és AMD képkocka-generálás.
- NVIDIA Reflex a kisebb késleltetésért.
- HDR10 és scRGB kimenet kalibrációval.
- Korlátlan képkockasebesség, az eredeti 60 Hz-es játéklogika frissítései közé interpolált képkockákkal.
- Ultraszéles és szuperszéles kijelzők támogatása egészen 32:9-ig, nyújtás helyett szélesebb látómezővel.
- Belső renderelési felbontás egészen 8K-ig.
- MI-vel feljavított textúrák, tengelyenként négyszeres felbontással, amelyeket a gép helyben, a játékos saját fájljaiból készít.
- Modern kontrollertámogatás teljes gombkiosztással és kísérleti OpenXR VR-mozi mód.

A DSOGaming hozzáteszi, hogy a port SDL 3-on keresztül támogatja a billentyűzetet és egeret, az XInputot, valamint a PlayStation és Switch kontrollereket, és van benne Co-Star mód egy második játékosnak.

## Platformok és tervek

A fő platform a Windows. Linuxra és Apple Silicon alapú Macekre is vannak kísérleti változatok, ezekből azonban hiányzik több Windowsos renderelési funkció, és kevesebb tesztelésen estek át. A fejlesztő online kooperatív módot, hat szabadságfokú VR-t, további path tracinges fejlesztéseket és pályaszerkesztőt tervez, amellyel saját bolygókat lehet készíteni és megosztani.

A FaceShip egy sorba illeszkedik: rajongók egyre több régi Nintendo-játékot visznek natívan PC-re visszafejtő és újrafordító eszközökkel. A projektet először a Redditen mutatták be. Egyik forrás sem számol be a Nintendo reakciójáról.

## Mit jelent ez neked

Ha megvan a Super Mario Galaxy 2 Wii-s példánya, a FaceShip lehetőséget ad arra, hogy PC-n, nagy felbontásban és magas képkockasebességgel játssz vele, olyan fényekkel, amelyekre az eredeti hardver nem volt képes. Saját, legálisan beszerzett játékfájlok kellenek hozzá, a path tracing pedig még kísérleti, ezért komoly hardverigényre érdemes számítani. Egyelőre a Windowsos változat a legteljesebb.

Forrás: [Wccftech](https://wccftech.com/super-mario-galaxy-2-gets-a-native-pc-port-with-path-tracing-nvidia-dlss-ray-reconstruction-hdr-and-uncapped-fps/), [DSOGaming](https://www.dsogaming.com/news/super-mario-galaxy-2-remastered-on-pc-with-path-tracing/)
