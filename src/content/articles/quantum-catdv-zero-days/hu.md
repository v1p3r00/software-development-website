---
title: "Sürgős javítást rendelt el a CISA a Quantum CatDV két kihasznált hibája miatt"
description: "A támadók saját rendszergazdai fiókot hoztak létre a médiakezelő szoftverben. A december 4-én kiadott 10.8.1-es verzió mindkét rést bezárja."
cover: "/images/library/lib-creative-studio/cover.webp"
coverAlt: "Hangstúdió keverőterme"
coverCredit: "Fotó: Iconicarecordings / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Iconica_Vegas_Recording_Studio,_Control_Room.jpg"
tags: [it-hírek, security, vulnerabilities]
date: 2026-12-29 07:36
image: /articles/quantum-catdv-zero-days/share-hu.jpg
---

Az amerikai kiberbiztonsági ügynökség, a CISA 2026. december 23-án felvette a Quantum CatDV Server két hibáját az aktívan kihasznált sebezhetőségek listájára. A szövetségi polgári hivatalok mindössze december 26-ig kaptak időt a javításra. A SecurityWeek szerint mindkét hibát nulladik napi résként használták, vagyis még azelőtt, hogy javítás lett volna rájuk.

A CatDV videók és más médiafájlok kezelésére való szoftver, korábban Square Box néven árulták. A videós csapatok ebben tartják a felvételeik katalógusát, így a szerver általában értékes anyagok közelében működik.

## A két hiba

- **CVE-2026-156441**, súlyossága 9,1 a 10-ből. A szerver nem korlátozta rendesen, ki hozhat létre felhasználói fiókot, ezért egy távoli támadó rendszergazdai fiókot készíthetett magának.
- **CVE-2026-156442**, súlyossága 7,7. Ez SQL-injekció, vagyis adatbázis-parancsokat lehet becsempészni egy kérésbe. A támadónak ehhez be kell lépnie, utána viszont adatokat olvashat ki vagy módosíthat.

A CatDV Server minden 10.8.1 előtti verziója érintett. A javított 10.8.1-et december 4-én adta ki a Quantum.

## Hogyan zajlott a támadás

A Quantum közlése szerint a támadók a CatDV egyik sebezhetőségével jogosulatlan rendszergazdai fiókokat hoztak létre. Ezekkel beléptek, majd a program jelentéskészítő funkcióján keresztül fájlokat írtak a szerverre.

Innen egy behatoló parancsokat futtathat, érzékeny rendszeradatokat olvashat, jelszavakat és más belépési adatokat gyűjthet, vagy átírhatja a szerver beállításait és adatait.

A cég egyetlen ügyfél rendszerében látott ilyen támadást. Azt is közölte, hogy jelenleg nincs megerősített bizonyíték adatok törlésére vagy sérülésére.

## Amit nem tudni

A SecurityWeek cikke nem nevezi meg sem az érintett ügyfelet, sem a támadókat. Olyan technikai nyomokat, például címeket vagy fájlneveket sem közöl, amelyekre mások rákereshetnének. Az egyetlen ismert eset nem bizonyítja, hogy nem volt több, hiszen egy plusz rendszergazdai fiók könnyen elkerüli a figyelmet.

## Mi a teendő

A Quantum azt kéri, hogy az ügyfelek azonnal frissítsenek az elérhető javítással.

A frissítés bezárja a réseket, de a támadó által már létrehozott fiókot nem törli. A CISA a hivataloknak azt is előírta, hogy keressék a behatolás nyomait, és ezt másnak is érdemes megtennie. A 10.8.1 telepítése után:

1. Nézd át a CatDV rendszergazdáinak listáját, és tiltsd le azokat a fiókokat, amelyeket senki sem ismer.
2. Keress váratlan fájlokat a szerveren, főleg olyanokat, amelyek a jelentéskészítőn keresztül jöttek létre.
3. Ha gyanúsat találsz, takarítás előtt mentsd el a naplókat, és cseréld le az azon a gépen tárolt jelszavakat.

## Mit jelent ez a vállalkozásodnak

A stúdiók, ügynökségek és marketingosztályok gyakran úgy bánnak a médiaszerverrel, mint egy gyártóeszközzel, amelyhez projekt közben jobb nem nyúlni. Ez az eset megmutatja, miért kell ugyanarra a frissítési listára tenni, mint a levelező- és a webszervert. Ha külsősöknek is be kell lépniük, tedd VPN mögé a szervert, és ne hagyd a belépési oldalát az egész internet előtt nyitva.

Ha külső cég üzemelteti nálad a CatDV-t, kérdezd meg tőle írásban, melyik verzió fut, és ellenőrizték-e a rendszergazdai fiókokat.

Forrás: [SecurityWeek](https://www.securityweek.com/cisa-orders-urgent-fixes-for-two-quantum-catdv-zero-days/)
