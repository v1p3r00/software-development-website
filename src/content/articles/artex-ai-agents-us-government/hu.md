---
title: "MI-ügynökök támadtak 51 amerikai kormányzati szervet és védelmi cégeket"
description: "A SOCRadar öt nyitva hagyott támadói szervert talált MI-ügynökök naplóival. A többségük az ARTEX eszközt használta, három védelmi beszállítót fel is törtek."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Térfigyelő kamera egy oszlopon"
coverCredit: "Fotó: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-hírek, security, ai]
date: 2026-12-25 07:39
image: /articles/artex-ai-agents-us-government/share-hu.jpg
---

Hackerek MI-ügynökei 51 amerikai kormányzati szervezetet térképeztek fel vagy támadtak meg, és három védelmi beszállítóhoz be is jutottak. Ez derül ki a SOCRadar biztonsági cég 2026. december 23-án, szerdán közzétett kutatásából. A kutatók öt olyan szerverre bukkantak, amelyet maguk a támadók hagytak nyitva az interneten. A gépeken az ügynökök naplói, egyedi szkriptek és lopott adatok voltak, írja a CyberScoop.

## Ember jelölte ki a célpontot, az ügynök dolgozott

A SOCRadar öt külön kampányt ír le. A célpontokat emberek választották ki, a keresést, a sebezhetőségek kihasználását és a dokumentálást viszont MI-ügynökök végezték. A tevékenység nagy része az ARTEX nevű, szabadon elérhető támadókeretrendszerre épült, és az elmúlt két hónapban erősödött.

A kutatók nem kötötték egyetlen csoporthoz a kampányokat, a támadók különböző nyelveket használtak. Faruk Şener, a SOCRadar vezető fenyegetéskutatója a CyberScoopnak azt mondta, hogy állami irányításra nem találtak bizonyítékot. A minta szerinte független szereplőkre utal, akik egy ingyenes eszközzel élnek vissza.

## Meddig jutottak az ügynökök

- Három védelmi beszállító rendszerein kódot futtattak.
- Egy szövetségi külügyi szervnél a NemesIIS néven ismert windowsos hibát használták ki, rendszergazdai jogot szereztek egy adatbázisszerveren, és 1221 fájlt vittek el. Ezek közül 120 érzékeny, de nem minősített jelölést viselt.
- Egy szövetségi egészségügyi szervnél az ügynök bejutott egy tartalomkezelő platform konzoljára, saját rendszergazdai fiókot hozott létre, és 14 jelszóhasht nyert ki.
- A védelmi minisztérium egyik szoftverfejlesztő platformján hamis személyazonossággal regisztráltak, egyikük a légierő ezredesének adta ki magát. Hozzáférési tokent kaptak, de a fiókok alacsony jogosultságúak maradtak.
- Egy amerikai fegyvergyártónál egy nyitott fájlfeltöltőn keresztül a teljes adatbázist lemásolták. Ebben 14 kormányzati és rendőrségi e-mail-domainhez köthető rendelések és fiókok voltak.

Nem minden kísérlet sikerült. Az egyik kampányban 81 kormányzati és katonai domain 108 belépési adatpárját próbálták ki levelezőszervereken, és egyikről sem igazolódott, hogy működik.

## Mennyire elterjedt az eszköz

Egy november 4-i keresés 1852 nyíltan elérhető konzolt talált, amelyen az ARTEX vagy annak átnevezett másolata futott. December 21-én egy céges adatforrás már 23 755 gépet számolt 103 országban, ezek az ARTEX-et vagy két hasonló keretrendszert futtattak. Az Egyesült Államok vezetett 5840 géppel.

A jelentés egy hosszabb sorozat része. Az FBI decemberben [figyelmeztetett az ARTEX-re és az MI-ügynökökre](/hu/articles/fbi-warns-ai-agents-automate-attacks/), amerikai tisztviselők pedig azt gyanítják, hogy [a CIA és az FBI hálózatait](/hu/articles/china-linked-hackers-ai-cia-fbi/) is ezzel törték fel. A brit Infrawatch ebben a hónapban 80 olyan kormányzati szervet azonosított, amelyet az ARTEX és a NemesIIS együttes használata érintett.

A SOCRadar már a publikálás előtt elkezdte értesíteni az érintetteket.

## Mit jelent ez a vállalkozásodnak

A bejutási pontok ismerősek: nyitott feltöltő űrlap, kívülről elérhető admin felület, a felhasználónak mindent elhivő regisztráció. Az ügynökökkel olcsó ezeket több ezer oldalon végigpróbálni, így a kisebb cégekre és a nagyok beszállítóira is ugyanez a pásztázás vár. Zárd el az admin felületeket az internet elől, szűrd és ellenőrizd a feltöltött fájlokat, igazold az új fiókokat, és frissítsd gyorsan a windowsos szervereket. Kérj riasztást minden új rendszergazdai fiókról is.

Forrás: [CyberScoop](https://cyberscoop.com/exposed-servers-artex-ai-agents-target-us-government-defense-suppliers/)
