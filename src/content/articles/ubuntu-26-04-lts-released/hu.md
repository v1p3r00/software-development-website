---
title: "Megjelent az Ubuntu 26.04 LTS GNOME 50-nel és Linux 7.0-val"
description: "A Resolute Raccoon az első LTS-kiadás Xorg-munkamenet nélkül."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-04-23 19:45
---

A Canonical kiadta az Ubuntu 26.04 LTS-t, amelynek kódneve Resolute Raccoon. Az új, hosszú távú támogatású kiadás Linux 7.0 kernellel és GNOME 50-nel érkezik, és ez az első Ubuntu-kiadás Xorg asztali munkamenet nélkül. Az OMG! Ubuntu 2026. április 23-án számolt be a megjelenésről.

## Csak Wayland

A GNOME 50 már nem tartalmaz X11 asztalt, ezért az Ubuntu 26.04 asztala kizárólag Waylanden fut. A régebbi X11 alkalmazások XWaylanden keresztül továbbra is működnek, és a méretezésük is javult Waylanden. A változó képfrissítés (VRR) a támogatott kijelzőkön alapból be van kapcsolva, a távoli asztal pedig GPU-gyorsítást kapott.

A motorháztető alatt a kiadás Mesa 26.0 grafikus drivereket használ, az Nvidia driver alapértelmezetten a 595-ös sorozat. A ROCm és a CUDA elérhető az Ubuntu tárolóiból, ami megkönnyíti a GPU-s számítások és MI-eszközök beállítását. A SpaceMIT RISC-V hardverek támogatása is bekerült.

## Új és lecserélt alkalmazások

Több alapértelmezett alkalmazás változott:

- a Showtime váltja a Totemet videólejátszóként
- a Resources váltja a GNOME System Monitort
- a Document Viewer tollas rajzeszközöket és szabad szöveget kap
- az App Center már Deb csomagokat is kezel
- a Security Center a titkosított telepítések beállításait és az Ubuntu Pro állapotát is mutatja
- egy új telemetria panel szabályozza az Ubuntu Insights adatküldést

A Software & Updates eszköz kikerült, így nincs többé grafikus felület a PPA-k, tárolók és driverek kezelésére. A sudo most csillagokat mutat jelszó beírásakor. A Fájlok alkalmazás gyorsabb, a mappaikonok újak, az Ubuntu Dock pedig már nem áttetsző.

## Támogatás és gépigény

LTS kiadásként a 26.04 legalább öt év frissítést kap, az Ubuntu Pro pedig további öt év biztonsági támogatást ad. A Canonical 2 GHz-es kétmagos processzort, 6 GB RAM-ot és 25 GB szabad lemezterületet ajánl, bár 4 GB RAM-mal is működik. A 64 bites asztali ISO már több mint 6 GB. ARM64-es, Raspberry Pi-os és Windows Subsystem for Linux képfájlok is elérhetők.

## Hogyan lehet frissíteni

Az Ubuntu 25.10 felhasználói a következő napokban kapják meg a frissítési ajánlatot. Az Ubuntu 24.04 LTS-ről a közvetlen frissítés az első pontkiadással, az Ubuntu 26.04.1-gyel nyílik meg. Addig az OMG! Ubuntu tiszta telepítést javasol annak, aki nem akar várni.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/ubuntu-26-04-lts-released), 2026. április 23.
