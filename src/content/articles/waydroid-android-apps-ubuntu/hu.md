---
title: "Apt-tal telepíthető a Waydroid az Ubuntu 26.10-től"
description: "Egyetlen csomag kell ahhoz, hogy Android-alkalmazások fussanak Ubuntun. A Waydroid ablakos módban is működik."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, alkalmazások]
date: 2026-11-13 00:45
---

Sokkal egyszerűbb lett Android-alkalmazásokat futtatni Ubuntun: a teljes Android-rendszert konténerben futtató Waydroid bekerült az Ubuntu hivatalos tárolójába, és egyetlen paranccsal telepíthető. Joey Sneddon 2026. november 12-én tesztelte az OMG! Ubuntun.

## Mi a Waydroid

A Waydroid nyílt forrású projekt, amely LineageOS-alapú Androidot futtat konténerben, nem teljes virtuális gépben. Az Android-alkalmazások a normál linuxos programok mellett futnak, és közvetlenül használhatják a gép hardverét, ezért gyorsabbak, mint egy emulátorban. Eddig Ubuntura csak külső tároló hozzáadásával lehetett telepíteni. A Waydroid 2026 folyamán bekerült a Debianba, onnan pedig az Ubuntuba.

## Telepítés

Ubuntu 26.10-en és újabbakon, a fejlesztés alatt álló 27.04-et is beleértve, a `sudo apt install waydroid` parancs az 1.63-as verziót telepíti. Az alkalmazásrácsból indítva az első indításkor egy varázsló kérdezi meg, melyik Android-képet használja. A Google Playhez a Google-alkalmazásokat tartalmazó képet kell választani, és be kell jelentkezni Google-fiókkal. A Waydroid dokumentációja leírja a Play Protect regisztráció plusz lépését. Alkalmazások APK-fájlként ADB-n keresztül vagy alternatív áruházból, például F-Droidból is telepíthetők. A kép nagyjából 1,1 GB, néhány játékkal együtt kb. 4 GB a teljes helyfoglalás.

A kijelzőméretezés és a többablakos mód parancssorból, a `waydroid prop set` paranccsal módosítható, és a Waydroid-munkamenet újraindítása után lép életbe.

## Mi működik és mi nem

A Waydroid csak Wayland-munkamenetben működik. A GPU-gyorsítás Intel és AMD grafikán azonnal működik, az NVIDIA-felhasználóknak szoftveres megjelenítésre kell váltaniuk. A Ryzen 5 2500U-s laptopon végzett tesztben a játékok jól futottak hanggal, bár egy autóversenyes játékban néha képszakadás és kihagyott képkockák voltak. A vágólap mindkét irányban működik, az Android-értesítések megjelennek a GNOME-ban.

Vannak hiányosságok. A tesztben egy Bluetooth-os játékvezérlő nem jutott át az Androidhoz, az érintésre tervezett alkalmazások pedig egérrel nehézkesek. Egy alkalmazás bezárása nem állítja le a Waydroidot, ezért a memória felszabadításához kézzel kell leállítani az ikonjáról.

## Miért fontos

Egyes szolgáltatások csak mobilalkalmazásként léteznek. Ha az Android-alkalmazások egy egyszerű telepítéssel elérhetők, a linuxos asztali felhasználóknak eggyel kevesebb okuk van a telefonhoz vagy más operációs rendszerhez nyúlni.

Erről írt még a [Waydroid](https://waydro.id/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/android-apps-on-ubuntu-waydroid), 2026. november 12.
