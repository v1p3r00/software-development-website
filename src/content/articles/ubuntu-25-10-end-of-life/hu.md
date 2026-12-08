---
title: "Július 9-én megszűnnek az Ubuntu 25.10 biztonsági frissítései"
description: "A felhasználók közvetlenül frissíthetnek az Ubuntu 26.04 LTS-re."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-07-05 21:15
---

Az Ubuntu 25.10 „Questing Quokka” támogatása 2026. július 9-én megszűnik. Ezt követően a Canonical nem ad ki hozzá biztonsági és hibajavító frissítéseket, emlékeztetett az OMG! Ubuntu július 5-én. Aki még ezt használja, frissítsen az Ubuntu 26.04 LTS „Resolute Raccoon” kiadásra.

## Miért ilyen rövid a támogatás

Az Ubuntunak kétféle kiadása van. A hosszú távú támogatású (LTS) verziók kétévente, áprilisban jelennek meg, és asztali gépen öt év normál frissítést kapnak, az Ubuntu Pro előfizetéssel további ötöt. A köztes kiadások, mint a 25.10, a kettő között, áprilisban és októberben érkeznek, és csak körülbelül kilenc hónapig támogatottak. Ezek a következő LTS-be kerülő új funkciók tesztterepei.

Az Ubuntu 25.10 2025 októberében jelent meg. A köztes kiadások sorában az utódja, az Ubuntu 26.10, 2026 októberében várható.

## Mit jelent a gyakorlatban a támogatás vége

Az OMG! Ubuntu szerint semmi drámai nem történik, amikor egy kiadás támogatása lejár, a telepített rendszer tovább működik. Ami leáll, az az apt-on keresztül érkező frissítések áramlása. Ennek több következménye van:

- Nincs több biztonsági javítás a kernelhez, a rendszerkönyvtárakhoz és az Ubuntu tárolóiból származó alkalmazásokhoz. Az új sebezhetőségek nyitva maradnak.
- A külső szállítók, a PPA-k és a külső APT-tárolók gyakran megszüntetik a lejárt kiadások támogatását.
- A Canonical idővel áthelyezi a kiadás csomagtárolóját az archív szerverre, ami a források módosításáig elrontja a szokásos apt-parancsokat.
- A snap alkalmazások, például a Firefox, egy ideig tovább frissülnek, de a futtatásukat végző snapd maga is apt-on keresztül frissül. Az újabb snap-verziók idővel nem működhetnek a régi alapon.

## Hogyan lehet frissíteni

Az OMG! Ubuntu szerint a 25.10 felhasználói közvetlenül az Ubuntu 26.04 LTS-re frissíthetnek. A frissítést 2026 májusa óta kínálják. Asztali gépen általában a Szoftverfrissítőből indul, amely értesítést mutat, ha új kiadás érhető el. Szerveren vagy terminálból a szokásos eszköz a do-release-upgrade.

A frissítés előtt érdemes biztonsági mentést készíteni a személyes fájlokról, telepíteni a 25.10 összes függő frissítését, és kikapcsolni a külső tárolókat, amit a frissítőeszköz általában automatikusan megtesz.

## Miért fontos

Biztonsági frissítések nélkül futtatni egy operációs rendszert valós kockázat minden internetre kapcsolt gépen. A köztes kiadásról LTS-re váltásnak gyakorlati előnye is van: a 26.04 2031-ig kap frissítéseket, így akik a stabilitást a legújabb funkciók elé helyezik, évekig nem kell újra frissíteniük.

Erről írt még az [OMG! Ubuntu: elérhető az Ubuntu 26.04 LTS frissítés](https://www.omgubuntu.co.uk/2026/05/ubuntu-2604-lts-upgrade-now-available).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-2510-eol-july-9-2026), 2026. július 5.
