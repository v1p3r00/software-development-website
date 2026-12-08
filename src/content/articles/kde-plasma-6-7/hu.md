---
title: "Monitoronként külön virtuális asztalokat hoz a KDE Plasma 6.7"
description: "A kiadás visszahozza a klasszikus Oxygen témát is, Eric Laffoon emlékének ajánlva."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, asztali környezet, nyílt forráskód]
date: 2026-06-16 16:45
---

A KDE 2026. június 16-án kiadta a Plasma 6.7-et, amely végre teljesíti az asztali környezet egyik legrégebbi kérését: minden monitor saját virtuális asztalt mutathat. Az OMG! Ubuntu beszámolója szerint a kiadás a klasszikus Oxygen témát is visszahozza, és Intel laptopokon csökkenti a kompozitor processzorhasználatát.

## Monitoronkénti virtuális asztalok

Eddig a virtuális asztalok váltása a Plasmában minden képernyőt egyszerre mozgatott. A 6.7-ben minden csatlakoztatott monitor önállóan válthat, így az egyik képernyőn maradhat egy referenciadokumentum, míg a másikon váltogatjuk a munkaterületeket. Az OMG! Ubuntu a KDE egyik legrégebben várt funkciókérésének nevezi. Az eredeti, 107302-es számú hibajegy még a KDE 3 korszakából való.

## Kisebb fogyasztás Intelen

A KWin mostantól alapértelmezetten bekapcsolja a hardveres overlay síkokat az i915 és Xe drivert használó integrált Intel GPU-kon. A teljes képernyős közvetlen kiküldést csak akkor használja, ha az energiát takarít meg. Nagy felbontású kijelzőkön, processzorral renderelt alkalmazásoknál a kompozitor processzorhasználata akár 70 százalékkal csökken, ami a laptopok üzemidejének is jót tesz.

## Visszatér az Oxygen

Visszatért a KDE 4 korszakának Oxygen témája, a Plasma 6-hoz igazítva, az Air, a KDE 4 Air és a Horos háttérképekkel együtt. A globális témák most világos, sötét és alkonyati változatban érhetők el.

A Plasma 6.7 tartalmazza a Union első nyilvános kiadását is. Ez egy témázási réteg, amely egységesíteni akarja a Plasma, a QtQuick és a QtWidgets alkalmazások megjelenését. Egyelőre csak a QtQuicket fedi le, Breeze-szerűen néz ki, és alapértelmezetten ki van kapcsolva.

## Egyéb változások

- Mikrofonteszt gomb a tálca hangvezérlőiben, érzékenységállítással és rövid felvétellel
- A háttérben futó Flatpak alkalmazások megjelennek a tálcán
- Az ICC színprofilok és a HDR most együtt működnek, AMD laptopokon pedig korlátozható a vörös eltolódás alacsony fényerőnél
- Az értesítések a legközelebbi képernyőszélről csúsznak be
- Világos és sötét mód kapcsoló a Fényerő és szín kisalkalmazásban
- Gépelés közbeni fájlkeresés az asztalon
- A „Hide from Screencast” mostantól a képernyőképekről is elrejti az ablakokat
- Az Áttekintő nézetben görgővel, érintőpaddal vagy Page Up és Page Down gombbal is lehet asztalt váltani
- A Discover újratervezett alkalmazáskártyákat, jobban látható Telepítés gombot és csomagtípus szerint csoportosított Telepítve oldalt kapott

## Ajánlás és elérhetőség

A kiadást Eric Laffoon emlékének ajánlották, aki régóta támogatta a KDE-t, és 2026 májusában hunyt el. A KDE neon és a folyamatos kiadású disztribúciók, például az Arch Linux a következő napokban kaphatják meg a Plasma 6.7-et. A Kubuntu 26.04 LTS felhasználói a következő hetekben a Kubuntu Backports PPA-ban kereshetik. A [teljes változásnapló](https://kde.org/announcements/changelogs/plasma/6/6.6.5-6.7.0/) a KDE oldalán olvasható.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/kde-plasma-6-7-released), 2026. június 16.
