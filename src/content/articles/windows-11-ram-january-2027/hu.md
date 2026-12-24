---
title: "Januárban tovább csökkenti a Windows 11 memóriaigényét a Microsoft, először a tesztelőknél"
description: "A tálca, a Start menü és a kereső is sorra kerül. Azt a Microsoft egyelőre nem árulta el, mennyi memóriát takarítanak meg a változások."
cover: "/images/library/lib-hw-ram/cover.webp"
coverAlt: "Számítógépes memóriamodulok"
coverCredit: "Fotó: I would appreciate being notified if you use my work outside Wikimedia.\nDo not c / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:RAM_(1).jpg"
tags: [it-hírek, software, windows]
date: 2026-12-24 07:17
image: /articles/windows-11-ram-january-2027/share-hu.jpg
---

A Microsoft 2027 januárjában folytatja a Windows 11 memóriahasználatának csökkentését. A változásokat elsőként a Windows Insider tesztprogram tagjai kapják meg. A bejelentést Marcus Ash, a Windows tervezésért és kutatásért felelős alelnöke tette december 15-én az X-en, az újraépített Futtatás ablakról szóló bejegyzésében. Azt ígérte, hogy a teljesítményt és a memóriahasználatot javító következő kör a Windows teljes kezelőfelületét érinti.

## Mely részek változnak

A kezelőfelület, angolul shell, a Windowsnak az a része, amelyet folyamatosan látsz és kattintgatsz. A BetaNews öt célpontot sorol fel:

- tálca
- Start menü
- gyorsbeállítások
- kereső
- értesítési központ

A Microsoft lépésenként a saját felületi technológiájára, a WinUI 3-ra viszi át ezeket. A Futtatás ablak már elkészült. A megjelenése középértékben 94 ezredmásodpercig tart, a régié 103-ig.

## Mit hozott az előző kör

Ősszel már érkeztek memóriát kímélő változások. A cég november 3-i bejegyzése szerint az újrahangolt memóriatömörítéssel a 8 GB RAM-mal szerelt gépeken akár 2 GB-tal több aktív adat fér el a memóriában. A widgetek csak akkor töltődnek be, amikor megnyitod őket, ez körülbelül 200 MB lefoglalt memóriát takarít meg. Ezek a Microsoft saját adatai.

A Windows Latest egy 8 GB-os laptopon próbálta ki a 25H2-ről 26H2-re frissítést. A használt memória 5,0 GB-ról 3,3 GB-ra csökkent, a szabad memória 2,9 GB-ról 4,6 GB-ra nőtt. Ez egyetlen gép egyetlen tesztje. Az eredmény a telepített programoktól is függ, nálad tehát más lehet.

## Amit a Microsoft nem erősített meg

A januári körhöz nem tartozik megtakarítási cél. Nem ismert az első tesztverzió száma, és az sem, mikor kapja meg mindenki. A Wccftech hozzáteszi, hogy a teljesen natív Start menüről sem tudni, benne lesz-e a januári tesztverziókban. Ez a menü a hírek szerint 2027-ben érkezhet.

## Új beállítások, amelyek már tesztelhetők

December 21-én jelent meg a 28120.3816-os build a 26H1-es verzió Experimental csatornáján. Ebben kikapcsolható, hogy a kereső webes és Microsoft Store-ajánlatokat mutasson. A kapcsoló a Gépház adatvédelmi és biztonsági részében, a keresés beállításainál található, nem kell hozzá a rendszerleíró adatbázist piszkálni.

A kereső számolni és mértékegységet váltani is tud, csatlakozik VPN-hez, és rendszergazdaként is megnyitja a Terminált. A Bluetooth LE Audio bekapcsolt mikrofon mellett is megtartja a 48 kHz-es sztereó hangot, ha a gép és a fejhallgató is támogatja.

## Mit jelent ez a vállalkozásodnak

A legtöbbet a régebbi, 8 GB RAM-os irodai gépek nyerhetnek. Mielőtt a lassúságuk miatt lecserélnéd őket, egy-két gépre telepítsd a 26H2-t, és a Feladatkezelőben hasonlítsd össze a memóriahasználatot a megszokott programjaiddal. A BetaNews szerint az őszi javításokhoz a 26300.9818-as vagy újabb build kell.

Munkára használt gépre ne tegyél Insider-verziót. Ezek tesztváltozatok, és a januári módosítások sem lesznek véglegesek. Ha most veszel új gépeket, a programjaid igényeihez válassz memóriát, és ne számolj olyan megtakarítással, amelyről a Microsoft nem közölt számot.

Források: [Wccftech](https://wccftech.com/microsoft-isnt-done-cutting-windows-11s-ram-usage-with-more-optimizations-coming-in-january-2027-alongside-welcome-quality-of-life-improvements/), [BetaNews](https://betanews.com/article/windows-11-shell-memory-improvements-january/)
