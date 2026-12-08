---
title: "Megjelent a GNOME 50, alapból bekapcsolt VRR-rel és tört skálázással"
description: "Bővebb szülői felügyeletet és GPU-gyorsított távoli asztalt is hoz."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, GNOME]
date: 2026-03-18 18:45
---

Megjelent a „Tokyo" kódnevű GNOME 50. Az OMG! Ubuntu 2026. március 18-án számolt be a kiadásról. Az új verzió alapból bekapcsolja a változó képfrissítést és a tört skálázást, bővíti a szülői felügyeletet, és GPU-gyorsítású távoli asztali munkameneteket hoz. Ez az első GNOME-kiadás X11-munkamenet nélkül.

## A GNOME Asia nyomán

A kódnév Tokióból származik, amely a GNOME Asia Summit 2025 helyszíne volt. A GNOME minden nagy kiadását egy közösségi esemény helyszínéről nevezi el.

## Csak Wayland

A GNOME 50 teljesen eltávolítja az X11-munkamenetet. Már akkor sem lehet X.org alatt bejelentkezni a GNOME-ba, ha valaki kézzel telepíti. Az X11-re írt alkalmazások a mellékelt XWaylanden keresztül továbbra is futnak. Az X11-munkamenet már a GNOME 49-ben alapból ki volt kapcsolva, így ez a kiadás egy hosszú átállást zár le.

## Kijelző és távoli asztal

Alapból be van kapcsolva a változó képfrissítés, amely a kijelző frissítési frekvenciáját a játékok és videók képkockasebességéhez igazítja. Ugyanígy a tört skálázás is, amellyel nagy felbontású kijelzőkön például 125 vagy 150 százalékos méret is választható, nem csak egész lépések. A távoli asztal mostantól támogatja a GPU-gyorsítású munkameneteket, ami gördülékenyebbé teheti a távoli munkát.

## Szülői felügyelet és akadálymentesség

A szülői felügyelet napi képernyőidő-korlátot és lefekvési időbeosztást kap, amely adott időpontban zárolja a munkamenetet. Az akadálymentességnél egy új Csökkentett mozgás beállítás visszafogja az animációkat, az Orca képernyőolvasót pedig átdolgozták.

## Alkalmazások

- a Dokumentummegjelenítő, új nevén Papers, tollas és szabad szöveges jegyzetelési eszközöket kap
- a Fájlok, a korábban Nautilus néven ismert fájlkezelő, gyorsabban készít bélyegképeket
- a Naptár mutatja az események résztvevőit
- a felső sávban megjelenik az energiaprofil jelzője

A GNOME 50 a GTK 4.22-vel érkezik.

## Hol jelenik meg

A GNOME 50 az áprilisban érkező Ubuntu 26.04 LTS asztala, így sok Ubuntu-felhasználó évekig ezt fogja használni. Az akkor béta állapotú Fedora 44 is a GNOME 50-et használja. A folyamatosan frissülő disztribúciók, például az Arch Linux, már most csomagolhatják.

## Miért fontos

Az X11 elhagyása a kiadás legjelentősebb változása. A legtöbb felhasználó nem fogja észrevenni, mert a Wayland régóta az alapértelmezés, az XWayland pedig működőképesen tartja a régi alkalmazásokat. Akik csak X11 alatt működő eszközökre támaszkodnak, például egyes képernyőmegosztó vagy automatizáló programokra, frissítés előtt ellenőrizzék ezeket, főleg ha egy hosszú távú támogatású kiadásra, például az Ubuntu 26.04-re váltanak.
Erről írt még: [GNOME kiadási jegyzetek](https://release.gnome.org/50/)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/gnome-50-released), 2026. március 18.
