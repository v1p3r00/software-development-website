---
title: "Con Kolivas kiadta a Linux 7.4-ck2-t, friss MuQSS ütemezővel asztali gépekhez és játékhoz"
description: "Az új javítások a processzorterhelés hibás leolvasását szüntetik meg, amely az órajel szabályozását zavarta. A kód a hivatalos kernelen kívül marad."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, open-source]
date: 2026-12-30 07:24
image: /articles/muqss-linux-7-4-ck2/share-hu.jpg
---

Con Kolivas 2026. december 29-én új javítócsomagot adott ki a Linux-kernelhez. A Phoronix beszámolója szerint a Linux 7.4-ck2 a MuQSS ütemező 0.33-as verzióját tartalmazza, és a stabil Linux 7.4 kernelhez készült.

Az ütemező a kernelnek az a része, amely eldönti, melyik program mennyi ideig használhatja a processzort. Ha a gép leterhelt, ezen is múlik, hogy az egér, a játék vagy a videó akadozik-e.

## Mit javít ez a verzió

A legfontosabb változás a processzorterhelés mérését érinti. A kernel ebből az adatból választja ki a processzor órajelét. Ha rosszul olvassa le a terhelést, a chip nem a feladathoz illő sebességgel futhat.

A Phoronix szerint a hiba két összetevőnél jelentkezett:

- **schedutil**, amely az ütemező adatai alapján állítja be az órajelet
- **az Intel P-State passzív módja**, vagyis az Intel processzorok meghajtójának az a módja, amely a sebesség kiválasztását az ilyen általános kerneleszközökre bízza

A javításokat az aktuális Linux 7.4-kódhoz is hozzáigazították. A bejelentés a kernel levelezőlistáján jelent meg.

## Visszatérés tíz év után

Kolivas éveken át készített kerneljavításokat azzal a céllal, hogy az asztali és mobileszközök gyorsabban reagáljanak. Egy korábbi ütemezőjéből fejlődött ki a MuQSS. Aztán időhiány miatt abbahagyta a munkát.

2026. augusztus 17-én tért vissza a Linux 7.2-ck1-gyel. Akkor azt írta, hogy tíz éve hagyott fel a javítócsomaggal, és azért kezdte újra, mert a nagy nyelvi modellek sokkal könnyebbé tették a kód összefésülését és a fejlesztést.

Már az augusztusi verzió is több volt egyszerű frissítésnél. Az Intel hibrid processzorain figyelembe veszi a gyors és a takarékos magok különbségét, a processzoridő elosztásánál pedig az adatok olvasását és írását is számításba veszi.

## Miért nincs benne a hivatalos kernelben

Kolivas nem tervezi beküldeni a kódot a hivatalos Linux-kernelbe, egyedül akarja karbantartani. A Phoronix ezt azzal magyarázza, hogy az elmúlt két évtizedben csalódott a kernelfejlesztés menetében.

Ennek a felhasználók számára is van következménye. A javításokat minden új kernelverzióhoz hozzá kell igazítani, és ez egyetlen emberen múlik. A legtöbb disztribúció alapból nem tartalmazza majd őket.

A Phoronix két cikkében nincs mérési eredmény. A lap augusztusban azt ígérte, hogy modern hardveren is teszteli a javításokat. Amíg ilyen mérések nem jelennek meg, a gyorsabb vagy simább működés a projekt célja, nem bizonyított eredmény.

## Mit jelent ez neked

Ha jól fut a linuxos géped, nincs teendőd. A disztribúciód saját kernele a biztonságosabb választás, mert automatikusan megkapja a biztonsági javításokat.

Ha szívesen kísérletezel, ezekre figyelj:

- A módosított kernelt a gyári mellé telepítsd, hogy indításkor a régit is választhasd.
- Ugyanazzal a játékkal vagy feladattal hasonlítsd össze a kettőt, és az átlagsebesség mellett a képkockaidőket is jegyezd fel.
- Szerveren vagy munkagépen ne használd úgy, hogy nincs visszaút.
- Nézd rendszeresen a frissítéseket, mert a saját fordítású kernelhez nem érkeznek meg maguktól a biztonsági javítások.

Forrás: [Phoronix](https://www.phoronix.com/news/MuQSS-Linux-7.4-ck2), [Phoronix, 2026. augusztus](https://www.phoronix.com/news/Con-Kolivas-Linux-Patches-2026)
