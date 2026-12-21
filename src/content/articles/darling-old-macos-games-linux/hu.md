---
title: "A Darling már a MacPaint 1.0-t, klasszikus Mac OS-programokat és régi Mac-játékokat is futtat Linuxon"
description: "A nyílt forráskódú Darling PowerPC- és 68k-támogatást, x86-64-en futó ARM64-alkalmazásokat és éjszakai buildeket kapott, a munkát nagy nyelvi modellek is gyorsítják."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "1980-as évekbeli 8 bites otthoni számítógépek gyűjteménye"
coverCredit: "Fotó: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-hírek, linux, nyílt forráskód, kompatibilitás]
date: 2026-12-21 07:19
image: /articles/darling-old-macos-games-linux/share-hu.jpg
---

Nagyot lépett előre a Darling, az a nyílt forráskódú projekt, amely módosítás nélkül futtat macOS-szoftvereket Linuxon. A fejlesztők e havi két blogbejegyzésükben, december 3-án és 18-án, Linux alatt futó Steamet, VLC-t, Age of Empires II-t és az Apple 1984-es MacPaint 1.0 programját mutatták be. A Phoronix vasárnap, december 20-án foglalta össze a fejlődést, és megjegyezte, hogy a projekt az utóbbi időben MI-eszközöket is használ, ami felgyorsította a fejlesztést.

A Darling nagyjából egy évtizede létezik, és a Wine-hoz hasonló elven működik, amely ugyanezt végzi a Windows-programokkal. Története nagy részében lassan haladt, mert a macOS rendszerkeretrendszereinek óriási halmazát kell újraírni.

## A Steamtől a System 1-ig

A december 3-i bejegyzés szerint már fut a Steam és a VLC macOS-es változata, valamint a Cuphead és az Age of Empires II. A Phoronix megjegyzi, hogy a Steamnek és a VLC-nek eleve jó natív linuxos kiadása van, így a közvetlen haszon kicsi. A Steam-munka mégis hasznos próba a Chromium Embedded Frameworkre épülő macOS-szoftverekhez. A Darling már saját Findert és Rendszerbeállításokat is kínál, buildjében pedig ott van az Apple WebKit motorja. A Phoronix hozzáteszi, hogy a DEVONthink dokumentumkezelő is működik.

A december 18-i bejegyzés sokkal korábbra nyúl vissza. A fejlesztők szerint a Darling már „a System 1-től a Mac OS 9-ig” futtatja a klasszikus Mac OS-alkalmazásokat. Ehhez a Dolphin emulátorra épülő PowerPC JIT-fordítót építettek be, valamint támogatást a 68k-s, a vegyes PowerPC és 68k-s, illetve a régebbi, CFM előtti futtatható állományokhoz. A bejegyzés szerint a régi Intel-alapú Mac-játékokhoz már megírt Carbon-felületek gyakran ugyanazok, amelyeket a Mac OS 9-es alkalmazások is hívnak, ez tette lehetővé a lépést.

A képernyőképeken a MacPaint 1.0 mellett olyan játékok demóváltozatai láthatók, mint a Star Wars: Dark Forces, az Oh No! More Lemmings, a Firefall Arcade, a Souls in the System és a WaterRace. A Darling az Apple eredeti Chess alkalmazását is tartalmazza, amelynek forráskódját az Apple nyílt forráskódúként tette közzé.

## ARM64, Raspberry Pi és Xcode

A Darling beépítette a Dynarmic újrafordító egy változatát, így ARM64-es Mac-programok futhatnak x86-64-es linuxos gépeken. A fejlesztők figyelmeztetnek, hogy ezt még nem tesztelték alaposan. A Phoronix szerint a projekt a FEX-et is vizsgálja, hogy x86-os alkalmazások fussanak ARM64-es gépeken. Az ARM64-es Darling már az ARMv8.0-s és újabb processzorokat támogatja, vagyis a Raspberry Pi 3-at és az újabb lapokat is.

További újdonság az éjszakai buildek megjelenése, és hogy a linuxos gazdagépen már nem kellenek 32 bites x86-os könyvtárak. A fejlesztők szerint az Xcode 26.3 már megnyitja a projekteket, és lefordít egy kis Swift parancssori eszközt. A hidegindítás ideje 52,4 másodpercről 17,6 másodpercre csökkent, optimalizált könyvtárakkal készült helyi buildben pedig 13,8 másodpercre.

Az MI-ről a decemberi bejegyzés azt írja, hogy a Total Hardware Domination szponzorálja a projekt LLM-hozzáférését. A fejlesztők szerint a felajánlott LLM-előfizetések jelentik a leghasznosabb támogatást.

## Mit jelent ez neked

- A Darling továbbra is kísérleti projekt. Számíts hibákra, és minden fontos programot próbálj ki, mielőtt rábíznád magad.
- A korai Mac-szoftverek kedvelői új módon futtathatnak klasszikus programokat linuxos gépen, külön emulátor beállítása nélkül.
- A fejlesztőknek érdemes figyelniük az Xcode-munkát. Hasznos lenne Apple-szoftvert Linuxon építeni és tesztelni, de ez még messze van a mindennapi használattól.

Forrás: [Phoronix](https://www.phoronix.com/news/Darling-Old-macOS-Games-Linux), [Darling blog, december 18.](https://blog.darlinghq.org/2026/12/18/classic-mac-os-applications), [Darling blog, december 3.](https://blog.darlinghq.org/2026/12/03/steam-webkit-and-the-road-to-mac-os-9)
