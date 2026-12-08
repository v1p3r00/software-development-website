---
title: "Opcionális helyi AI-s indítóval váltaná le az alkalmazásrácsot az Ubuntu"
description: "A Canonicalnál dolgozó Didier Roche egyetlen indítót írt le alkalmazásokhoz, fájlokhoz és választható, szöveges és hangalapú AI-funkciókhoz."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók, AI]
date: 2026-11-25 06:45
---

A Canonical új indítón dolgozik az Ubuntu asztalhoz, amely alkalmazásokat nyit meg és fájlokat keres, és a számítógépen helyben futó MI-modelleknek is átadhat feladatokat, de csak akkor, ha a felhasználó kéri. A tervről Joey Sneddon írt az OMG! Ubuntun 2026. november 25-én, Didier Roche, a Canonical asztali mérnökének Ubuntu Discourse-bejegyzése alapján.

## Mit tervez a Canonical

Az ötlet egyetlen belépési pont az asztalon. Többet kell tudnia, mint az alkalmazásrács pótlása: a felhasználó begépel vagy kimond egy kérést, az indító pedig megnyit egy alkalmazást, megkeres egy fájlt, vagy kérésre MI-modellel segít egy feladatban. A hangbevitel valószínűleg a Myna beszédfelismerő eszközt használja. Roche szerint az elmúlt hónapokban arról beszélgettek, hogyan illeszkedjen az intelligencia és a modern munkamódszerek az Ubuntuba.

## Négy szabály

Roche szerint a munka négy alapelvet követ, amelyekből nem engednek: beleegyezés, adatvédelem, biztonság és a helyi feldolgozás elsőbbsége. A cikk szerint az indító a felhasználó gépén futó, adatvédelmi szempontból kedvező MI-modelleket használ. Az MI csak kifejezett kérésre fut. Aki nem kér MI-t, hagyományos alkalmazásindítóként használhatja, a cikk szavával a Clippy-stílusú felugró ajánlások nélkül.

## Első betekintés

Roche 2026 októberében félig interaktív prototípust tett közzé warty-prototype nevű snapként. Ez olyan feladatokat szimulált, mint egy naptári útiterv összeállítása a vágólap előzményeiből. A cikk hangsúlyozza, hogy ezek szimulációk voltak, nem működő kód. A Canonical januárban oszt meg többet az architektúráról, egy telepíthető változattal együtt, amelyet a felhasználók kipróbálhatnak és véleményezhetnek. Ubuntu-kiadást még nem neveztek meg.

## Miért fontos

A Windows és a macOS mélyen beépítette az MI-asszisztenseket az asztalba, gyakran felhős feldolgozással és alapból bekapcsolt funkciókkal. A Canonical más utat próbál helyi modellekkel és kifejezett beleegyezéssel, ami egybevág azzal, amit sok linuxos felhasználó elvár. Hogy a közösség elfogadja-e, azon múlik, mennyire tartják magukat a négy elvhez, amikor valódi kód érkezik. A Discourse-szál nyitva áll a véleményeknek.

Erről írt még az [Ubuntu Discourse](https://discourse.ubuntu.com/t/beyond-a-launcher-a-new-way-to-interact-with-ubuntu/92365).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/ubuntu-ai-launcher-details), 2026. november 25.
