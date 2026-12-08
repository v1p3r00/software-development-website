---
title: "Wayfire-en és libadwaitán építették újra az Ubuntu régi Unity asztalát"
description: "Muqtxdir közösségi tag videón mutatta be a kísérletet."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, asztali környezet, nyílt forráskód]
date: 2026-05-07 01:45
---

Az Ubuntu közösség egyik tagja a Wayfire Wayland-kompozitorra építve újraalkotja a Unity, az Ubuntu korábbi asztali környezetének kinézetét. Az OMG! Ubuntu 2026. május 6-án számolt be a projektről. Egy bemutatóvideón működő indítósáv, dokk és felső panel látható, amelyek egyértelműen a Unityt idézik, és modern GTK4-es eszközökkel készültek.

## Ki áll mögötte

A munka Muqtxdir nevéhez fűződik, aki az Ubuntu Yaru témájának karbantartásában segít, és a Vanilla OS-hez is hozzájárul. A fejlesztő úgy írja le a projektet, hogy az Ubuntu Unity felületét építi újra egy Wayfire-munkamenetben, gtk4-layer-shell és libadwaita elemek segítségével. A gyakorlatban ez azt jelenti, hogy a panelek és az indítósáv külön GTK4-es programok, amelyek a gtk4-layer-shell-lel helyezkednek el a képernyőn egy Wayland-munkamenetben, a vezérlőelemeikhez pedig a libadwaitát használják.

## Hogyan néz ki

A bemutatóban az indítósáv, a dokk és a panel láthatóan a Unityből merít. Az OMG! Ubuntu szerint az eredmény szellemében Unity, még ha a részletekben nem is azonos vele, laposabb megjelenéssel és bőséges háttérelmosással. A videó néhány akadozása a beszámoló szerint a felvétel feldolgozásából ered.

## Nem hivatalos újraélesztés

Az OMG! Ubuntu hangsúlyozza, hogy ez nem tűnik a Unity visszahozására irányuló hivatalos próbálkozásnak. Nincs Discord-szerver, nyilvános Git-tároló és ütemterv, és kipróbálási útmutató sincs. Egyelőre annak bemutatása, mi lehetséges a mai eszközökkel.

## Háttér

A Unity 2011-től volt az Ubuntu alapértelmezett asztali környezete, egészen addig, amíg a Canonical az Ubuntu 17.10-zel át nem állt a GNOME-ra. X11-en és a Compiz ablakkezelőn futott, Waylandre sosem portolták. Egy közösségi kiadás, az Ubuntu Unity, hivatalos Ubuntu-változatként életben tartja a klasszikus asztalt.

A Wayfire Compiz-szerű effektjeiről ismert Wayland-kompozitor, így kézenfekvő alap egy Compizon felnőtt asztal újraalkotásához. A layer shell alapú panelek a legtöbb újabb waylandes asztal és felület építőkövei. Ha a projekt tovább nő, a Unity rajongói egy waylandes változatot kaphatnak a megszokott elrendezésből, márpedig a legtöbb nagy disztribúció ma már alapból Waylandet használ.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/ubuntu-unity-desktop-wayfire-recreation), 2026. május 7.
