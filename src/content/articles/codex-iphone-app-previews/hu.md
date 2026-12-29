---
title: "A Codex Cloud már Mac nélkül is élő előnézetet ad iPhone- és iPad-alkalmazásokról"
description: "Leírod az alkalmazást a ChatGPT-ben, böngészőben kipróbálod, és módosítást kérsz. A valódi telepítéshez továbbra is Mac és Xcode kell."
cover: "/images/library/lib-mobile-smartphones-2/cover.webp"
coverAlt: "Különböző operációs rendszereket futtató okostelefonok"
coverCredit: "Fotó: Carlos Varela / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Various_smartphones_-_Android,_Blackberry,_Windows_Phone,_and_iOS.jpg"
tags: [it-hírek, ai, programming, openai]
date: 2026-12-29 07:28
image: /articles/codex-iphone-app-previews/share-hu.jpg
---

Az OpenAI élő előnézettel bővítette a Codex Cloudot, a távoli gépeken dolgozó programozó ügynökét. Az iPhone- és iPad-alkalmazásokhoz készült funkciót 2026. december 28-án jelentették be. A 9to5Mac szerint iPhone-on, a ChatGPT-ben leírhatod az alkalmazást, kipróbálhatod az eredményt, és módosításokat kérhetsz, mindezt Mac nélkül.

https://x.com/OpenAIDevs/status/2137619257206976604

## Hogyan működik

A ChatGPT alkalmazásban megnyitod a Codexet, kiválasztasz egy felhős környezetet, és leírod, mit szeretnél. Ezután előnézetet kérsz, amely egy privát linken nyílik meg.

Az OpenAI példája egy Powderline nevű hódeszkás játék. A kérés az volt, hogy kerüljenek bele hátraszaltók. A Codex módosította a `Tricks.swift` fájlt, és betett egy Flip gombot, amely szaltónként 500 pontot ér. Ha rossz helyen van a gomb, megkérheted a Codexet, hogy tegye át.

Az OpenAI fejlesztői fiókja azt emeli ki, hogy az Xcode-ot nem kell beállítani. Ez az Apple programja iPhone-alkalmazások készítéséhez, és csak Macen fut.

## Az előnézet még nem telepített alkalmazás

A korlátokat érdemes ismerni. A 9to5Mac az OpenAI támogatási oldalaira hivatkozva ezeket írja:

- az előnézet böngészőben fut
- a SwiftUI-nak, az Apple felületépítő eszközkészletének csak egy részét támogatja
- a link megnyitása semmit sem telepít a telefonra
- a valódi alkalmazás elkészítéséhez, aláírásához és telepítéséhez továbbra is Xcode-dal felszerelt Mac kell

Előfordulhat tehát, hogy az alkalmazás az előnézetben jól néz ki, a telefonon viszont még dolgozni kell rajta. A cikk nem részletezi, mi hiányzik a SwiftUI-ból, és az Androidot sem említi.

## Ki használhatja

Az előnézet a ChatGPT Plus, Pro és Business előfizetőinek érhető el, ha hozzáférnek a Codex Cloudhoz. Az ingyenes csomagról és az esetleges külön költségekről a cikk nem ír.

## Az Apple szabályai a háttérben

A leírásból alkalmazást készítő eszközöknek akadt már gondjuk az Apple-lel. A The Information arról írt, hogy az Apple kifogásolta, ahogyan egyesek, köztük a Replit, az előnézetet megjelenítik iPhone-on. Legalább egy fejlesztőnél a böngészős előnézet lehetett a kerülőút. A Replit májusban, négy hónap szünet után frissítette újra az iPhone-alkalmazását, de nem árulta el, hogyan rendezte az ügyet.

Arról nincs szó a cikkben, hogy az Apple mit gondol az OpenAI megoldásáról.

## Másik út: bérelt Mac a felhőben

Mások máshogy oldják meg ugyanezt. [A Grok Build virtuális Maceket ad az ügynökeinek](/hu/articles/grok-build-virtual-mac-xcode/) Xcode-dal és iOS Simulatorral, így azok a valódi alkalmazást is lefordíthatják és futtathatják a felhőben. Akinek van Macje, [a Codexet közvetlenül az Xcode-ban](/hu/articles/xcode-26-3-agentic-coding/) is használhatja.

## Mit jelent ez a vállalkozásodnak

Az előnézettel olcsón kipróbálhatsz egy ötletet. Mielőtt fejlesztésre költesz, a kollégáiddal vagy az ügyfeleiddel végigkattinthattok egy vázlatos változatot, és összegyűjtheted a véleményeket, amíg könnyű módosítani.

Kész terméknek ne tekintsd. A belépés, a fizetés, az adatvédelem, a tesztelés és az App Store jóváhagyása mind külön munka. Próbaverzióba ne tölts fel valódi ügyféladatot, és megosztás előtt nézz utána, ki tudja megnyitni a privát linket.

Forrás: [9to5Mac](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/)
