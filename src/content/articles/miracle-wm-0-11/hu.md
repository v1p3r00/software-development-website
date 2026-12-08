---
title: "Áttekintő módot kapott a Miracle-wm 0.11"
description: "A műveletgomb egyszeri lenyomása ablakválasztót, a dupla munkaterület-választót nyit."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, asztali környezet]
date: 2026-09-17 19:15
---

Elérte a 0.11-es verziót a miracle-wm, a Canonical Mir könyvtárára épülő csempéző ablakkezelő Waylandhez. A legfontosabb újdonság a GNOME Shell ihlette áttekintő mód, amelyben kicsinyített nézetből lehet ablakot és munkaterületet választani. Az OMG! Ubuntu 2026. szeptember 17-én írt a kiadásról.

## Mi a miracle-wm

A miracle-wm csempéző ablakkezelő, vagyis az ablakokat automatikusan egymás mellé rendezi, nem engedi, hogy átfedjék egymást. A Canonical Wayland-kompozitorokhoz készült Mir könyvtárára épül, és a Canonicalnál dolgozó Matthew Kosarek fejleszti. A projekt saját magát könnyen átalakíthatónak és látványosnak írja le, és az ismertebb csempéző kompozitorokkal, például a Hyprlanddel és a Sway-jel versenyez.

## Áttekintő mód

A 0.11-es verzióban a beállított műveletbillentyű egyszeri lenyomása ablakválasztót nyit, a dupla lenyomás pedig munkaterület-választót. Az áttekintőben billentyűparancsokkal, egérgörgővel vagy kattintással lehet mozogni. A munkaterület-kártyák mögötti háttérszín mostantól egyéni GL törlőszínnel állítható be. Kosarek a YouTube-csatornáján egy videóban mutatta be az új funkciókat.

## Egyéb változások

Az új `GET_KEYBINDS` IPC parancs kilistázza az összes aktív billentyűkiosztást, ebből gyorsbillentyű-puska készíthető. Mostantól támogatott az ablakok sürgősségi jelzése, így az állapotsorok, például a Waybar, kiemelhetik a más munkaterületen lévő, figyelmet kérő ablakot. Az áprilisi kiadásban megjelent bővítmények mostantól IPC eseményeket küldhetnek és IPC parancsokat kezelhetnek.

A Miren keresztül további Wayland protokollok támogatása érkezett, köztük az ext_image_copy_capture_manager_v1, az ext_foreign_toplevel_list_v1 és az ext_data_control_manager_v1. A képmásolási protokollnak köszönhetően a képernyőmegosztó eszközök, például az xdg-desktop-portal-wlr, külön beállítás nélkül működnek.

## Hogyan próbálható ki

Ubuntun a miracle-wm snap csomagként telepíthető: `sudo snap install miracle-wm --classic`. A kiadások a [GitHubon](https://github.com/miracle-wm-org/miracle-wm/releases/tag/v0.11.0) is elérhetők, és van PPA is Ubuntu 26.04 LTS-hez, bár az gyakran le van maradva. Telepítés után a bejelentkező képernyő fogaskerék menüjében választható a miracle-wm munkamenet.

Ez ablakkezelő, nem teljes asztali környezet. A sáv, az indító és a többi eszköz elindításához konfigurációs fájl kell. Ha bejelentkezés után semmi nem jelenik meg, a Super+Shift+E kijelentkeztet.

## Miért fontos

A Waylandes csempéző ablakkezelők többsége a wlroots könyvtárra épül. A miracle-wm megmutatja, hogy a Mir is lehet modern kompozitor alapja, és a Mir új protokolltámogatása a többi rá épülő projektnek is hasznos.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/miracle-wm-0-11-released), 2026. szeptember 17.
