---
title: "A Grok Build Xcode-os virtuális Maceket ad felhős kódoló ágenseinek iPhone-alkalmazások építéséhez"
description: "A SpaceX Grok Buildje, korábban Cursor, macOS virtuális gépeken futtatja a felhős ágenseket Xcode-dal és iOS-szimulátorral, bétában, felár nélkül."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Apple Mac mini asztali számítógép"
coverCredit: "Fotó: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-hírek, mi, fejlesztői eszközök, grok-build]
date: 2026-12-20 07:33
image: /articles/grok-build-virtual-mac-xcode/share-hu.jpg
---

A Grok Build, az a mesterséges intelligenciás kódolóeszköz, amelyet a SpaceX novemberben nevezett át Cursorról, mostantól saját virtuális Maceken futtatja felhős ágenseit. A cég december 17-én jelentette be, hogy a Cloud Agents bétában macOS-en is futhat: minden ágens saját macOS virtuális gépet kap, előre telepített Xcode-dal és iOS-szimulátorral. A 9to5Mac szerint így az ágensek iPhone-alkalmazásokat építhetnek, futtathatnak és tesztelhetnek anélkül, hogy a fejlesztő saját Macje be lenne kapcsolva.

## Hogyan dolgoznak a macOS-es ágensek

A 9to5Mac beszámolója szerint minden ágens egy Apple Siliconon futó, macOS Tahoe rendszerű virtuális Macet kap. Az ágens elvégez egy módosítást, elindítja az alkalmazást az iOS-szimulátorban, és ellenőrzi, működik-e a javítás. A pull request megnyitásakor képernyőképeket és képernyőfelvételt csatol, így a fejlesztő helyi fordítás nélkül is láthatja az eredményt.

A Grok bejelentése szerint a szimulátoros futtatáshoz nem kell Apple-fiók és kódaláírás. Ugyanez a környezet iPadOS- és watchOS-fejlesztésre is alkalmas, a 9to5Mac pedig hozzáteszi, hogy natív Mac-alkalmazások fejlesztését is támogatja.

A 9to5Mac egyszerű példát hoz. Ha egy alkalmazásban a képernyő-billentyűzet eltakarja a Mentés gombot, a fejlesztő iPhone-ról is megkérheti a Grok Buildet a javításra, miközben az otthoni Mac kikapcsolva marad. A fejlesztő távoli asztalon át át is veheti az irányítást a virtuális Mac felett, kézzel kipróbálhatja az alkalmazást, majd visszaadhatja az ágensnek egy újabb körre.

## Android és más indítási módok

A frissítés nem csak az Apple platformjairól szól. A Grok szerint a linuxos Cloud Agents mostantól teljes Android-emulátorokat is futtathat beágyazott virtualizációval és hardveres gyorsítással. Ugyanez a beágyazott virtualizáció a QEMU-t, a Firecracker mikro-VM-eket és a Kata Containerst is támogatja.

A munkát többféleképpen lehet elindítani: egy telefonon megnyitott projektből, egy Slack-szálban vagy Linear-feladatban a @Build megemlítésével, illetve egy GitHub-issue-ból. Az új funkciókhoz iOS esetén az ágensablakban a macOS-t kell kiválasztani, Androidhoz pedig a linuxos környezetben be kell kapcsolni a beágyazott virtualizációt.

## Ár és elérhetőség

A cég közlése szerint a mobilfejlesztés a Grok Buildben mától minden felhasználónak elérhető, bétában. A 9to5Mac idézi a SpaceX-et, amely szerint a béta idején a macOS felár nélkül használható azokon a csomagokon, amelyek tartalmazzák a Cloud Agents funkciót. A Grok oldala említ egy mobilfejlesztési útmutatót, amely leírja a béta korlátait, ezeket azonban nem sorolja fel, és Xcode-verziót vagy hardveres részleteket sem közöltek.

## Mit jelent ez a vállalkozásodnak

Az iOS-alkalmazások építéséhez és teszteléséhez mindig is Mac hardver kellett, ezért nehéz volt felhőben futó MI-ágenseket mobilfejlesztésre használni. A Grok Buildet használó csapatoknál a felhőben futó, Xcode-dal felszerelt macOS-gépek ezt a lépést kiváltják, a pull requestekhez csatolt képek és felvételek pedig megkönnyítik az ágensek munkájának átnézését. A cégeknek ettől még érdemes ellenőrizniük, hogyan kezelik ezek a virtuális gépek a forráskódot és a hitelesítő adatokat, emberi ellenőrzés mellett elfogadni az ágensek módosításait, és figyelni az árazást a béta után. A bejelentés nem említ aláírt buildeket a TestFlighthoz vagy az App Store-hoz, így a kiadási folyamatok egyelőre valószínűleg maradnak a régiek.

Forrás: [9to5Mac](https://9to5mac.com/2026/12/19/grok-build-virtual-mac-iphone-apps/), [Grok](https://grok.com/news/grok-build-adds-mac-vms)
