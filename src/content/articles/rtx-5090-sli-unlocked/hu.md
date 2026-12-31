---
title: "Egy tuningoló szerint RTX 50-es kártyákon is megy az SLI, két RTX 5090 harmadik lett a 3DMarkban"
description: "A két RTX 5090 NVLink-híd nélkül 40 160 pontot ért el a Time Spy Extreme tesztben. A módszer titkos, játékokban mért eredményt pedig nem mutattak."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passzív hűtésű videokártya HDMI kimenettel"
coverCredit: "Fotó: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-hírek, hardware]
date: 2026-12-31 07:30
image: /articles/rtx-5090-sli-unlocked/share-hu.jpg
---

Egy Madness! néven ismert tuningoló azt állítja, hogy a GeForce RTX 50-es sorozaton is működésre bírta az SLI-t, az Nvidia régi, videokártyákat összekapcsoló technológiáját. Két együtt dolgozó RTX 5090 a harmadik helyet szerezte meg a 3DMark egyik ranglistáján, írta a Wccftech 2026. december 30-án. Az Nvidia ezeken a kártyákon nem támogatja az SLI-t. Az X-en @madness727 néven író tuningoló nem árulta el, hogyan oldotta fel.

## Az eredmény

A teszt a 3DMark Time Spy Extreme volt, egy nagy terhelést adó mesterséges mérés. A gépben két vízhűtéses Asus GeForce RTX 5090 és egy Intel Core i9-14900K processzor dolgozott.

- **Összpontszám:** 40 160
- **Grafikus pontszám:** 55 507
- **Processzorpontszám:** 15 647

Ez a cikk írásakor a harmadik helyhez volt elég a teszt dicsőséglistáján. Az ilyen listák sorrendje az új eredményekkel folyamatosan változik.

## Miért szokatlan ez

Az SLI-vel egy PC két vagy több GeForce kártya között osztotta el egy játék kirajzolását. A későbbi kártyák a gyors adatcseréhez egy NVLink nevű fizikai hidat használtak. Az RTX 5090-en nincs ilyen csatlakozó, a két kártyának tehát híd nélkül kellett adatot cserélnie.

Az Nvidia évekkel ezelőtt hátat fordított a technológiának. 2020 szeptemberében jelentette be, hogy 2021 januárja után nem készít több SLI-profilt a drivereihez, erről akkor a TechPowerUp is írt. Azóta az egyes játékok fejlesztőin múlik, hogy támogatnak-e több kártyát.

## Mit bizonyít a teszt

A Time Spy magától is tud több videokártyát használni. A készítő, az UL dokumentációja szerint, amelyet a Wccftech idéz, a teszt a DirectX 12 Explicit Multi-Adapter nevű funkciójára épül. A kártyák felváltva dolgoznak, és mindegyik minden második képkockát rajzolja ki.

A jó pontszámból ezért nem következik, hogy a hétköznapi játékok is gyorsabban futnának. Madness! szerint a feloldás DirectX 11-es tesztekben is működik. Ez érdekesebb lenne, mert a régebbi programok a driverre támaszkodnak. Független megerősítés erre sincs.

## Miért nehezebb a játékokkal

A Wccftech több akadályt is felsorol. A mai játékok gyakran olyan felskálázást használnak, amely a korábbi képkockákból építi fel a képet. Ha két kártya felváltva rajzol, ezeket az adatokat át kell küldeni egyikről a másikra, és ez időbe kerül. A régi SLI-s gépeken a mikroakadás is gondot okozott, vagyis a képkockák egyenetlen időközönként követték egymást. Az átlag jól mutatott, a mozgás mégsem volt sima.

A második kártyának hely, hűtés és jóval erősebb tápegység is kell.

## Mit jelent ez neked

Ez egy lelkes tuningoló rekordkísérlete, nyilvános program vagy leírás nincs hozzá. Ha gyorsabb játékot szeretnél, egyetlen erősebb kártyát vegyél, és ne tervezz másodikkal. A videórenderelés és az AI más helyzet. Az ilyen programok közül sok már ma is tud külön-külön több kártyát használni, és ehhez nincs szükségük SLI-re.

Forrás: [Wccftech](https://wccftech.com/nvidia-sli-reportedly-unlocked-on-geforce-rtx-50-series-gpus-dual-rtx-5090s-secure-third-place-in-3dmark-hall-of-fame/), [TechPowerUp](https://www.techpowerup.com/272378/nvidia-will-stop-creating-sli-driver-profiles-after-january-2021?cp=1)
