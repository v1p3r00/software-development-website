---
title: "Egyetlen paranccsal telepít macOS 27.2.1-et a Raspberry Pi 5-re a Pectin"
description: "Az ingyenes eszközhöz kell egy Mac is a telepítőkép elkészítéséhez. A hang, a 2D-grafika és a hálózat működik, az Apple Pay viszont nem."
cover: "/images/library/lib-maker-raspberry-2/cover.webp"
coverAlt: "Raspberry Pi panel felülről"
coverCredit: "Fotó: Lucasbosch / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_B%2B_top.jpg"
tags: [it-hírek, maker, raspberry-pi]
date: 2026-12-25 07:27
image: /articles/macos-raspberry-pi-5-pectin/share-hu.jpg
---

Egy Pectin nevű ingyenes eszköz egyetlen paranccsal telepíti a macOS 27.2.1-et a Raspberry Pi 5-re. A Notebookcheck kipróbálta, és december 24-én arról írt, hogy az egylapos gép eljutott a macOS asztaláig. Az első indulás egy 8 GB memóriás modellen 13 percig tartott.

## Mi kell hozzá

Az egyszerű parancs mögött van néhány feltétel. A telepítőképet egy igazi Macen kell elkészíteni, amelyen nagyjából 100 GB szabad hely szükséges. A rendszer ezután legalább 32 GB-os SD-kártyára, USB-meghajtóra vagy NVMe SSD-re kerül.

A Raspberry Pi 5 mellett a Raspberry Pi 500+ és a hivatalos IO-panelre szerelt Compute Module 5 is támogatott. Utóbbin a macOS már 4 GB memóriával is elindult.

A Pectin a ProjectMalum nevű rokon projektre épül, amely virtuális gép nélkül futtatja a macOS-t a Pi 5-ön. Lefordítja a kernelhívásokat, és meghajtókat ad azokhoz a hardverelemekhez, amelyeket a macOS nem ismer.

## Mi működik és mi nem

Az alapok rendben vannak, így a hang, a 2D-grafika és a hálózat is. Egy bemutatón a lap egy 60 Hz-es 4K-s és egy 144 Hz-es 1440p-s kijelzőt hajtott meg, közben az Xcode egy SwiftUI-alkalmazást futtatott hibakereséssel egy emulált iPhone 18 Pro Maxon.

A bemutatóhoz túlhajtott Pi-t használtak. Ezt Jeff Geerling fejlesztő és blogger írja, aki a két projekt karbantartóival együtt dolgozott az Xcode és az iPhone-szimulátor támogatásán.

A Notebookcheck szerint részben vagy egyáltalán nem működik:

- az AI-alkalmazások által használt Neural Engine
- a Secure Enclave-et igénylő alkalmazások, köztük az Apple Pay
- az Apple grafikus felülete, a Metal néhány funkciója
- a Safari egyes részei

Geerling hozzáteszi, hogy az Apple TV, az Üzenetek és az Apple Music még nem megy, az alkalmazások lassan indulnak, és az Apple semmilyen támogatást nem ad ehhez. A macOS egyik alapvető védelmét, a System Integrity Protectiont is ki kell kapcsolni.

## Ár egy igazi Machez képest

A Raspberry Pi 5 a Notebookcheck által belinkelt készletben körülbelül 200 dollár. Az Apple egyik legolcsóbb gépe, a MacBook Neo listaáron 699 dollár, akcióban 629 dollárért volt kapható. A különbség a valóságban kisebb, mert a Pi mellé kijelző, billentyűzet és tárhely is kell, a telepítéshez pedig egy Mac.

## Mit jelent ez neked

Ez hobbiprojekt. Jó kísérlet arra, hogy meddig lehet elmenni egy kis Arm-lappal, és Geerling elszigetelt macOS-es tesztgépként is lát benne lehetőséget szoftverfordításhoz. Fontos adatot ne tarts rajta, mert egy lényeges védelem ki van kapcsolva, és gyártói támogatás sincs mögötte. A Notebookcheck szerint akinek a munkájához teljes kompatibilitás kell, annak továbbra is igazi Macre van szüksége.

Ugyanez az alap jóval nagyobb gépen is fut, erről az [AMD-kártyás Arm Hackintosh](/hu/articles/arm-hackintosh-amd-metal-driver/) kapcsán írtunk.

Források: [Notebookcheck](https://www.notebookcheck.net/Pectin-runs-macOS-27-2-1-on-200-Raspberry-Pi-5-with-one-command.1487747.0.html), [Jeff Geerling](https://www.jeffgeerling.com/blog/2026/thelio-astra-hackintosh-with-amd-gpu/)
