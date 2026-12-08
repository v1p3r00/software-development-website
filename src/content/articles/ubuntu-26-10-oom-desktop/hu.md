---
title: "Megvédi az asztali munkamenetet memóriahiánykor az Ubuntu 26.10"
description: "Egy elszabadult böngészőfül így kisebb eséllyel viszi magával a teljes munkamenetet."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, disztribúciók, kernel]
date: 2026-09-20 21:15
---

Az Ubuntu 26.10 megváltoztatja, hogyan viselkedik a rendszer, amikor elfogy a memória, így egy elszabadult alkalmazás kisebb eséllyel viszi magával az egész asztali munkamenetet. A változásokat a Canonical mérnöke, Jean-Baptiste Lallement írta le az Ubuntu Discourse fórumon 2026. szeptember 18-án, az OMG! Ubuntu pedig szeptember 20-án számolt be róluk.

## A probléma

Ha egy linuxos rendszerben elfogy a memória, a kernel OOM-killere (out of memory) kiválaszt egy leállítandó folyamatot. A választás az úgynevezett OOM-pontszám alapján történik. Az Ubuntu asztalon sok alkalmazásnak és alapvető asztali szolgáltatásnak ugyanaz volt a pontszáma. A gyakorlatban ez azt jelentette, hogy a kernel a GNOME Shellt, és vele az egész munkamenetet is leállíthatta ahelyett, hogy a memóriát felfaló böngészőlapot állította volna le. A dbus által beállított közös prioritási pontszámokról egy Launchpad-hibajegy szól.

## Mi változik

Két változás érkezik a 26.10 fejlesztői kiadás ubuntu-settings csomagjában. Az egyik, hogy a kritikus asztali szolgáltatások alacsonyabb OOM-pontszámot kapnak, így a kernel OOM-killere kisebb eséllyel választja őket. Az alkalmazások és háttérszolgáltatások megtartják a magasabb alapértelmezett pontszámot, így előbb rájuk kerül a sor.

A másik, hogy a memórianyomást figyelő systemd-oomd felhasználói démon már nem állítja le a teljes felhasználói munkamenetet. A fórumbejegyzés szerint ezt az automatikus leállítást kikapcsolták.

## Első lépés

Lallement világosan beszélt a korlátokról. Szerinte a cél egyszerűen az, hogy az asztali munkamenet lehetőség szerint megmaradjon, és ez csak első lépés, amelytől az Ubuntu nem lesz immunis a memóriahiányra. A későbbi kiadásokra részletesebb OOM-szabályokat terveznek az egyes asztali szolgáltatásokhoz és alkalmazásokhoz.

## Időzítés

A változások időben megérkeznek az Ubuntu 26.10 bétájához, amely 2026. szeptember 24-re várható, a végleges kiadás pedig október 15-én jön. Aki memóriahiánykor váratlan viselkedést tapasztal, a [Discourse-szálban](https://discourse.ubuntu.com/t/improving-ubuntu-desktop-stability-under-memory-pressure/87945) jelezheti.

## Miért fontos

Az egész munkamenet elvesztése minden nyitott ablakkal és mentetlen dokumentummal az egyik legrosszabb, ami egy asztali gépen történhet. Egy böngészőlap elvesztése sokkal kisebb baj. Az, hogy a rendszer a megfelelő folyamatot állítsa le, apró beállítási változás, de nagy hatása van a mindennapi megbízhatóságra, különösen a legfeljebb 8 GB memóriájú gépeken.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-memory-oomd-changes), 2026. szeptember 20.
