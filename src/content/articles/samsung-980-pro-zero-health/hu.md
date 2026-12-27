---
title: "0%-os állapotot jelez egy Samsung 980 PRO 129 TB írás után, és az ismert firmware-hiba nem biztos, hogy magyarázat rá"
description: "Egy Reddit-felhasználó 1 TB-os meghajtója a garantált írásmennyiség ötödénél ért nullára. A firmware-e nem az, amelyet a 2023-as hibákhoz kötöttek."
cover: "/images/library/lib-hw-ssd/cover.webp"
coverAlt: "2,5 hüvelykes SATA SSD meghajtó"
coverCredit: "Fotó: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Samsung_870_QVO_8TB_SATA_2,5_Zoll_Internes_Solid_State_Drive_(SSD)_(MZ-77Q8T0BW)_20211008_SSD023_corr.png"
tags: [it-hírek, hardware, ssd, samsung]
date: 2026-12-27 07:29
image: /articles/samsung-980-pro-zero-health/share-hu.jpg
---

Egy Reddit-felhasználó 1 TB-os Samsung 980 PRO meghajtója nagyjából 129 TB írás után 0%-os állapotot jelez. A Samsung 600 TB írást ad meg ehhez a modellhez, vagyis a meghajtó ennek körülbelül 21,5%-ánál jutott nullára. A Wccftech december 25-én írt az esetről, és hibás firmware-t sejt a háttérben.

Egyetlen ember beszámolójáról van szó, amelyet egy képernyőkép támaszt alá. A cikkben nincs Samsung-nyilatkozat, és a meghajtót független fél nem vizsgálta meg.

## Mit mutat a képernyőkép

A Braynless néven író felhasználót a Windows figyelmeztette a meghajtó hibájára, ezután a CrystalDiskInfo programmal ellenőrizte az SSD-t. A program ezt mutatta:

- 129 361 GB írás és 99 844 GB olvasás
- 21 924 üzemóra, vagyis nagyjából két és fél év
- 55 °C-os hőmérséklet
- nulla adathordozó- és adatintegritási hiba
- 4B2QGXA7 verziójú firmware

Ez így együtt furcsa. Az állapotjelző szerint a meghajtó elhasználódott, hibát viszont egyet sem rögzített. Egy hozzászóló arra is felhívta a figyelmet, hogy a tartalék cellák mennyisége még nem esett a kritikus határ alá.

## A firmware kérdése

A 980 PRO-nak van előélete. A Tom's Hardware 2023 januárjában írta meg, hogy az amerikai Puget Systems számítógépgyártó sok meghibásodást lát, főleg a 2 TB-os modelleknél. A meghajtók csak olvasható módba váltottak, az adatokat pedig utána már nem lehetett visszanyerni. A Samsung javítást adott ki.

Az a hiba a 3B2QGXA7 firmware-hez kötődött. Ugyanez a cikk azt írja, hogy a 4B2QGXA7 és az 5B2QGXA7 verziót nem érinti. A mostani meghajtón 4B2QGXA7 fut, tehát a rendelkezésre álló adatok alapján a 2023-as hiba nem magyarázza az esetet.

A tünetek is mások. Akkor a szaporodó adathordozó-hibák jelezték a bajt, itt ilyen nincs. Más firmware-hiba, téves állapotjelzés és valódi kopás egyaránt lehetséges.

## Mit tanácsoltak a hozzászólók

A Redditen a Samsung Magician teljes vizsgálatát és bővített öntesztjét ajánlották. Volt, aki a firmware frissítését javasolta. Mások szerint ez a meglévő kopást nem fordítja vissza, a nagy terhelés pedig csak olvasható módba lökheti a gyenge meghajtót.

A tulajdonos már biztonsági mentést készített az adatokról.

## Mit jelent ez neked

Egy eset nem bizonyítja, hogy a 980 PRO meghajtók sorra tönkremennének. Egy ötperces ellenőrzést viszont megér. Nyisd meg a Samsung Magiciant vagy a CrystalDiskInfót, és nézd meg az állapotot, a hibák számát és a firmware verzióját.

Ha 3B2QGXA7-et látsz, előbb ments, aztán frissíts, mert ennél igazolt a hiba. Ha az állapot sokkal gyorsabban romlik, mint amit az írásmennyiség indokol, minden teszt előtt másold át máshová a fájljaidat. Utána kérdezz rá a garanciára a Samsungnál vagy a boltban.

A százalék a meghajtó saját becslése. A rendszeres biztonsági mentés jobban véd, mint bármelyik szám a képernyőn.

Források: [Wccftech](https://wccftech.com/samsung-980-pro-1tb-0-percent-health-129tb-buggy-firmware/), [Tom's Hardware](https://www.tomshardware.com/news/samsung-980-pro-ssd-failures-firmware-update)
