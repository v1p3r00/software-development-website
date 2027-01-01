---
title: "Megjelent az EndeavourOS Triton: jön a COSMIC, távozik a MATE, az LXDE és az i3"
description: "Az Arch-alapú disztribúció december 30-i kiadása Linux 7.3-mal, Wayland alatt futó élő környezettel és biztosabb NVIDIA-indítással érkezett."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, open-source]
date: 2027-01-01 07:20
image: /articles/endeavouros-triton/share-hu.jpg
---

Triton néven új telepítőképet adott ki 2026. december 30-án az EndeavourOS, az Arch Linuxra épülő disztribúció. Az élő környezet mostantól Waylanden futtatja a KDE Plasmát, a telepítőben megjelent a COSMIC asztali környezet, három régebbi lehetőség pedig kikerült.

Ha már EndeavourOS-t használsz, nem kell újratelepítened. A projekt közlése szerint a futó rendszereket nem kell Tritonra frissíteni, elegendők a szokásos csomagfrissítések. A változások a telepítőképet és az új telepítéseket érintik.

## Új asztali környezetek

- **Bekerült a COSMIC.** A System76 által fejlesztett asztali környezet telepítéskor választható, és saját bejelentkező képernyőt kap.
- **Az i3 helyére a Sway lép.** Mindkettő csempéző ablakkezelő, amelyet főleg billentyűzetről irányítasz. A Sway az i3 elveit követi, de Waylandre készült.
- **Kikerült a MATE és az LXDE.** Ennek okát a bejelentés nem közli.
- **A Budgie továbbra is hiányzik.** Az Archban már Wayland-munkamenetként érkezik, amelyet a csapat még nem tart elég érettnek.

A Plasma csak Waylanddel települ, és az SDDM helyett a saját bejelentkezéskezelőjét használja. Az Xfce, a Cinnamon és az LXQt alapból továbbra is a régebbi X11-en fut, és mindegyik magával hozza a szükséges csomagokat.

## Biztosabb indulás NVIDIA kártyával

Az alapértelmezett indítási lehetőséget minden videokártyához szánják. NVIDIA hardveren a nyílt forráskódú nouveau és NVK meghajtót használja, és a telepített rendszer is ezt kapja. A csapat szerint ez megoldja az NVIDIA kártyás gépek indítási hibáit.

Külön menüpont indítja az NVIDIA saját meghajtócsomagját, az élő környezetben és a telepített rendszeren is. Ez a Turing és az újabb generációknak való, köztük az RTX kártyáknak. Régebbi kártyával válaszd az alapértelmezett lehetőséget.

A telepítőkép Linux 7.3.11-et, Mesa 26.3.3-at, 620.85.02-es NVIDIA meghajtót és Firefox 162.0.2-t tartalmaz.

## Javítások és ismert hibák

A kézi particionálás már helyesen igazítja a partíciókat a 4K-s szektorú lemezeken. Az NVMe és MMC tárolókat SSD-ként ismeri fel a telepítő. Azt a hibát is kijavították, amely miatt rossz billentyűzetkiosztás maradt a telepített rendszeren.

Az élő környezet automatikusan méretez nagy felbontású kijelzőkön és virtuális gépekben. Wayland alatt viszont korlátozott a másolás a virtuális gép és a gazdagép között. VirtualBoxban nincs közös vágólap és áthúzás. VMware alatt a vágólap megbízhatatlan, QEMU és SPICE esetén pedig nem lehet a virtuális gépből kifelé másolni.

Az élő környezet billentyűzetkiosztása nem vált át magától. A panel jobb oldalán találsz váltót, és a Welcome alkalmazásban is van hozzá gomb.

## Mit jelent ez neked

A Wayland az az újabb rendszer, amely az ablakokat a képernyőre rajzolja Linuxon, és a régi X11-et váltja. A Triton a disztribúciók általános irányát követi, de Xfce, Cinnamon vagy LXQt mellett itt az X11-nél is maradhatsz.

Új telepítéshez töltsd le a friss képet, és az élő környezetben előbb próbáld ki a videokártyát, a hangot és a billentyűzetet. Ha MATE-et, LXDE-t vagy i3-at használsz, a telepítő változása nem törli a meglévő rendszeredről. Az Arch folyamatosan frissül, ezért nagyobb frissítés előtt olvasd el a híroldalát, és ments a fájljaidról.

Forrás: [EndeavourOS](https://endeavouros.com/news/new-de-and-wm-options-and-live-environment-running-wayland-this-is-triton/), [Phoronix](https://www.phoronix.com/news/EndeavourOS-Triton)
