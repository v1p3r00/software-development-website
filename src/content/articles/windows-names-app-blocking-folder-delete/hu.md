---
title: "A Windows 11 végre megmondja, melyik program akadályozza egy mappa törlését"
description: "Egy új Insider buildben a Fájlkezelő megnevezi azt az alkalmazást, amely nyitva tartja a mappát. Véget érhet a találgatás, a Feladatkezelő-vadászat és az újraindítás."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Háttérvilágítású laptop-billentyűzet"
coverCredit: "Fotó: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-hírek, szoftver, windows]
date: 2026-12-08 07:24
---

A Microsoft a Windows egyik legbosszantóbb hibaüzenetén változtat. Egy új, kísérleti Windows Insider buildben a Fájlkezelő megmutatja annak az alkalmazásnak a nevét, amely miatt egy mappát nem lehet áthelyezni, átnevezni vagy törölni. A változás a Windows 11 26340.10147-es buildjének kiadási jegyzékében szerepel, a PC Gamer és a Windows Latest december 7-én számolt be róla.

## A régi probléma

Aki régóta használ Windowst, ismeri a helyzetet. Törölni szeretnénk egy mappát, a Fájlkezelő pedig egy általános „A mappa használatban van” üzenettel megtagadja, mondván, hogy a mappa vagy egy benne lévő fájl meg van nyitva egy másik programban. Azt viszont nem mondja meg, melyikben.

A felhasználók eddig találgattak. A Windows Latest leírta a szokásos menetet: megnyitjuk a Feladatkezelőt, egyenként bezárjuk az appokat, vagy egyszerűen újraindítjuk a gépet. A PC Gamer szerint a Feladatkezelőben vaktában leállított folyamatok akár a rendszer összeomlását is okozhatják.

A tiltásnak egyébként jó oka van. A PC Gamer magyarázata szerint ha egy alkalmazás által még használt fájlokat törlünk, az adatsérüléshez vezethet. A tárolóblokkok szabadnak jelölődhetnek és újra felhasználhatók, miközben az eredeti app még ír beléjük, és mindig az utolsó írás győz.

## Mi változik

A Microsoft kiadási jegyzéke szerint ha egy mappán végzett művelet azért nem fejezhető be, mert a mappa használatban van, a Fájlkezelő mostantól „amikor csak lehetséges”, megmutatja az alkalmazás nevét. Az új párbeszédablak az áthelyezésre, az átnevezésre és a törlésre is vonatkozik.

Az „amikor csak lehetséges” kitétel fontos. A Windows Latest elmagyarázta, miért volt ilyen nehéz eddig megnevezni az appot. Raymond Chen, a Microsoft régi fejlesztője egy 2012-es blogbejegyzésében azt írta, hogy a Windows nem tartja nyilván, melyik folyamat tart nyitva egy fájlt: „senki sem követi, melyik folyamathoz hány hivatkozás tartozik”. A hivatkozások kernelillesztőktől vagy már nem is létező folyamatoktól is származhatnak.

A Windowsnak azért van két eszköze erre. A még a Windows Vista idejéből származó IFileIsInUse felületen keresztül az appok jelezhetik, hogy használnak egy fájlt. A Restart Manager pedig nyilvántartja, mely folyamatok tartanak fájlokat. A Windows először az IFileIsInUse-t próbálja, majd a Restart Managerhez fordul. Nem minden app támogatja az IFileIsInUse-t, és a Restart Manager sem ad mindig használható nevet, így egyes ablakok továbbra is név nélkül jelenhetnek meg.

## Mikor érkezik

A funkció egy kísérleti buildben van, így nincs pontos dátum. A Windows Latest arra számít, hogy 2027 februárjában vagy márciusában jut el minden Windows 11-felhasználóhoz. A Microsoft nem közölte, melyik kiadással érkezik.

## Mit jelent ez neked

A hétköznapi felhasználóknak időt és bosszúságot spórol. Ahelyett, hogy minden appot bezárnánk vagy újraindítanánk a gépet, elég a párbeszédablakban megnevezett programot bezárni, és újra próbálkozni.

Az IT-támogatásnak kevesebb hibajegyet jelenthet a „nem törölhető” mappák miatt. Amíg a funkció meg nem érkezik, maradnak a szokásos kerülőutak: rendszereszközökkel kideríteni, melyik folyamat tartja a fájlt, vagy újraindítani. A megjelenés után egyes ügyfélszolgálati útmutatók egyszerűsödhetnek, bár az „amikor csak lehetséges” korlát miatt nem minden eset oldódik meg.

Forrás: [PC Gamer](https://www.pcgamer.com/hardware/windows-will-finally-point-the-finger-at-which-apps-getting-in-the-way-of-your-dead-folder-deleting-frenzy/), [Windows Latest](https://www.windowslatest.com/2026/12/07/every-time-file-explorer-refused-to-delete-a-folder-because-it-was-open-in-another-program-you-had-to-guess-which-one-or-reboot-and-windows-11-will-soon-name-the-app/)
