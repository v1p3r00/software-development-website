---
title: "Natív NVMe-meghajtót kap a Windows 11, először az Insider-tesztelőknél"
description: "A Windows Serverben már működő meghajtó a Canary csatornára tart. A szerveres tesztekben akár 65 százalékkal gyorsult a kis blokkos olvasás."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "NVMe SSD meghajtó"
coverCredit: "Fotó: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-hírek, hardware, windows]
date: 2026-12-25 07:35
image: /articles/windows-11-native-nvme-driver/share-hu.jpg
---

A Microsoft a Windows 11-be is elhozza natív NVMe-meghajtóját, elsőként a Windows Insider program Canary csatornájának tesztelőihez. A Tom's Hardware december 24-én írt a tervről Greg Garbern, a Microsoft vezető szoftverfejlesztési menedzserének előadása alapján. Az előadás augusztusban hangzott el a Future of Memory and Storage konferencián, a felvétele viszont csak néhány hete jelent meg.

## Még nincs ott minden buildben

Az előadás szerint a meghajtó még az idén a Canary csatornára kerülne, a 29500-as vagy újabb buildekbe. A Canary már a 29700-as tartománynál jár, ezért a Tom's Hardware szerint csúszhat a bevezetés. A Windows 11 általános kiadására nincs dátum.

## Miért lassabb a régi megoldás

Az NVMe a modern SSD-k protokollja, amelyet sok párhuzamos kérés kezelésére terveztek. A Windows eddig egy szoftveres hídon át SCSI-parancsokra, vagyis egy régebbi tárolóprotokollra fordította le az NVMe-kéréseket. Ez korlátozza a párhuzamos sorok előnyét, és processzoridőbe kerül. Az első NVMe-szabvány több mint 15 éve jelent meg.

A Windows Server nagyjából egy éve kapta meg a natív támogatást. Ott akár 78 százalékkal nagyobb véletlenszerű olvasási teljesítményről és akár 47 százalékkal kisebb processzorterhelésről számoltak be.

## Hol látszik a különbség

A cikkben idézett StorageReview-mérések szerint a nyereség erősen függ a feladattól:

- **4K véletlenszerű olvasás:** 6,1 helyett 10,06 GiB/s, körülbelül 65 százalékos javulás
- **64K véletlenszerű olvasás:** 74,3 helyett 91,2 GiB/s, körülbelül 23 százalékos javulás
- **64K szekvenciális írás:** 44,7 helyett 50,1 GiB/s, körülbelül 12 százalékos javulás
- **64K szekvenciális olvasás:** gyakorlatilag változatlan
- **128K szekvenciális írás:** 0,8 százalékkal lassabb

Nagy fájlok másolásánál tehát alig változna valami. A sok apró, szétszórt olvasás az, ahol a meghajtó sokat számít.

## A registry-trükköt már letiltották

Nem sokkal a szerveres megjelenés után a felhasználók találtak egy registry-módosítást, amely az otthoni Windowsban is bekapcsolta ugyanezt a meghajtót. Egy tesztelő egy Crucial T705 SSD-vel bizonyos feladatokban akár 85 százalékos gyorsulást mért, egy másik akár 22 százalékkal gyorsabb véletlenszerű írást. A Microsoft néhány hónapon belül letiltotta a trükköt.

A cég azon is dolgozik, hogy a Windows jobban kezelje az SSD-k gyors SLC-gyorsítótárát, valamint az úgynevezett Dataset Management jelzéseket. Ezek a címkék megmondják a meghajtónak, mely adatok tartoznak össze. Ez csökkentheti az SSD kopását, ha a vezérlő firmware-e használja őket.

## Mit jelent ez a vállalkozásodnak

Ma még nincs mit megvenned vagy telepítened. A Canary-buildek tesztelésre valók, munkahelyi gépre ne tedd fel őket. Ha a cégedben adatbázis, virtuális gép vagy nagy szoftverfordítás fut windowsos PC-n, a stabil megjelenés után érdemes lesz méréseket végezned. Irodai munkához ne tervezz hardvervásárlást ezekre a számokra, mert szerveres tesztekből és korai kísérletekből származnak.

Forrás: [Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders)
