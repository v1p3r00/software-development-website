---
title: "A Showtime válthatja a Totemet az Ubuntu 26.04-ben"
description: "Egy csomagjavítás elhárította az akadályt a GNOME-lejátszó előtt."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók, GNOME]
date: 2026-02-26 01:45
---

A GNOME új videólejátszója, a Showtime jó úton halad afelé, hogy az Ubuntu 26.04 LTS-ben leváltsa a régóta szolgáló Totemet alapértelmezett videóalkalmazásként. Az OMG! Ubuntu 2026. február 25-én számolt be arról, hogy egy csomagmódosítás elhárította a fő akadályt, amely miatt a Showtime eddig hiányzott a kiadás napi buildjeiből. Az Ubuntu 26.04 2026. április 23-án jelenik meg.

## Miért hiányzott

Az Ubuntu asztali csapata 2025 novemberében jelentette be, hogy a Showtime váltja a Totemet, a Resources pedig a GNOME Rendszerfigyelőt. A Resources már egy ideje rajta van a telepítőképen, a Showtime viszont még hiányzott a napi buildek és pillanatképek bővített alkalmazásválasztékából.

Az ok egy függőség volt. A Showtime a gstreamer1.0-plugins-bad csomagtól függött, amely szabadalmi szempontból esetleg aggályos kódot is tartalmazó multimédiás bővítmények gyűjteménye. Egy új csomagfeltöltés a resolute archívumba a függőséget a gstreamer1.0-plugins-extra csomagra cserélte. A változásnapló szerint a csomag mostantól a gstreamer1.0-plugins-extra csomagtól függ a gstreamer1.0-plugins-bad helyett. Az OMG! Ubuntu szerint így az esetleg aggályos csomagok kimaradnak a kötelező függőségek közül, amelyek egyébként megakadályoznák, hogy a Showtime bekerüljön az ISO-ba.

## Hátralévő lépések

Még két lépés van hátra. Egy main inclusion request (MIR) révén a Showtime-nak be kell kerülnie az Ubuntu hivatalosan támogatott main tárolójába, és frissíteni kell a seedet, vagyis az ISO-ra kerülő csomagok listáját, hogy a Totem kikerüljön, a Showtime pedig bekerüljön.

## Mit tud a Showtime

Az UbuntuHandbook szerint a Showtime a GNOME 49 óta a GNOME alap videólejátszója, és már alapértelmezett a Fedora 43-ban, a Debian Forkyban és a GNOME-ot módosítás nélkül használó Arch Linuxban. Lejátszás közben a vezérlői elhalványulnak, hogy semmi ne zavarja a nézést. Kezeli a hangerőt és a lejátszási sebességet, el tudja forgatni a videót, képernyőképet készít, és több hang- és feliratsávot is támogat. Az OMG! Ubuntu szilárd utódnak nevezte az elöregedett Totem helyére.

## Mit jelent a felhasználóknak

Az Ubuntu 25.10 vagy a 26.04 fejlesztői kiadás felhasználói már most telepíthetik a Showtime-ot a sudo apt install showtime paranccsal. Régebbi kiadásokon a Flathubról szerezhető be. A Totem elérhető marad a resolute tárolókban, és nem törlik azokról az Ubuntu 24.04 rendszerekről, amelyeket 26.04-re frissítenek, így aki ragaszkodik hozzá, tovább használhatja.

A csere folytatja az Ubuntu új alapalkalmazásainak sorát a Ptyxis terminál, a Papers dokumentummegjelenítő és a Loupe képnézegető után.
Erről írt még: [UbuntuHandbook](https://ubuntuhandbook.org/index.php/2025/11/ubuntu-26-04-showtime-resources/)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/showtime-video-player-ubuntu-2604-coming-soon), 2026. február 26.
