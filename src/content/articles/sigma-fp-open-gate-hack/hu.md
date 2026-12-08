---
title: "Open gate 3K raw felvételt ad a Sigma fp-nek egy firmware-módosítás"
description: "Az ingyenes, kísérleti mod 3000 x 2000-es, 12 bites CinemaDNG-t rögzít 24 fps-sel külső SSD-re."
cover: "/images/library/lib-creative-camera/cover.webp"
coverAlt: "Full-frame tükör nélküli fényképezőgép váza"
coverCredit: "Fotó: Franz van Duns / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Sony_Alpha_7R_IV_elevated_front_view_of_camera_body_with_exposed_sensor.jpg"
tags: [it-hírek, kreatív eszközök, kamerák, visszafejtés]
date: 2026-09-30 13:45
---

Egy kísérleti firmware-módosítás lehetővé teszi, hogy a Sigma fp a szenzor teljes felületéről rögzítsen 3K nyers videót. A mod egy 3K opciót ad hozzá, amely 3000 x 2000 pixeles CinemaDNG felvételt készít 24 fps-sel, 12 biten, a szokásos 16:9-es kivágat helyett a teljes 3:2-es szenzort használva. A CineD 2026. szeptember 30-án írt róla.

## Mit tud a módosítás

A módosítást egy Vitaly Li nevű fejlesztő készítette, és egy Sigma fp felhasználói csoportban osztotta meg a Facebookon. Egy 3K pontot ad a gép Quick Set menüjéhez. A felvétel nem írható SD kártyára, ezért külső SSD-re kell rögzíteni. Egy felhasználó nagyjából 18 perces felvételi időről és arról számolt be, hogy a klipek első képkockája rózsaszín lehet. A buildet csak az 5.02-es firmware-en tesztelték.

Li egyértelművé teszi az állapotot: mindenki saját felelősségére használja, mert a munka még folyamatban van.

## Hogyan fut

A telepítés két fájlt másol az SD kártya gyökerébe. Az fpSup nevű nyílt forráskódú Sigma fp projekt dokumentációja szerint a kód egy AutoRun.txt fájlon keresztül a memóriából fut, és semmi nem íródik a gép flash memóriájába. Ha a fájlt törlik, és a gépet akkumulátor nélkül, hidegen indítják újra, visszaáll a gyári állapot.

Az [fpSup projekt](https://github.com/ijigen/fpSup) saját, OG3K nevű open gate buildet is kínál, egyelőre alfa állapotban. A CineD szerint ez 3024 x 2010 pixeles nyers képet tárol 3008 x 2000-es DNG kivágással, 8, 10 és 12 bites CinemaDNG-t kínál, és 23,976 és 100 fps közötti képfrissítéseket sorol fel. A felvételhez ki kell kapcsolni a Super35 kivágást, és eddig csak a 25p felvételt 180 fokos zársebességgel ellenőrizték képkockáról képkockára.

## Miért fontos

A 2019-ben megjelent Sigma fp az egyik legkisebb teljes képkockás gép, amely CinemaDNG nyers formátumban rögzít. A szenzora 3:2 arányú, de videóban hivatalosan csak egy 16:9-es területet rögzít. Az open gate rögzítés a szenzor teljes magasságát használja, így a filmesek utólag újrakomponálhatnak, függőleges videóhoz vághatnak, vagy anamorf objektívet használhatnak.

Az open gate az újabb filmes és hibrid gépeken már általános. Ha egy közösségi módosítás elhozza az fp-re, egy hétéves gép kap meg egy olyan funkciót, amelyet a gyártó soha nem adott hozzá. A tulajdonosoknak érdemes számolniuk azzal, hogy a nem hivatalos firmware-módosítások hibákat okozhatnak, és az eredmények még nincsenek teljesen tesztelve.

Forrás: [CineD](https://www.cined.com/sigma-fp-open-gate-hack-3k-32-cinemadng-12-bit-raw-full-sensor-readout/), 2026. szeptember 30.
