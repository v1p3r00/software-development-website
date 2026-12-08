---
title: "Kikerül a Szoftverek és frissítések eszköz az Ubuntu 26.04-ből"
description: "A beállítások egy része máshová költözik."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-02-10 07:45
---

Az Ubuntu 26.04 LTS alapértelmezett asztali telepítéséből kikerül a Software & Updates (Szoftverek és frissítések) eszköz. Az OMG! Ubuntu 2026. február 10-én számolt be a változásról. A fejlesztők szerint az eszköz számos funkciója veszélyes vagy túl bonyolult az átlagos felhasználóknak.

## Miért távozik

A fő gond egy beállítás, amellyel egy kattintással kikapcsolható az Ubuntu fő szoftvertárolóinak elérése. Ha a felhasználó véletlenül átkapcsolja, a rendszer nem kap többé frissítéseket, és sokan nem tudnák, hogyan javítsák ki. Az eszköz eltávolítása azt is jelenti, hogy a Canonicalnak nem kell karbantartania ezt a GTK3-alapú programot a 26.04-es kiadás teljes élettartama alatt, amely fizetős támogatással akár 15 évig tart.

A változás a Software & Updates eszközt érinti, amely a tárolók, a meghajtók és a frissítési viselkedés beállítására szolgál, nem pedig a frissítéseket telepítő Software Updatert.

## Hová kerülnek a funkciói

Jean-Baptiste Lallement, a Canonical munkatársa szerint az Ubuntu Pro előfizetési beállításai a snapként terjesztett Security Center alkalmazásba kerültek. Akiknek PPA-kat kell hozzáadniuk, tárolókat kezelniük, letöltési tükörszervert választaniuk vagy a frissítések kezelését módosítaniuk, továbbra is megtehetik.

A software-properties-common parancssori csomag megmarad, így az add-apt-repository és más terminálos eszközök a korábbiak szerint működnek. A grafikus eszköz, a software-properties-gtk az Ubuntu fő tárolójában marad, és az apt install software-properties-gtk paranccsal telepíthető. A korábbi kiadásokról frissített rendszereken az eszköz megmarad, és az Ubuntu változatai továbbra is betehetik alapértelmezett telepítésükbe.

## Mit érdemes tudni

Az OMG! Ubuntu megjegyzi, hogy az Ubuntu 26.04 még fejlesztés alatt áll, és a 2026 áprilisi megjelenésig a tervek változhatnak. A legtöbb asztali felhasználó észre sem veszi a változást, mert a frissítések és az alkalmazástelepítés a Software Updateren és az App Centeren keresztül zajlik. A tapasztaltabb felhasználóknak, akik PPA-kra vagy külső tárolókra támaszkodnak, maguknak kell telepíteniük a régi eszközt, vagy a terminált kell használniuk.
Erről írt még: [Launchpad hibajegy 2140527](https://bugs.launchpad.net/ubuntu/+source/software-properties/+bug/2140527)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/ubuntu-26-04-drops-software-and-updates-gui), 2026. február 10.
