---
title: "Az AWS új EBS-köteteinél a tárolt adatért fizetsz, egy másik típus két zónába ment"
description: "A gp3a és io2a kötetek díja a tárolt adatot követi, nem a beállított méretet. A Multi-AZ kötet egyidejű másolatot tart, de a két funkció nem kombinálható."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Szerversorok egy egyetemi adatközpontban"
coverCredit: "Fotó: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-hírek, cloud, aws, storage]
date: 2026-12-27 07:16
image: /articles/aws-ebs-adaptive-multi-az-volumes/share-hu.jpg
---

Két új lehetőséggel bővült az AWS Elastic Block Store (EBS) szolgáltatása, amely a felhős szerverek virtuális lemezeit adja. Az Adaptive Volumes köteteknél a ténylegesen tárolt adat után fizetsz. A Multi-AZ kötetek egy második példányt is tartanak egy másik zónában. Az AWS november végén jelentette be mindkettőt, a részleteket és az első visszajelzéseket az InfoQ december 26-án foglalta össze.

## Az adatért fizetsz, nem a lemezméretért

A hagyományos EBS-kötetnél megadsz egy méretet, és a teljes tárhelyet fizeted, akkor is, ha a lemez nagy része üres. Sok csapat biztonságból nagyobb méretet választ, így olyan helyért is fizet, amelyet nem használ.

Az új kötetnek két típusa van, a gp3a és az io2a. Teljesítményük megegyezik a gp3 és az io2 típuséval, a tárolási díj viszont a tárolt adatot követi. Az AWS ekkora megtakarítást ígér:

- a gp3a legfeljebb 50%-kal olcsóbb a gp3-nál, 250 GB-nál nagyobb köteteken
- az io2a legfeljebb 25%-kal olcsóbb az io2-nél

A felhasznált helyet a CloudWatch új mérőszáma, a `VolumeConsumedBytes` mutatja.

## A törölt fájlokra figyelni kell

Egy fájl törlésétől nem csökken magától a számla. Az operációs rendszernek jeleznie kell a tárolónak, hogy a hely felszabadult. Erre való a TRIM, más néven discard parancs. Az új köteteken a TRIM be van kapcsolva, a meglévőket egyszer le kell választani, majd újra csatlakoztatni.

Az operációs rendszeren is be kell állítani a dolgot. Linuxon ez jelentheti az `fstrim` rendszeres futtatását.

## Második példány egy másik zónában

A Multi-AZ kötet egyszerre két rendelkezésre állási zónába írja az adatot. Ha az egyik zóna kiesik, a másikban már minden megvan, ezért az AWS szerint az átálláskor nem vész el adat.

Ez csak gp3 és io2 típussal működik, és az Adaptive Volumes funkcióval nem kombinálható. Kötetenként kell tehát eldöntened, hogy az olcsóbb tárolás vagy a második példány fontosabb.

## Az első visszajelzések

Az InfoQ szerint az első vélemények óvatosan pozitívak. Egy Reddit-felhasználó számítása szerint a gp3-hoz képest 250 GB körül van a fordulópont, és 500 GB-tól lesz egyértelműen versenyképes az új típus. Ez egyéni becslés, nem az AWS adata.

Mások azt kifogásolták, hogy az AWS nem magyarázza el világosan a költségeket. Többen megjegyezték, hogy mostantól a növekedést kell figyelni. Egy elszabadult naplófájl eddig egy fix árú lemezt töltött meg, itt viszont a számlát növeli.

## Mit jelent ez a vállalkozásodnak

Először nézd meg, mennyire vannak tele a köteteid. A gp3a a nagy, többnyire üres lemezeknél éri meg a leginkább. Kicsi vagy majdnem teli köteteken kevés vagy semmi megtakarítás nem várható, ezért előbb számolj a saját régiód áraival.

Átállás előtt ellenőrizd, hogy működik-e a TRIM a szerveren, és állíts be riasztást az új mérőszámra. Ha egy adatbázis leállása sokba kerül, érdemes kipróbálnod a Multi-AZ kötetet. Ez egy zóna kiesése ellen véd, de az egyidejű másolat a véletlen törlést is átveszi, így mentésre továbbra is szükséged van.

Forrás: [InfoQ](https://www.infoq.com/news/2026/12/aws-ebs-adaptive-volumes/)
