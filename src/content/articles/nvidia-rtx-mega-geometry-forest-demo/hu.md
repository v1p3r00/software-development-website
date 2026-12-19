---
title: "Nyílt forráskódúvá tette az NVIDIA 60 millió animált növényt tartalmazó, path tracinges erdődemóját"
description: "Az NVIDIA RTX Mega Geometry erdődemója egy 25 km²-es erdőt több mint 60 fps-sel jelenít meg RTX 4090-en, 6 GB jelenetadattal. A Vulkan és DirectX 12 kód Apache 2.0 licencű."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Mérnök 3D modellen dolgozik a számítógépnél"
coverCredit: "Fotó: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-hírek, 3d-grafika, nvidia, játékfejlesztés]
date: 2026-12-19 07:16
image: /articles/nvidia-rtx-mega-geometry-forest-demo/share-hu.jpg
---

Az NVIDIA nyilvánosságra hozta egy path tracinget használó erdődemó forráskódját, amely azt mutatja meg, hogyan kezeli az RTX Mega Geometry technológia a több mint 60 millió, egyenként a szélben mozgó növényt. Az NVIDIA adatai szerint, amelyekről a Wccftech 2026. december 18-án számolt be, a 25 négyzetkilométeres jelenet GeForce RTX 4090-en másodpercenként több mint 60 képkockával fut, a jelenet elemei pedig nagyjából 6 GB videomemóriát foglalnak. A kód Vulkan és DirectX 12 változatban, Apache 2.0 licenccel érhető el a GitHubon.

## Mit mutat a demó

A sűrű növényzet a sugár- és útkövetéses renderelés egyik legnehezebb esete. Minden levél és tűlevél geometria, amelyen a sugarakat ellenőrizni kell, és ha a növények mozognak a szélben, a sugárkövetést gyorsító adatszerkezeteket minden képkockánál frissíteni kell. Teljes részletességnél a demó erdeje az NVIDIA szerint nagyjából 16 milliárd sugárkövetési példányt igényelne.

A tesztgépben az RTX 4090 mellett Intel Core i9-14900K processzor dolgozott. A demó belül 2560x1440-es felbontásban renderel, a DLSS Ray Reconstruction zajszűri és 4K-ra skálázza a képet. Az NVIDIA szerint a képkockasebesség akkor is 60 fölött marad, amikor a kamera közeli nézetből tágas áttekintő képre vált.

## A technikák a háttérben

A demó több olyan funkciót kombinál, amelyet az NVIDIA az RTX Mega Geometry név alatt foglal össze:

- A Cluster Acceleration Structures (CLAS) lehetővé teszi, hogy a növényzet részletességi szintjei közös geometriát használjanak, és ne kelljen mindegyiket külön tárolni.
- Az Opacity Micromaps (OMM) megőrzi a levelek és tűlevelek finom formáját anélkül, hogy minden részletet háromszögként kellene tárolni.
- A Partitioned Top-Level Acceleration Structures (PTLAS) csak a jelenet animált részeit építi újra. Az NVIDIA szerint ez önmagában 25 százalékkal csökkenti a képkockaidőt.
- Az adaptív terep-tesszeláció a kamera helyzetéhez igazítja a talaj részletességét.

Az NVIDIA szerint a geometria újrahasznosítása és az opacity micromapok együtt nyolcadára csökkentik a részletességi szintek, a példányok és a gyorsító adatszerkezetek memóriaigényét. A közölt memóriabontásban az anyagtextúrák 1,39 GB-ot, a particionált legfelső szintű gyorsító szerkezet 1,01 GB-ot foglal.

A demó futtatásához az NVIDIA legalább Ada Lovelace generációs, minimum 12 GB videomemóriás RTX kártyát ajánl.

## Kapcsolat a The Witcher 4-gyel

A technológia nem csak laborkísérlet. A CD Projekt RED megerősítette, hogy a növényzetkezelési megoldás bekerül a The Witcher 4-be. A GDC 2026-on a demó egy korábbi, a CD Projekt RED fáival készült változata 4K-ban nagyjából 80 fps-sel futott RTX 5090-en, 1440p-ben pedig 58 fps-sel RTX 4070-en, mindkét esetben DLSS Ray Reconstruction Quality módban. Erről akkor több lap is beszámolt, köztük a Wccftech és a TweakTown.

A Wccftech figyelmeztet, hogy a demó csak a terepre és a növényzetre összpontosít. Egy teljes nyitott világú játékban karakterek, fizika, mesterséges intelligencia, adatfolyam-kezelés és sok más terhelés is van, így ezek a képkockasebességek nem vihetők át egy az egyben egy kész játékra.

## Nyílt kód fejlesztőknek

Az új kiadás az NVIDIA nvpro-samples gyűjteményében jelent meg a GitHubon, Vulkanhoz vk_forest_ray_tracing, DirectX 12-höz dx12_forest_ray_tracing néven. Az NVIDIA technikai leírást is közzétett az RTX whitepaper-tárolójában.

Az Apache 2.0 licenc lehetővé teszi, hogy a fejlesztők és a motorfejlesztő csapatok tanulmányozzák, módosítsák és újrahasznosítsák a kódot, kereskedelmi projektekben is.

## Mit jelent ez a vállalkozásodnak

A játékstúdióknak és a valós idejű vizualizációval foglalkozó cégeknek, például az építészet, a szimuláció vagy a külső környezetek digitális ikreinek területén, a demó működő mintát ad a path tracinges növényzethez olyan memóriakeretben, amely belefér a felsőkategóriás videokártyákba. Mivel a kód nyílt, és mindkét nagy PC-s grafikus API-hoz elérhető, a csapatok közvetlenül kipróbálhatják a technikákat, nem kell megvárniuk, amíg a kereskedelmi motorokba bekerülnek. A hardverigény továbbra is RTX 40-es sorozat vagy újabb, ezért a régebbi vagy nem NVIDIA hardverre célzó projekteknek tartalék megoldás kell.

Forrás: [Wccftech](https://wccftech.com/nvidia-releases-rtx-mega-geometry-forest-demo-with-60-million-animated-plants-running-at-over-60-fps-on-an-rtx-4090-with-just-6-gb-of-vram/), [NVIDIA a GitHubon (Vulkan)](https://github.com/nvpro-samples/vk_forest_ray_tracing), [NVIDIA a GitHubon (DirectX 12)](https://github.com/nvpro-samples/dx12_forest_ray_tracing), [TweakTown](https://www.tweaktown.com/news/110865/witcher-4-rtx-mega-geometry-foliage-demo-runs-at-almost-60-fps-on-an-rtx-4070-and-80-fps-at-4k-on-a-rtx-5090/index.html)
