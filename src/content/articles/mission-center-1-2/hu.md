---
title: "Akkumulátor- és partícióadatokat mutat a Mission Center 1.2"
description: "A rendszerfigyelő a CPU hőmérsékletét, fogyasztását vagy órajelét is grafikonon jeleníti meg."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, nyílt forráskód, alkalmazások]
date: 2026-07-28 01:15
---

A Mission Center, egy linuxos rendszerfigyelő, elérte az 1.2.0-s verziót, új akkumulátoroldallal, partíciónkénti lemezhasználattal és a processzor, valamint a videokártya fogyasztásának kijelzésével. Az OMG! Ubuntu 2026. július 27-én számolt be a kiadásról. Az alkalmazás ingyenes és nyílt forráskódú, Rustban készült GTK4-gyel és libadwaitával, elrendezését pedig a Windows Feladatkezelője ihlette.

## Új információk

- Akkumulátor: A Teljesítmény lap új Akkumulátor oldala mutatja a laptop akkumulátorának állapotát. Perifériákról, például vezeték nélküli egerekről vagy fejhallgatókról is jelenthet, ha a rendszer ki tudja olvasni az energiaadataikat.
- Lemezek: A Lemez oldal most partíciónként mutatja a foglaltságot, a szabad és a használt területtel.
- Processzor: Az alsó grafikon a hőmérsékletet, a fogyasztást vagy az órajelet mutathatja.
- Memória: Az alkalmazás a zRAM és a zswap tömörítési statisztikáit is mutatja, ez a két módja annak, ahogy a Linux tömöríti a memóriát.
- Videokártya: A középső grafikon a kártyától és a drivertől függően a videókódolás és -dekódolás terhelése, a fogyasztás, az órajelek vagy a hőmérséklet között váltható.

## A motorháztető alatt

A grafikonokat rajzoló motort átdolgozták a simább megjelenítésért. Lassabb gépeken induláskor rövid ideig szürke helyőrző „csillogás” jelenik meg, amíg a grafikonok betöltődnek.

Egyes funkciókhoz, például a processzor fogyasztásához, a folyamatonkénti hálózathasználathoz és a ventilátor-fordulatszámhoz, további rendszerjogosultság kell. A Mission Center ehhez telepítőszkriptet kínál, amelyet a felhasználó futtatás előtt elolvashat. Ha elutasítja, ezek a mérések egyszerűen üresek maradnak.

További változás a folyamatonkénti swaphasználat az Alkalmazások nézetben, a folyamatok memóriahasználatának pontosabb becslése, a pkexecen keresztül emelt jogú folyamatoknak küldhető jelzések, az eszközkategóriák és hálózattípusok elrejtésének lehetősége, a kapcsolat állapota a Hálózat oldalsávban, valamint egy részletesebb, másolható Rendszer névjegye ablak.

## Javítások és billentyűparancsok

A kiadás javítja a processzor hőmérsékletének kiolvasását a Steam Decken, a homályos ikonokat HiDPI kijelzőkön, a túl széles SMART lemezállapot-ablakot és a nem létező processzorterhelési csúcsokat. Új billentyűparancsok: a Ctrl nyomva tartása szünetelteti a frissítést, a bal és jobb nyíl összecsukja vagy kibontja a sorokat az Alkalmazásokban, az Alt+1, 2 és 3 oldalt vált, az F9 pedig az oldalsávot kapcsolja.

## Csomagok és telepítés

A Mission Center elérhető a Flathubon, a Snap Store-ban és AppImage formában a GitLabról. A Snap most a core24 futtatókörnyezetet használja. Az AppImage sokkal kisebb, quick-sharunnal készül, és már nem kell hozzá FUSE. Ubuntun a `sudo snap install mission-center` paranccsal telepíthető.

## Háttér

Az OMG! Ubuntu szerint a Mission Center az egyik legáttekinthetőbb és legelegánsabb linuxos rendszerfigyelő. Maga az Ubuntu a Resources alkalmazást adja alapértelmezett rendszerfigyelőként, ami kevésbé ösztönzi a felhasználókat, hogy alternatívát keressenek. Akik viszont egy ablakban szeretnének részletes adatokat látni a fogyasztásról, a hőmérsékletekről és a partíciók foglaltságáról, azoknak az 1.2-es verzió komoly frissítés.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/mission-center-battery-power-draw-reporting), 2026. július 27.
