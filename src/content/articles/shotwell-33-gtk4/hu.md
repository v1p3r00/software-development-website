---
title: "A Shotwell 33 a fotókezelő első stabil GTK4-es kiadása"
description: "Az átállás 14 évvel azután jött, hogy a 0.12.0-s verzió GTK3-ra váltott."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, nyílt forráskód, alkalmazások]
date: 2026-09-13 23:45
---

Megjelent a Shotwell 33, a GNOME fotókezelőjének első stabil, GTK4-re épülő változata. A portolással a Shotwell a GNOME eszközkészletének aktuális verziójára került, bár az alkalmazás szinte ugyanúgy néz ki, mint eddig. Az OMG! Ubuntu 2026. szeptember 13-án számolt be a kiadásról.

## Régóta várt átállás

A GTK4-es portolás munkálatai 2025-ben kezdődtek. Ez a Shotwell első nagy eszközkészlet-váltása 2012 óta, amikor a 0.12.0-s verzió GTK3-ra állt át. A GTK3 még működik, de az új GNOME funkciók és sok mai könyvtár a GTK4-et célozza, így a lemaradás idővel nehezíti a karbantartást.

Külsőre a Shotwell 33 lényegében ugyanolyan, mint a 32-es verzió. Ez szándékos ellentéte a gThumbnak, egy másik linuxos fotóprogramnak, amelynek idei GTK4-es és libadwaitás portja teljesen új programnak tűnt. A Shotwellnél a GTK4-re váltás alapozás, és az OMG! Ubuntu szerint egy későbbi kiadásban teljesebb libadwaitás áttervezés is jöhet.

## Egyéb változások

A portoláson kívül a 33-as verzió javítja a nyomtatást, memóriaszivárgásokat foltoz, és régi kódot távolít el. Több hibát is kijavítottak, köztük az eszköztár furcsaságait, a párbeszédablakok térközhibáit és az arcfelismerés problémáit. A teljes lista a [GNOME GitLab kiadási oldalán](https://gitlab.gnome.org/GNOME/shotwell/-/releases/33.0) olvasható.

## Az Ubuntu alapértelmezett fotóprogramja

A Shotwell a 10.10-es verzió óta az Ubuntu alapértelmezett fotókezelője és -szerkesztője a normál és a bővített telepítésekben, a minimális telepítésben viszont nincs benne. Mivel a kiadás az Ubuntu 26.10 fejlesztési ciklusának késői szakaszában érkezett, egyelőre nem világos, hogy a 26.10 októberi megjelenéséig bekerül-e a 33-as verzió.

## Hogyan szerezhető be

Aki már most szeretné az új verziót, figyelje a [Flathub](https://flathub.org/en-GB/apps/org.gnome.Shotwell) és a Snap Store oldalát, ahol a frissítés hamarosan megjelenhet. A disztribúciók a szokásos tárolóikon keresztül adják ki.

## Miért fontos

Sok alapvető linuxos alkalmazás még most is a GTK3-ról GTK4-re váltás közepén tart. Minden portolás csökkenti a régi eszközkészlet-verziók számát, amelyeket a disztribúcióknak fenn kell tartaniuk, és lehetővé teszi az újabb funkciók, például a jobb méretezés és megjelenítés használatát. A Shotwell felhasználói számára az eredmény egyelőre szinte láthatatlan, ami azt jelzi, hogy az átállás simán ment.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/shotwell-gtk4-port-released), 2026. szeptember 13.
