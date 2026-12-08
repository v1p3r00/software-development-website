---
title: "Újabb Wayland-javításokat hoz a GE-Proton 11-17"
description: "A közösségi Proton-változat a Windows-játékokat javítja Linuxon és SteamOS-en."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, játékok]
date: 2026-12-07 12:45
---

Megjelent a GE-Proton 11-17, a népszerű közösségi Proton-változat legújabb verziója, a Wayland megjelenítőrendszerhez kapcsolódó javítások hosszú listájával. A GE-Protont Thomas Crider, ismertebb nevén GloriousEggroll tartja karban. Lehetővé teszi, hogy windowsos játékok fussanak Linuxon és SteamOS-en, olyan javításokkal, amelyek még nem kerültek be a Valve hivatalos Protonjába. A GamingOnLinux december 7-én számolt be a kiadásról.

## Frissített összetevők

A kiadás a Valve legújabb fejlesztői Wine-ágára épül. Visszavon egy 11-15-ös változtatást, így a windowsos szolgáltatások ismét a felhasználó nevében, az 1-es munkamenetben futnak. Frissült a DirectX 9-11-et Vulkanra fordító DXVK, és a WebView2-alapú alkalmazások, például a Tauri-alapú játékindítók már nem jelennek meg feketén. A vkd3d-proton a 3.2-es verzióra lépett, a dxvk-nvapi és a vkd3d is frissült. A nagyon régi Direct3D-verziókat kezelő D7VK javításokat kapott a Direct3D 3, 5 és 6, valamint a megjelenítési módok terén.

## Wayland-javítások

A munka nagy része a Wine-Wayland meghajtóba ment. A fókusz elvesztésekor kis méretre váltó teljes képernyős játékok Alt+Tab után már nem veszítik el az ablakukat. Ez a 11-16-os verzióban megjelent hiba a Warhammer Survivorsnál jött elő KDE alatt. Ugyanez a játék visszaváltáskor már nem mutat fél másodpercig egy régi képkockát. A kis méretben induló programok most kapnak ablakot és tálcabejegyzést. A teljes képernyőből kilépve a KWin 5.27 helyesen méretezi az ablakokat. A billentyűk most windowsos nevükön jelennek meg, például „Ctrl” és „Page Up”, ami a Company of Heroes 3 gyorsbillentyű-feliratait javítja. A Warframe GNOME alatt már nem vált kis méretre minden visszaállításkor. Az Autodesk Fusion 3D-nézete ablakmozgatás vagy átméretezés után már nem lesz fekete.

## Játékjavítások

Több, videós gondokkal küzdő játék ismét működik. A Burnout Paradise Remastered a bevezető videók után már nem mutat fekete képet, a Max: The Curse of Brotherhood már nem omlik össze egy videó indításakor, a COTTON Reboot! pedig túljut a figyelmeztető képernyőn. Az Atomfall HDR-beállítása ismét bekapcsolható. Kijavították a World of Warcraft véletlenszerű összeomlását, amely szintén a 11-16-ban jelent meg. A The Medium javítása visszahozza a hangot a címképernyő után, ha a mentett profil másik gépről származik. A Ubisoft Connect most bezárul a játék kilépése után, ha a Lutrishoz hasonló módon indították.

Az AMD-felhasználóknál az FSR 4 a megfelelő beállításokkal már RDNA3-as kártyákon is használhatja az INT8 modellt. Az alacsonyabb felbontású, teljes képernyős FSR-felskálázás ismét képet ad.

A GE-Proton például a ProtonUp-Qt vagy a ProtonPlus eszközzel telepíthető, majd játékonként kiválasztható a Steam kompatibilitási beállításaiban. Sok javítása később a Valve Protonjába is bekerül, így gyakran tesztterepként szolgál.

Lásd a [GE-Proton 11-17 kiadási jegyzetét](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-17).

Forrás: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/ge-proton-11-17-brings-plenty-more-wayland-fixes/), 2026. december 7.
