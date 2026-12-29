---
title: "Kutatók megnyitották az olcsó ESP32-C3 chip wifis távolságmérését"
description: "A 40C3-on bemutatott módszerrel kiolvashatók a zárt firmware-ben rejtve maradó, nanoszekundumos wifi-időbélyegek. A kód nyílt forrású."
cover: "/images/library/lib-maker-solder/cover.webp"
coverAlt: "Elektronikai munkapad forrasztóállomással"
coverCredit: "Fotó: Windell Oskay from Sunnyvale, CA, USA / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg"
tags: [it-hírek, reverse-engineering, wifi, biztonság]
date: 2026-12-29 07:04
image: /articles/esp32-c3-wifi-distance-40c3/share-hu.jpg
---

Biztonsági kutatók megtalálták a módját, hogyan olvassák ki a pontos wifi-időbélyegeket az ESP32-C3-ból, amely sok okosotthoni és hobbieszköz olcsó chipje. Daniel von Kirschten és maxdos a 40. Chaos Communication Congress (40C3) első napján mutatta be a munkát, erről a Hackaday 2026. december 28-án írt. Ilyen időbélyegekből két eszköz megbecsülheti, milyen messze vannak egymástól.

## Hogyan mér távolságot a wifi

A rádióhullám fénysebességgel halad, egy nanoszekundum alatt nagyjából 30 centimétert tesz meg. Ha két eszköz pontosan feljegyzi, mikor indult el és mikor érkezett meg egy üzenet, az útidőből kijön a távolság.

A wifiben erre szabványos funkció van, a Fine Timing Measurement, röviden FTM. Az egyik eszköz időjeles üzenetet küld, a másik a saját időadatával válaszol. Az ESP32-C3-on a gyártó firmware-e végzi a számítást. A fejlesztő kap egy becsült távolságot, az eredeti időadatok viszont a zárt szoftverben maradnak.

## Mit értek el a kutatók

A csapat visszafejtette, hogyan kezeli az időt a chip wifis szoftvere. A tanulmányuk szerint a chip a hétköznapi wifikeretekhez is pontos időbélyeget készít, nem csak az FTM-üzenetekhez. Írtak egy kiegészítést, amellyel ezeket az adatokat bármelyik program elérheti.

Így a fejlesztő maga dönti el, hogyan szűri a méréseket, saját tartalmat tehet az üzenetekbe, és titkosítási ellenőrzést is adhat hozzájuk. A Hackaday a beltéri helymeghatározást is említi, ahol több, ismert helyen álló vevő figyeli ugyanazt a jelet.

A „Timestamps Unchained” című tanulmány 2026 júliusában, az ACM WiSec '26 konferencián jelent meg. A szerzők között a Müncheni Műszaki Egyetem kutatói is ott vannak.

## A bemutató

A kongresszuson egy olyan rendszert mutattak be, amely akkor old fel valamit, ha a megfelelő eszköz a közelben van. Hasonló ahhoz, amikor egy Apple Watch oldja fel a számítógépet. A cél az, hogy mindkét fél igazolja, kicsoda, és hogy tényleg közel van.

A távolság azért fontos, mert az egyszerű vezeték nélküli kulcsokat meg lehet téveszteni úgy, hogy a jelüket messzebbre továbbítják. A mért útidőt nehezebb hamisítani, mert a kerülővel a jel később ér oda.

## Pontosság és korlátok

Az egy nanoszekundumos felbontás nagyjából 30 centiméternek felel meg. Ez az adatok egy lépésköze, és nem jelenti azt, hogy minden eredmény ennyire pontos. A tanulmány óvatosabb: szabad rálátásnál méteres nagyságrendű döntéseket tart lehetségesnek. A falak, az emberek és a visszaverődések nehezítik a mérést.

A szoftver kutatási kód. A leírása több szkriptet is kaotikusnak nevez, és a soros kommunikáció sem teljesen megbízható. A bemutatóprogram grafikonján akár 30 másodperc is eltelhet, mire a megnövelt távolság látszik. A kipróbálásához legalább két ESP32-C3 lap kell.

## Mi várható

A Hackaday szerint a kutatók már más chipeket is vizsgálnak, köztük a legtöbb androidos telefonban lévő Broadcom-alkatrészeket. Ha sikerül, a telefonok külön hardver nélkül is részt vehetnének ilyen mérésben. Időpontot nem közöltek.

## Mit jelent ez a vállalkozásodnak

Emiatt semmit nem kell sürgősen frissítened. A munka egy rejtett funkciót tár fel, nem az eszközeid elleni támadást írja le. Akkor érdekes, ha beléptetőt, eszközkövetést vagy okoseszközt fejlesztesz, mert a lapok olcsók, a kód pedig átnézhető.

Valódi ajtózárat ne építs erre a bemutatóra. A közelséget csak az egyik jelnek tekintsd, tarts meg mellette egy második ellenőrzést, például PIN-kódot, és abban az épületben tesztelj, ahol a rendszert használni fogod.

Források: [Hackaday](https://hackaday.com/2026/12/28/40c3-liberating-distance-measurement-on-the-esp32-c3/), [Müncheni Műszaki Egyetem](https://www.sec.in.tum.de/i20/publications/timestamps-unchained-toward-secure-distance-bounding-on-commodity-wi-fi-hardware), [a projekt kódja](https://github.com/tum-itsec/timestamps-unchained)
