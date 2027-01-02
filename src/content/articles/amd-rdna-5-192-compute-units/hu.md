---
title: "Nem megerősített hír: akár 192 számítási egység is lehet az AMD RDNA 5 kártyáiban"
description: "Az Adrenalin 26.12.1 driverben talált korlát az RX 9070 XT egységeinek háromszorosát is megengedné. Ez csak szoftveres plafon, az AMD semmit sem erősített meg."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Asztali számítógép videokártyája"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-hírek, hardware]
date: 2027-01-02 07:28
image: /articles/amd-rdna-5-192-compute-units/share-hu.jpg
---

Az AMD legújabb windowsos grafikus drivere a jelek szerint akár 192 számítási egységes, következő generációs csipet is kezelne. Ez háromszor annyi, mint a Radeon RX 9070 XT-ben. A Tom's Hardware és a Wccftech január 1-jén írt Tomasz Gawroński hardverszivárogtató felfedezéséről. Az AMD nem erősítette meg az információt.

Az Adrenalin 26.12.1 csomagról van szó. A kernel drivere állítólag 12 shader engine-t (árnyalómotort) enged a GFX13 jelű grafikus csipeknek, és ez a név valószínűleg az RDNA 5-öt takarja. A mostani RDNA 4-nél hat a korlát.

## Hogyan jön ki a 192

A szám számítás eredménye, termékként nem szerepel a driverben. Az RDNA 4-ben egy ilyen motor két tömbből áll, tömbönként legfeljebb nyolc számítási egységgel. Ez összesen 16 egység motoronként.

- **Radeon RX 9070 XT:** 4 motor, 64 számítási egység
- **Az RDNA 4 korlátja a driverben:** 6 motor, 96 egység
- **Az RDNA 5 korlátja a windowsos driverben:** 12 motor, 192 egység
- **Az RDNA 5 korlátja a linuxos kódban:** 8 motor, 128 egység

A lista azt is megmutatja, miért kell óvatosnak lenni. Az RDNA 4 driver hat motort enged, mégsem jelent meg ilyen kártya. A Tom's Hardware így foglalja össze: „Ez a driver felső korlátja, nem megerősített termék.”

Azt sem tudni, marad-e az RDNA 5-ben ugyanez a belső felépítés. Ha az AMD változtat a motoronkénti egységek számán, a számítás nem érvényes. Az is nyitott kérdés, miért tér el egymástól a windowsos és a linuxos driver.

## Mi van még a szivárgásban

Több csip neve már régóta kering. A legnagyobb állítólag az AT0, de a Tom's Hardware szerint Gawroński ennek nem találta nyomát a driverben. A kisebbek neve AT1, AT2 és AT3.

Az AT2-ből a Wccftech legalább 17 változatot említ 44, 48, illetve legfeljebb 64 számítási egységgel. Az ilyen bejegyzések között gyakran asztali, laptopos és munkaállomásba szánt modellek is vannak, és nem mind kerül a boltokba.

A leendő Medusa processzorok integrált grafikája is szóba került. A legerősebb változatban 8 számítási egység lehet, miközben egyes mostani Ryzen AI csipekben 16 is van. A Wccftech szerint a magasabb órajel és a gyorsabb memória behozhatja a különbség egy részét.

## Teljesítmény és megjelenés

A háromszor annyi számítási egység nem jelent háromszoros képkockaszámot. A sebesség az órajeltől, a memóriától és a fogyasztástól is függ. A Tom's Hardware megvalósíthatónak tartja a 192 egységes csipet, és szerinte papíron a GeForce RTX 5090 szintjét is elérheti. A lap tesztjeiben az a kártya 4K-ban körülbelül 86 százalékkal gyorsabb az RX 9070 XT-nél. Ez becslés, RDNA 5-ös kártyát még senki nem tesztelt.

A megjelenés ideje is bizonytalan. A kártyagyártók a tavalyi Computexen 2027 második felére számítottak, más becslések 2028 elejéről szólnak. Az AMD novemberben küldte be az első GFX13-as linuxos javításokat, azóta pedig írtunk az [RDNA 5 előkészítéséről a Linux 7.5-ben](/hu/articles/amd-rdna5-linux-7-5/).

A Wccftech szerint a CES 2027 környékén több is kiderülhet. Az AMD nem ígért oda RDNA 5-ös bejelentést.

## Mit jelent ez neked

Emiatt a szivárgás miatt ne halaszd el a vásárlást. Ha most kell videokártya, a mostani tesztek és árak alapján válassz, mert az új generáció egy évre vagy még messzebb lehet. Egy 192 egységes kártya ráadásul valószínűleg drága lenne, és az is lehet, hogy munkaállomásba szánják.

Ha a mostani kártyád elég, a várakozás nem kerül semmibe. Hasznos információt majd a hivatalos adatok és a független tesztek adnak.

Forrás: [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/amds-next-gen-rdna-5-gpus-could-pack-3x-the-compute-units-of-the-flagship-rx-9070-xt-latest-adrenalin-driver-reportedly-leaves-room-for-up-to-192), [Wccftech](https://wccftech.com/amds-next-gen-rdna-5-gpus-medusa-igpus-spotted-up-to-192-cus/)
