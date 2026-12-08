---
title: "Véletlenül kimaradt az xxd az Ubuntu minimális felhőképeiből"
description: "A pollinate eltávolítása megváltoztatta a függőségeket, augusztusban ugyanígy tűnt el a curl."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók, DevOps]
date: 2026-09-22 05:15
---

Az Ubuntu 26.04 LTS minimális felhőképeiből véletlenül rövid időre eltűnt az `xxd` parancssori eszköz. Ez már a második ilyen eset volt, augusztusban a `curl` tűnt el. A Canonical mostanra mindkét eszközt visszaállította a 26.04-es képekben. Az OMG! Ubuntu 2026. szeptember 22-én számolt be az esetről.

## Mi tűnt el és miért

Az `xxd` egy kis segédprogram, amely hexadecimálisan mutatja egy fájl tartalmát, és a hexát vissza is tudja alakítani binárissá. Szkriptekben és hibakeresésnél is gyakran használják. Az eltávolítás egy másik változás mellékhatása volt. A Canonical kivette a `pollinate` eszközt, amely indításkor plusz véletlenszerűséget kért le a rendszer véletlenszám-generátorához. Ez megváltoztatta a függőségi láncot a kép alapcsomag-listájában, így azok a csomagok is kikerültek, amelyek csak a `pollinate` révén kerültek be, köztük az `xxd`.

Ugyanilyen láncreakció vitte el augusztusban a `curl`-t is a minimális képekből.

## Mennyire volt súlyos

Az `xxd` nem kell az operációs rendszer futtatásához, és az Ubuntu tárolójából `apt`-tal továbbra is telepíthető volt. Az OMG! Ubuntu azonban rámutat, hogy fej nélküli szervereken egy hiányzó eszköz könnyen észrevétlen marad, amíg egy szkript el nem hasal, és egyes környezetekben egyáltalán nem lehet csomagot telepíteni. Az automatizált felhőtelepítéseknél, amelyek egy eszköz meglétére számítanak, egy csendes eltávolítás munkafolyamatokat törhet el.

## A javítás

A problémát a cloud-images projekt 2164946-os Launchpad hibajegyében követték. A Canonical visszaállította az `xxd`-t és a `curl`-t a 26.04 LTS minimális felhőképekbe, mondván, nem akar visszalépést okozni azoknak, akik megszokták, hogy ezek ott vannak.

Az Ubuntu 26.10-nél más a helyzet. A Canonical ott szándékosan vette ki az `xxd`-t a minimális képekből, bár a tárolóban továbbra is elérhető. Akik a 26.10 minimális képeiben számítanak rá, külön kell telepíteniük.

## Miért fontos

A minimális felhőképek a lehető legkisebbek, ami csökkenti a támadási felületet és az indítási időt. A tartalmuk változása viszont eltörheti azokat a szkripteket, amelyek feltételezik, hogy egy eszköz mindig ott van. Az eset megmutatja, miért biztonságosabb, ha a telepítő szkriptek minden szükséges eszközt kifejezetten telepítenek, ahelyett hogy a kép alapértelmezett tartalmára hagyatkoznának, főleg az évekig futó LTS kiadásoknál.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-server-xxd-missing), 2026. szeptember 22.
