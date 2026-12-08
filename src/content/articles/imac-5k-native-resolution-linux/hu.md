---
title: "Natív felbontást kapnak a 4K-s és 5K-s iMacek Linuxon"
description: "A javasolt kernelpatchek támogatják az iMacek csempézett kijelzőit."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, kernel, hardver]
date: 2026-11-27 07:15
---

Az Apple 4K-s és 5K-s iMacjeit Linuxszal használók hamarosan megkaphatják a kijelző teljes natív felbontását. Az AMDGPU kerneldriver új javításai támogatják az ezekben a gépekben lévő csempézett (tiled) kijelzőket. A munkáról Joey Sneddon írt az OMG! Ubuntun 2026. november 27-én.

## Miért csempézett a kijelző

A 2014 és 2019 között árult 27 hüvelykes 5K Retina iMacek és a 2017-es, 2019-es 21,5 hüvelykes 4K iMacek panelje két részre van osztva, mindegyiket külön DisplayPort-adatfolyam hajtja. Az Apple EFI firmware-e induláskor csak az egyik adatfolyamot indítja el, így a második csempe inaktív marad. A panel időzítővezérlője ekkor kisebb felbontáson hajtja az egész képernyőt. A macOS tudja, hogyan kapcsolja be a második adatfolyamot, a Linux nem.

Emiatt ezeken a Maceken az AMDGPU driver nem ismeri fel és nem állítja be a második csempét, a kijelzőbeállítások 3840 x 2160-nál megállnak. A második adatfolyam bekapcsolása a 4K-s modelleken a natív 4096 x 2304-et adja, és ugyanez a mechanizmus érvényes az 5K-s panelekre. Egy kernelparaméterrel ma is kikényszeríthető a nagyobb mód, de a cikk szerint a kép elmosódottabb, mint kisebb felbontáson, így ez nem valódi megoldás.

## A javítások

Richard Lane "Enable 2x1 tiled display support on Apple Retina iMacs" címmel küldött be javítássorozatot az AMDGPU driverhez. Alex Deucher, a driver karbantartója a három javításból kettőt átnézett, a harmadikkal kapcsolatban kérdései vannak. A munka még nincs beolvasztva, és a cikk nem írja, melyik kernelkiadásba kerülhet. Sneddon egy korábbi GitHubos változatot próbált lefordítani az Ubuntu mainline kerneleihez, sikertelenül.

## Több segítség csempézett kijelzőkhöz

A GNOME Mutter kompozitorához egy külön merge request a csempézett kijelzők képszakadását célozza. Ez más gyártók csempézett monitorainak is segítene. Az LG UltraFine 5K, amelyet szintén Macekkel használnak, maga kezeli a csempézést, így ott nincs ilyen gond.

## Miért fontos

Sok régebbi iMac már nem kap új macOS-t, és a Linux gyakori módja annak, hogy hasznosak maradjanak. Egy ilyen éles kijelzőt kisebb felbontáson használni a legfőbb erősségét veszi el, ezért ez a javítás érezhetően jobb linuxos asztali géppé tenné ezeket a Maceket.

Erről írt még a [javítás levelezőlistás szála](https://lore-kernel.gnuweeb.org/lkml/d34513d6-8f84-4456-9b69-67643f4eab85%40gmail.com/T/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/linux-imac-tiled-display-support-coming), 2026. november 27.
