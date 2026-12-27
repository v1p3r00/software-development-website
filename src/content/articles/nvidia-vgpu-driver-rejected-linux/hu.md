---
title: "Nem kerül a Linux-kernelbe az Nvidia GPU-kat virtuális gépek között megosztó meghajtó"
description: "Az Nvidia mérnöke, Alexandre Courbot véglegesen elutasította a VGSP-javaslatot. Szerinte a kód helye a felhasználói térben van, erre már van prototípus."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, nvidia, virtualization]
date: 2026-12-27 07:03
image: /articles/nvidia-vgpu-driver-rejected-linux/share-hu.jpg
---

Elutasították azt a linuxos meghajtót, amellyel több virtuális gép osztozhatott volna egyetlen Nvidia videokártyán. Alexandre Courbot, az Nvidia mérnöke határozott és végleges nemet mondott a javaslatra, írta december 24-én a Phoronix. A kernelfejlesztők az ilyen hivatalos elutasítást NACK-nak hívják.

A javaslat Arthur Rasmussontól érkezett RFC formájában. Ezzel a fejlesztők véleményeket gyűjtenek, mielőtt a kód beolvasztását kérnék.

## Mit tudott volna a meghajtó

A meghajtó neve VGSP. Célja az volt, hogy a Linuxba épített KVM virtualizáció alatt futó több linuxos és windowsos vendég ugyanazt a fizikai Nvidia kártyát használja. A Turing generációt és az annál újabb kártyákat támogatta volna.

A vendégekre nem kellett volna külön szoftver. Az Nvidia szokásos meghajtói futottak volna rajtuk, változtatás nélkül. A gazdagép azt a felületet utánozta volna, amelyet ezek a meghajtók a GSP-től várnak. A GSP egy kis processzor a modern Nvidia kártyákon, amely a kezelési feladatok nagy részét végzi.

A kód az Open-IOV projekthez kötődik, amelynek decemberben jelent meg az 1.0-s előzetes kiadása. A projekt az Nvidia külön licencelt vGPU szoftvere nélkül tenné lehetővé a GPU megosztását.

## Miért utasították el

Courbot kifogása a kód helyére vonatkozik. Eszerint az emulációnak a felhasználói térben a helye, ahol a hétköznapi programok futnak, nem a kernelben.

Ennek gyakorlati következménye van. A kernelkód hibája az egész gépet leállíthatja, és amit a kernelbe felvesznek, azt évekig karban kell tartani. Egy felhasználói térben futó program külön frissíthető és újraindítható.

Courbot az Nvidiánál dolgozik, és a cég árulja a licencelt megoldást. Ezt jó tudni, de a Phoronix által közölt indok műszaki, licencelési érvet a cikk nem említ.

## A másik útra már van prototípus

A vitában szóba került egy másik megközelítés is. A Caraxes nevű, AI-eszközök segítségével Rustban írt prototípus a vfio-user-rs könyvtárral a kernelen kívül végzi el a munkát. Ez korai kísérlet, a Phoronix sem kész megoldásként mutatja be.

## Mi következik

Az elutasítás a hivatalos kernelre vonatkozik. A nyílt forráskódú fejlesztés külön is folytatódhat, ahogy az Open-IOV eddig is tette. Ilyenkor viszont a felhasználónak kell lefordítania és frissítenie a kernelmodulokat, és egy új kernelverzió el is ronthatja őket.

## Mit jelent ez a vállalkozásodnak

Ha arra vártál, hogy a GPU-megosztás hamarosan minden Linux-disztribúcióban ott lesz a hétköznapi Nvidia kártyákhoz, erre ne tervezz. A kernelen belüli út egyelőre lezárult, a felhasználói térben futó megoldás pedig még az elején tart.

Éles rendszerben továbbra is az Nvidia licencelt vGPU szoftvere jöhet szóba, vagy az, hogy egy teljes kártyát egyetlen virtuális géphez rendelsz. A nyílt projektek tesztkörnyezetbe valók, ahol egy összeomlás nem okoz kárt. Szélesebb használat előtt ellenőrizd a stabilitást, a vendégek elkülönítését és az Nvidia meghajtóinak licencfeltételeit.

Források: [Phoronix](https://www.phoronix.com/news/Mediated-vGPU-Driver-No), [Phoronix (Open-IOV)](https://www.phoronix.com/news/Open-IOV-1.0-Pre-Release)
