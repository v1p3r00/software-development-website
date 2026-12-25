---
title: "Exact: Rust-alapú, AI-ügynökökre szabott appfejlesztő keretrendszert épít az Expo csapata"
description: "Az Exact egy forrásból készít natív appot telefonra, asztali gépre és webre. Nyílt forráskódú, MIT-licencű, de egyelőre korai előzetes."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, programming, app-development]
date: 2026-12-25 07:24
image: /articles/exact-framework-expo-team/share-hu.jpg
---

Új módszeren dolgozik az Expo, a React Native népszerű eszközkészletének csapata, amellyel egy forrásból több platformra lehet appot készíteni. A neve Exact, a futtatókörnyezete Rustban íródott, és saját nyelvet kapott, amelyet elsősorban AI-ügynököknek szántak. A projektet az InfoQ mutatta be december 23-án. Egyelőre előzetes állapotban van.

## Új nyelv, a neve Contract

Az Exact nem a React Native-ra és nem az Expo SDK-ra épül. A felületet, az adatsémákat, a lekérdezéseket és a szinkronizált írásokat a Contract nevű, erősen típusos, behúzásokra épülő nyelvben kell leírni. Ebből a fordító tervet készít, amelyet a Rust futtatókörnyezet hajt végre.

A nyelv szándékosan szűkre szabott. A projekt szerint nincsenek benne rekurzív ciklusok, rejtett mellékhatás-láncok és hirtelen megugró újrarajzolások. Az app logikája TypeScriptben, Rustban vagy vegyesen is megírható. Az átlagos kódhoz a TypeScriptet ajánlják, a teljesítménykritikus részekhez a Rustot.

A megjelenítés minden rendszeren a helyi eszközökkel történik: iOS-en UIKit, macOS-en AppKit, Androidon natív vezérlők, a weben pedig sima DOM és CSS. A webes futtatókörnyezet körülbelül 20 KB.

## Ügynököknek tervezve

Az InfoQ leírása szerint a rendszert eleve AI-ügynökökhöz igazították. Ez a gyakorlatban három dolgot jelent:

- A fordító hibaüzenetei akkor magyarázzák el a helyes szintaxist, amikor szükség van rá, így az ügynöknek nem kell előre hosszú leírást betöltenie.
- Beépített eszközökkel megnézheti a felület fáját, az elrendezést, az elemek eredetét és a képernyőképeket.
- A futó appot kívülről, az akadálymentességi fán keresztül is kezelheti és ellenőrizheti.

## Nagy appokhoz még nem való

A projekt GitHub-oldala szerint az Exact még az 1.0 előtt jár, és naponta változik. Nincs csomagolt kiadás, és semmi sem garantálja, hogy a programozási felületek változatlanok maradnak. A React Native és a Flutter bővítményei nem működnek vele.

Az InfoQ szerint az iOS, a macOS és a web a legérettebb. Az Android, a Windows és a terminál kipróbálható, a Linux még készül. A README viszont a Linuxot működőnek, a Windowst korainak írja, ezért tesztelés előtt nézd meg az adott platform állapotát.

Egy hydromoll nevű Reddit-felhasználó AI-ügynökkel ültetett át egy tíz funkciós React Native appot. Az eredmény nagyjából 8600 sornyi Contract- és TypeScript-kód lett. A felhasználó ugyanakkor nagy, éles appokhoz nem ajánlja, mert még alfa állapotú, és akadnak benne kisebb megjelenítési hibák.

## Mit jelent ez a vállalkozásodnak

Ha Expóval vagy React Native-val készült appod van, most semmi sem változik. Az Exact külön projekt, az átálláshoz újra kellene írni a felületet.

Új céges apphoz is korai, mert egy frissítés elronthatja a meglévő kódot. Akkor érdemes figyelni, ha a fejlesztőid már rendszeresen dolgoznak AI-ügynökökkel, hiszen ezt az eszközt az ő működésükhöz tervezték. A kód MIT-licenccel elérhető, így egy kis belső próba csak időbe kerül.

Források: [InfoQ](https://www.infoq.com/news/2026/12/exact-cross-platform-apps/), [GitHub](https://github.com/expo/exact)
