---
title: "Nem hivatalos PC-s port: a SNES-es Doom már 60 fps fölött, egérrel és billentyűzettel is fut"
description: "A DoomSNESRecomp natív PC-s játékká alakítja a Doom Super Nintendós változatát szélesvásznú móddal, képkocka-interpolációval és nagyobb 3D-felbontással."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Klasszikus 16 bites játékkonzol vezérlővel"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-hírek, modding, retró játékok, doom]
date: 2026-12-13 07:05
image: /articles/doom-snes-pc-port/share-hu.jpg
---

Nem hivatalos, natív PC-s portot kapott a Doom Super Nintendós változata. A DoomSNESRecomp nevű projekt túllép a konzolos kiadás alacsony képfrissítésén, szélesvásznú módot és nagyobb 3D-felbontást hoz, és támogatja az egeret és a billentyűzetet. A DSOGaming szombaton hívta fel rá a figyelmet, a kód a GitHubon érhető el.

A SNES-en a Doomot nagyon alacsony képfrissítés fogta vissza. Az új port legalábbis vizuálisan 15 fps fölötti képfrissítést és élesebb grafikát kínál. John Papadopoulos, a DSOGaming szerzője szerint a PC-s változat kétségkívül jobb a SNES-esnél. A cikk szerint jobban is fut, mint a Super FX 3 chipet használó, frissített SNES-es verzió.

## Hogyan működik a port

A DoomSNESRecompot Cacodemontube fejleszti a SNESrecomp keretrendszerre építve. A GitHub-oldal a projektet a Doom SNES-es változatának PC-s újrafordításaként írja le. A tárhely nem tartalmaz játékkódot vagy grafikát: a játékosnak saját „Doom (USA).sfc” ROM-fájlra van szüksége, amelyet az indítóprogramban kell kiválasztani.

Windowsra (x64 és x86), 64 bites Linuxra, valamint Intel- és Apple Silicon-alapú macOS-re is készül változat. A projekt még fejlesztés alatt áll, a cikk írásakor a legfrissebb kiadás a v0.04 volt. Az oldal egy ismert hibát is említ: az első pálya, az E1M1 zenéjében recsegés hallható.

## Új megjelenítési lehetőségek

Minden képi fejlesztés alapból ki van kapcsolva. A játékos bekapcsolhatja:

- **az alkalmazkodó szélesvásznú módot** 4:3, 16:9, 21:9 vagy 32:9 arányban, illetve ablakhoz igazítva,
- **a képkocka-interpolációt** Auto, 60, 90, 120, 144, 165, 240 vagy 360 fps beállítással, amely a játék saját frissítései közé illeszt képkockákat, így simább lesz a kamera forgatása, a fegyver mozgása és a térkép. A DSOGaming kiemeli, hogy maga a játék nem fut gyorsabban, az időzítés és a sebesség változatlan,
- **a nagyobb 3D-felbontást** 2x, 3x vagy 4x szorzóval, ami 4:3 arányban 432x288, 648x432 vagy 864x576 képpontot jelent. A kijelzők és a fegyver megtartják eredeti pixelgrafikájukat. A DSOGaming a 2x-es beállítással javasolja kezdeni, mert a magasabb fokozatok jobban terhelik a processzort,
- **az átlátszó térképet**, amely az elsötétített játékkép fölé rajzolja a pálya vonalait, megtartva az eredeti térképvezérlést és felfedezési rendszert.

A nagy felbontás a menükre is vonatkozik, amelyek élesebb hátteret és középre igazított szöveget kapnak.

## PC-s irányítás és extrák

A port WASD-mozgást, egérrel nézelődést opcionális függőleges nézéssel, valamint számbillentyűs fegyverváltást hoz. Mindhárom epizód minden nehézségi szinten elérhető. A klasszikus PC-s csalókódok is működnek, például az IDDQD, az IDKFA, az IDCLIP, az IDCLEV és az IDMUSxy. Zenecsere-csalásnál a kép megáll, amíg az új zeneszám betöltődik.

A projekt egy hosszú sorozatba illeszkedik: a DSOGaming idén számos nem hivatalos, újrafordításra épülő portról írt a Nintendo-klasszikusoktól az árkádjátékokig. Ugyanez a cikk az International Superstar Soccer Deluxe szélesvásznú, új kameranézetekkel bővített, nem hivatalos PC-s portjára is felhívja a figyelmet.

## Mit jelent ez neked

Ha megvan a Doom SNES-es kazettája, és diavetítésszerű képfrissítés nélkül szeretnéd látni a konzolos változatot, modern PC-n, Macen vagy Linuxon ez a legegyszerűbb út. Kezdd az alapbeállításokkal, aztán kapcsold be a szélesvásznú módot és az interpolációt, a 3D-felbontást pedig lépésenként emeld, ha a processzorod bírja. Mivel a projekt korai fázisban van, hibákra is számíts, és csak a hivatalos GitHub-oldalról töltsd le.

Forrás: [DSOGaming](https://www.dsogaming.com/news/you-can-now-play-doom-snes-on-pc-at-60-fps-with-kbm/), [GitHub: DoomSNESRecomp](https://github.com/cacodemontube/doomsnesrecomp)
