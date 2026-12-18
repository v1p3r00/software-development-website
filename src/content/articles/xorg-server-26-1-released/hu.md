---
title: "Megjelent az X.Org Server 26.1, öt év óta az első nagy kiadás, egy nappal az XWayland 26.1 után"
description: "Az új X szerver az Autotools helyett már csak Mesonnal fordul, megszűnt a fordított bájtsorrendű kliensek támogatása, az XWayland 26.1 pedig elhagyja az EGLStreamet."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, nyílt-forráskód, x11, wayland]
date: 2026-12-18 07:32
image: /articles/xorg-server-26-1-released/share-hu.jpg
---

December 16-án megjelent az X.Org Server 26.1, a klasszikus X11 megjelenítőszerver öt év óta első nagy kiadása, írja a Phoronix. A kiadást Alan Coopersmith, az Oracle munkatársa vezette, aki többek között a Solaris X11-es részéért felel. Ugyanazon a napon jelent meg az XWayland 26.1 is, az a kompatibilitási réteg, amely X11-es alkalmazásokat futtat Wayland asztalokon. Ez két év óta az első funkciós kiadása.

## Hosszú szünet

Az X szerver fejlesztése lelassult, ahogy a linuxos asztali környezetek a Wayland felé mozdulnak, és öt évig nem jelent meg új nagy verzió. A 26.1 kiadásjelöltjei augusztusban indultak, a végleges változat december közepén érkezett.

## Mi változik az X.Org Server 26.1-ben

A Phoronix szerint a fő változások:

- A fordítási rendszer teljesen Mesonra áll át, a régi Autoconf és Automake támogatás megszűnik.
- Kikerül néhány régi funkció, köztük a fordított bájtsorrendű kliensek támogatása. Ezek olyan kliensek, amelyek a szerverétől eltérő bájtsorrendű gépen futnak.
- További biztonsági megerősítések.
- Támogatás a DPMS 1.2 specifikáció DPMSInfoNotify eseményéhez, amely a kijelzők energiagazdálkodásához kell.
- DRM platform BSD rendszerekhez.
- A nem root felhasználók naplófájljai alapértelmezetten a $XDG_STATE_HOME/xorg mappába kerülnek.
- Az Xvfb, a fej nélküli teszteléshez használt virtuális framebuffer szerver, már több CRTC-t és legfeljebb 13 egérgombot kezel.
- Bővebb tesztlefedettség.

A kiadást az xorg-announce levelezőlistán jelentették be.

## XWayland 26.1

Az XWayland 26.1-et Olivier Fourdan jelentette be. Ez az első funkciós kiadás a két évvel ezelőtti XWayland 24.1 óta. A fő újdonságok:

- Vágólap- és elsődleges kijelölés-híd, így a másolás és beillesztés működik a rootful XWayland és a Wayland asztal többi része között.
- Módosul a RandR kezelése: a fizikai felbontásig a natív módokat részesíti előnyben, és figyelembe veszi az emulált módokat.
- Többüléses (multi-seat) támogatás XI2-n keresztül, amely a Wayland üléseket és eszközeiket leképezi az X Input 2 hierarchiájába.
- Támogatás a Wayland wl_fixes és xdg-system-bell protokolljaihoz.
- Az EGLStream támogatás megszűnik. A Phoronix megjegyzése szerint ennek az az oka, hogy az NVIDIA szerencsére már leszállt erről a vonatról.

Az XWayland a biztonsági szabályzatán is változtat. Az egyszerű szerverösszeomlásokat, a szolgáltatásmegtagadásos hibákat és a szabványt nem követő hardverrel kapcsolatos hibákat már nem kezeli biztonsági problémaként.

## Mit jelent ez neked

- A legtöbb asztali felhasználó a disztribúciója szokásos frissítéseivel kapja meg az új kiadásokat.
- Az EGLStream eltávolítása a mai NVIDIA-rendszereknek nem árthat, mert a Phoronix szerint az NVIDIA már nem erre épít.
- Az Xvfb-re támaszkodó fejlesztők és CI-rendszerek több CRTC támogatást kapnak, ami segít a több monitort érintő teszteknél.
- Azoknak a csomagkészítőknek, akik még Autotoolsszal fordították az xorg-servert, át kell állniuk Mesonra.
- Aki fordított bájtsorrendű X kliensekre támaszkodott, például vegyes architektúrájú környezetben, frissítés előtt teszteljen.

## Mi várható

A disztribúciók a következő frissítési ciklusaikban veszik át mindkét kiadást. Az X11 szerver fejlesztése továbbra is főleg a karbantartásra összpontosít, az asztali újdonságok nagy része a Wayland oldalán készül.

Forrás: [Phoronix: X.Org Server 26.1](https://www.phoronix.com/news/X.Org-Server-26.1), [Phoronix: XWayland 26.1](https://www.phoronix.com/news/XWayland-26.1-Released), [xorg-announce](https://lists.x.org/archives/xorg-announce/2026-December/003775.html)
