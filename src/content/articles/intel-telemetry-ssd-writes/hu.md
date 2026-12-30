---
title: "Napi 11,5 GB-ot írhat az SSD-re az Intel önkéntes adatgyűjtő programja"
description: "Egy Reddit-felhasználó mérése szerint az Intel Computing Improvement Program feleslegesen sokat ír. A program eltávolítható, az Intel még nem reagált."
cover: "/images/library/lib-hw-ssd/cover.webp"
coverAlt: "2,5 hüvelykes SATA SSD meghajtó"
coverCredit: "Fotó: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Samsung_870_QVO_8TB_SATA_2,5_Zoll_Internes_Solid_State_Drive_(SSD)_(MZ-77Q8T0BW)_20211008_SSD023_corr.png"
tags: [it-hírek, hardware, software]
date: 2026-12-30 07:30
image: /articles/intel-telemetry-ssd-writes/share-hu.jpg
---

Az Intel egyik önkéntes, használati adatokat gyűjtő programja 24 óra alatt 11,5 GB-ot írt egy laptop SSD-jére. Ezt egy Reddit-felhasználó mérte, az eredményt a Wccftech ismertette 2026. december 29-én. A program neve Intel Computing Improvement Program, röviden CIP. Az Intel a cikk megjelenéséig hivatalosan nem reagált.

Az R8Z3RX néven író felhasználó a WearWarden fejlesztője. Ez egy nyílt forráskódú eszköz, amely azt figyeli, melyik program mennyit ír a meghajtóra.

## Mit mértek

Az első tesztgép egy Framework Laptop 13 Pro volt Core Ultra X7 358H processzorral és 2 TB-os Crucial P3 SSD-vel. A Windows beépített eseménykövetése egy nap alatt 11,5 GB fájlírást rögzített egyetlen Intel-folyamatnál, az `esrv_svc.exe`-nél.

Ennek nagy része kis fájlokba ment. Egy 96,9 MB-os adatbázisba 7,98 GB-ot írt, egy 45,4 MB-osba legalább 2,81 GB-ot. Egy hálózatról leválasztott, többnyire tétlen virtuális gépen 2,32 GB jutott egy 28,8 MB-os adatbázisra.

A vizsgált verzió a 2.4.11261 volt, ezt az Intel 2026. december 1-jén adta ki.

## Mi lehet az oka

Az elemzés szerint a program egyenként menti el a sok apró mérési adatot, és az adatbázis minden alkalommal egy teljes, 4 KB-os blokkot ír újra. Amikor ugyanezeket az adatokat percenként, egy csomagban mentették, a mennyiség 2315 MB-ról 68 MB-ra esett, vagyis 97 százalékkal. Ezt a magyarázatot az Intel nem erősítette meg.

Van még egy bizonytalanság. A számok azt mutatják, mennyit írt a Windows a fájlokba, és ez nem feltétlenül egyezik a memóriachipek tényleges kopásával. Ráadásul egyetlen ember két rendszeréről van szó.

## Mennyire súlyos

Ebben az ütemben egy év alatt körülbelül 4,2 TB gyűlne össze. A Wccftech szerint ez önmagában aligha rövidíti meg érezhetően a legtöbb mai SSD élettartamát. A lap az írások nagy részét mégis elkerülhetőnek tartja, főleg most, hogy drágábbak a meghajtók. Az AMD és az Nvidia illesztőprogramjairól is érkeztek hasonló jelentések.

## Mit gyűjt a program

Az Intel támogatási oldala szerint a CIP a szoftverek használatát, a hardver és a rendszer adatait, valamint a meglátogatott weboldalak kategóriáit rögzíti. Pontos webcímet, nevet és e-mail-címet az Intel szerint nem gyűjt. Az adatokat legfeljebb hét évig őrzik meg. Semmit sem rögzít, ha nem kattintasz az elfogadás gombra a meghívón, amely az Intel Driver & Support Assistant mellett is felbukkanhat.

## Mit jelent ez a vállalkozásodnak

Nézd meg, ott van-e a program a gépeiteken. A Windows beállításaiban, a telepített alkalmazások listáján keresd az Intel Computing Improvement Program nevet. Itt el is távolíthatod, az Intel illesztőprogramjai megmaradnak. Ha magad is látni szeretnéd az írásokat, indítsd el a `resmon` programot, és a Lemez lapon rendezd a folyamatokat írási sebesség szerint.

Céges gépen adatvédelmi okból is érdemes utánanézni. Az alkalmazáshasználatot és a weboldalak kategóriáit rögzítő eszköz csak tudatos döntés alapján fusson, ne azért, mert egy illesztőprogram frissítésekor valaki rákattintott az elfogadásra.

Forrás: [Wccftech](https://wccftech.com/after-amd-and-nvidia-intels-optional-telemetry-software-is-reportedly-writing-11-5-gb-of-data-to-ssds-every-day/), [Intel](https://intel.com/content/www/us/en/support/topics/idsa-cip.html)
