---
title: "Elkészült az Ubuntu asztali ikonos bővítményének GTK4-es átirata"
description: "A DING 51.0.0 korai GNOME 51-támogatást is hoz."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, asztali környezet]
date: 2026-07-20 01:15
---

A Desktop Icons NG (DING), az a GNOME Shell bővítmény, amellyel az Ubuntu ikonokat jelenít meg az asztalon, átkerült GTK4-re. Az OMG! Ubuntu 2026. július 19-én arról írt, hogy az átírás a 2026 júliusában kiadott DING 51.0.0-s verziójában jelent meg, a GNOME 51 korai támogatásával együtt. A júniusi kiadások már javítottak memóriaszivárgásokat és több használhatósági gondot.

## Miért fontos a DING az Ubuntunak

Maga a GNOME évekkel ezelőtt eltávolította az asztali ikonokat, mondván, hogy az asztal maradjon tiszta. Az Ubuntu meg akarta tartani őket, ezért a DING-et alapértelmezett bővítményként szállítja. Sok Ubuntu-felhasználónak az asztalon lévő fájlok és mappák a mindennapi használat részei. A GTK3-ról GTK4-re váltással a bővítmény lépést tart a GNOME többi részével, amelynek alkalmazásai évek óta GTK4-et használnak.

## Mi változott

- A jobb gombos menü „buborék” formát kapott, az aktív asztali elrendezést pedig választógombok jelzik.
- Áttervezték azt az ablakot, amely akkor jelenik meg, ha az asztalon gépelve keresünk egy fájlt.
- A „Megnyitás ezzel” ablakból eltűnt az „Új alkalmazások keresése” gomb. Ubuntun ez a GNOME Szoftvert nyitotta meg, amely alapból nincs telepítve.
- A vágólap ellenőrzése most a háttérben fut, így a jobb gombos menü azonnal megjelenik, a Beillesztés pedig az ellenőrzés végeztével válik elérhetővé. Ehhez James Railton is hozzájárult.
- Az azonos típusú fájlokat csoportosító kötegek billentyűzettel is nyithatók és zárhatók.
- Javult az archívumok kibontása az asztalon a file-roller alkalmazás nélkül. A .zst kiterjesztést most kettős kiterjesztés részeként ismeri fel, így a .tar.zst fájlok gond nélkül kibonthatók.

## Memóriajavítások

Egyes felhasználóknak a memóriaszivárgások javítása lehet a legfontosabb változás. Kevés memóriájú gépeken néhányan kikapcsolták a DING-et, hogy memóriát spóroljanak. Az OMG! Ubuntu szerint erre talán már nem lesz szükség, bár a szerző hozzátette, hogy majd az idő eldönti. Méréseket nem közöltek.

## Mikor kapják meg a felhasználók

A GNOME 51 a 2026. október 15-re várt Ubuntu 26.10-ben érkezik. Az Ubuntu 26.04 LTS felhasználói nem kapják meg a GTK4-es változatot, mert a DING a gnome-shell-ubuntu-extensions csomagban érkezik, és az átírást nem portolják vissza. A legújabb verzió elérhető a GNOME Extensions oldalon, és forrásból is lefordítható, de a rendszerfrissítések felülírják a kézzel telepített változatot.

## Háttér

Az Ubuntu asztali csapata az elmúlt kiadásokban régóta fennálló hibákat takarított ki alapértelmezett bővítményeiből, köztük az Ubuntu Dockból és a csempézési segédből. A DING frissítése illik ebbe: kevés új funkció, de modern alap és kevesebb erőforrásgond.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-desktop-icons-extension-gtk4-port), 2026. július 20.
