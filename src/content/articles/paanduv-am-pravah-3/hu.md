---
title: "WAAM-szimulációt kapott az AM PravaH 3.0 fém 3D-nyomtatáshoz"
description: "Az indiai Paanduv hőmechanikai elemzést és szkennelési mintázat-eszközöket is ad."
cover: "/images/library/lib-3dp-printer-3/cover.webp"
coverAlt: "3D nyomtató egy fablabban"
coverCredit: "Fotó: Adoscam / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Imprimante_3D.jpg"
tags: [it-hírek, maker, 3D-nyomtatás]
date: 2026-11-28 14:45
---

Az indiai Paanduv Applications szimulációs szoftverfejlesztő kiadta az AM PravaH v3.0-t (kódneve "Enchanting Eagle"), amely a fém 3D nyomtatás szimulációját az olvadékfürdőtől a teljes alkatrészig és nyomtatási tálcáig terjeszti ki. A kiadásról Rodolfo Hernández írt a 3D Printing Industryn 2026. november 28-án.

## Az olvadékfürdőtől az alkatrészig

A korábbi verziók az olvadékfürdő dinamikájára és a mikroszerkezetre összpontosítottak, arra a nagyon kis léptékre, ahol a fém megolvad és megszilárdul. A 3.0 végeselemes Part Scale modult kapott. A felhasználó STEP geometriát importál, amelyet a program hálóz, majd rétegről rétegre szimulál. A hőtani elemzés hőmérséklet-eloszlást ad, a mechanikai elemzés pedig deformációt és maradó feszültséget becsül, ami a fém nyomatok vetemedésének és repedésének két fő oka.

A hőt kétféleképpen lehet bevinni. A flash heating rövid hőbevitelt ad egy teljes rétegre, mielőtt az lehűl. A mozgó hőforrás ellipszoid Goldak-hőfluxust használ, amely pontos vagy egyszerűsített pásztázási pályát követhet.

## WAAM és LPBF

A másik fő újdonság a huzalíves additív gyártás (WAAM) munkafolyamata. Ez hegesztőívvel épít nagy fém alkatrészeket. A szimuláció varratszintű modellt (paraméterhangolás, hibabecslés), mikroszerkezet-modellezést és rétegenkénti végeselemes elemzést kombinál. Bemenet többek között a huzaladagolás, a haladási sebesség, az áram és a feszültség. Kimenet a hőtörténet, a hőfelhalmozódás, a hűlési sebesség, a deformáció és a maradó feszültség.

A lézeres porágyas olvasztásnál (LPBF) a pásztázási minták most már a felületen is generálhatók, olyan beállításokkal, mint a rétegszám, a pásztázási sebesség, a sávtávolság, a rétegvastagság és a rétegek közti szünet. A kiadás áttervezett, folyamatközpontú felületet és frissített WAAM- és huzallézeres megoldókat is hoz.

## Elérhetőség

Az AM PravaH Windowson és Linuxon fut, Ubuntu 20.04-hez csomagolt telepítővel. A Paanduv oktatási, kutatási és kereskedelmi licencet kínál, előfizetéssel és többéves opcióval. Az árak nem nyilvánosak. Adwaith Gupta, a cég vezérigazgatója és alapítója szerint a Paanduv célja mindig is az volt, hogy erősítse a fizikai alapú szimuláció szerepét az additív gyártásban.

## Háttér

A hő-mechanikai szimuláció egyre inkább alapkövetelmény a fémnyomtatásban. A 3D Printing Industry példaként az AMCM-et említi, amely a PanX szimulációt az EOSPRINT-be integrálta, és az Aibuildet, amely 2025-ben hőszimulációt adott nagyméretű nyomtatási pályatervező szoftveréhez.

Erről írt még a [Paanduv Applications](https://www.paanduvapplications.com/).

Forrás: [3D Printing Industry](https://3dprintingindustry.com/news/paanduv-adds-part-scale-analysis-and-waam-simulation-to-am-pravah-v3-0-257497/), 2026. november 28.
