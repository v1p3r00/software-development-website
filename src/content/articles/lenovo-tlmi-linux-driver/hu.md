---
title: "Linux-drivert készít a Lenovo a 2027-es ThinkPadekhez"
description: "A nyílt forrású TLMI kerneldriver a fő ágba kerülne, és ThinkPad, ThinkStation és ThinkCentre gépeket fed le."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, kernel, hardver]
date: 2026-12-05 05:45
---

A Lenovo új Linux-kernelmeghajtón dolgozik TLMI néven, amellyel a 2027-től érkező üzleti gépein olvasni és módosítani lehet a BIOS-beállításokat. A javításokat Mark Pearson, a Lenovo mérnöke küldte el a Linux-kernel levelezőlistájára, a Phoronix szerzője, Michael Larabel 2026. december 4-én írt róluk.

## Új közös interfész

A Lenovo jelenlegi meghajtója erre a think-lmi. Ezzel a linuxos felhasználók egyes ThinkPadeken a sysfs-en keresztül állíthatják a firmware-beállításokat. A sysfs az a virtuális fájlrendszer, amelyen a kernel a hardverinformációkat és vezérlőket elérhetővé teszi. A think-lmi nem működik minden Lenovo termékcsaládon, mert a firmware és a mögötte álló WMI-interfészek modellenként eltérnek. A WMI, vagyis a Windows Management Instrumentation az a felület, amelyen a PC-gyártók a firmware funkcióit az operációs rendszer felé kínálják.

Az új meghajtó termékcsaládokon átívelő, közös megvalósítást céloz. Pearson szerint a sorozat egy új, közös Lenovo WMI-megvalósítás támogatását vezeti be. A 2027-től érkező ThinkPad, ThinkStation és ThinkCentre gépekre vonatkozik. Konkrét modelleket nem neveztek meg.

## Egyelőre ugyanazok a funkciók

A TLMI egyelőre ugyanazt tudja, mint a think-lmi: a BIOS-beállítások olvasását és módosítását, valamint az ezeket védő hitelesítési lehetőségek, például a BIOS-jelszavak kezelését. A két meghajtó egymás mellett futhat, és a Lenovo szerint az új gépek firmware-e eleinte mindkét felületet támogatja. Így a felhasználóknak és a disztribúcióknak van idejük átállni, funkciók elvesztése nélkül.

A rendszergazdáknak az ilyen meghajtó azért fontos, mert Linuxról szkriptelhetővé és kezelhetővé teszi a firmware-beállításokat, újraindítás és BIOS-menü vagy windowsos eszközök nélkül. Ez hasznos az üzleti laptopflottáknál és az adattudományi és mérnöki munkaállomásoknál, ahol gyakori a Linux.

## Felülvizsgálat és időzítés

A javítások az x86-os platformmeghajtók levelezőlistáján felülvizsgálat alatt állnak. A Phoronix nem közölt célzott kernelverziót, de egy ilyen korán beküldött meghajtónak bőven van ideje bekerülni a 2027-es hardver megjelenése előtt.

Ha a meghajtó még azelőtt bekerül, hogy a hardver a vásárlókhoz érne, a friss kernelt használó disztribúciók már az első naptól támogatják az új BIOS-felületet.

Forrás: [Phoronix](https://www.phoronix.com/news/Lenovo-TLMI-Linux-Driver), 2026. december 4.
