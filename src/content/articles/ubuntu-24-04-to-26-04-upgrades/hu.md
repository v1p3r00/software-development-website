---
title: "Már frissíthető az Ubuntu 24.04 LTS a 26.04 LTS-re"
description: "A Canonical engedélyezte a helyben történő közvetlen frissítést, amelyet azonnal vagy később is el lehet indítani."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-09-29 19:45
---

Az Ubuntu 24.04 LTS felhasználói most már közvetlenül, a megszokott frissítőeszközökkel válthatnak az Ubuntu 26.04 LTS-re. A Canonical az első pontkiadás, az augusztusban megjelent 26.04.1 után engedélyezte a helyben történő frissítést. Az OMG! Ubuntu 2026. szeptember 29-én írta meg, hogy a felhasználók parancssori kerülőutak nélkül frissíthetnek.

## Miért kellett várni

Az Ubuntu 26.04 LTS 2026. április 23-án jelent meg. A korábbi hosszú támogatású kiadásokhoz hasonlóan a Canonical csak az első pontkiadás után kínál LTS-ről LTS-re frissítést. A közbeeső hónapokat hibajavításra, csomagolási változtatásokra és a frissítési folyamat újratesztelésére használják, hogy a régebbi kiadást futtató gépek ne romoljanak el a váltáskor.

## Hogyan lehet frissíteni

Először a Szoftverfrissítővel telepíteni kell az összes függő frissítést. Ezután a frissítő jelzi, hogy elérhető az Ubuntu 26.04, és egy Frissítés gombot kínál. Aki a terminált szereti, futtathatja a `sudo do-release-upgrade` parancsot. Mindkét esetben grafikus varázsló vezeti végig a folyamaton. Ha a rendszeren a fő Ubuntu tárolókon kívüli szoftver is van, megjelenik egy kérdés a külső csomagokról. Az OMG! Ubuntu szerint ennek elfogadása általában biztonságos.

## Fontos változások

A legnagyobb változás, hogy az alapértelmezett GNOME asztal már nem fut X11-en. A frissítés után az Xorg telepítve marad, de a bejelentkező képernyőn nincs GNOME Xorg munkamenet. Az X11 alkalmazások továbbra is működnek az előre telepített XWaylanden keresztül. Az Xfce, az LXQt, a Cinnamon és a MATE asztal továbbra is támogatja az X11-et.

Az ajánlott memória is nőtt. Az oldal szerint a disztribúció a gördülékeny működéshez már 6 GB RAM-ot ajánl, míg a 24.04-nél csak 4 GB volt az ajánlás. Ezt nem kényszeríti ki a rendszer, így kevesebb memóriájú gépeken is működik a frissítés.

Az Ubuntu 26.04 a Linux 7.0-t, a GNOME 50-et, a Mesa 26.0-t, új alkalmazásokat, például a Showtime videolejátszót, újratervezett mappaikonokat, teljesítményjavulást és frissített illesztőprogramokat hoz.

## Maradás a 24.04-en

Akik inkább várnának, azoknak nem kell sietniük. Az Ubuntu 24.04 LTS 2029-ig kap normál frissítéseket, az Ubuntu Pro pedig ezután még öt év biztonsági javítást ad. A legtöbb asztali felhasználónak azonban mostantól ez a frissítési út a legegyszerűbb módja annak, hogy az új LTS-re váltson.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-2604-upgrades-live-2404), 2026. szeptember 29.
