---
title: "Qt-alapú felületre vált az Audacity 4.0 bétája"
description: "A hangmotor a régi kódbázison marad, a felület elhagyja a wxWidgetset."
cover: "/images/library/lib-creative-audio/cover.webp"
coverAlt: "Hangkeverőpult tolószabályzói"
coverCredit: "Fotó: Lchader / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Audio_mixer_close_up.jpg"
tags: [it-hírek, kreatív eszközök, hang, nyílt forráskód]
date: 2026-06-18 02:15
---

Megjelentek az Audacity 4.0 első nyilvános bétái, és a legnagyobb változást a felhasználók azonnal látják: az ingyenes hangszerkesztő új, Qt-alapú felületet kapott. Az OMG! Ubuntu 2026. június 18-án az Audacity 4.0.0 beta 2-ről írt, amely Windowsra, macOS-re és Linuxra is elérhető.

## Új arc, ismerős motor

Az Audacity felülete a wxWidgets eszközkészletről Qt-re költözött. Alatta sok minden maradt a régiben. A hangmotor, a fájlok beolvasásával és kiírásával, a projektek tárolásával és a beépített effektekkel együtt, továbbra is a régebbi kódbázis, amelyet egy au3wrap nevű modul köt össze az új felülettel. Az OMG! Ubuntu szerint ez nem egy teljesen új Audacity.

Így a csapat korszerűsítheti azokat a részeket, amelyekkel a felhasználók dolgoznak, és közben megtarthatja a hangot kezelő, kipróbált magot.

## Újdonságok

A béta számos eszközt és munkafolyamat-változást hoz:

- Újratervezett burkológörbe-eszköz a hangerő változtatásához
- A kijelölt frekvenciatartományok spektrális szerkesztése
- Metaadat-szerkesztő
- Lead-in felvétel, korábbi nevén punch and roll
- Egyszerre több megnyitott projekt, a klipek másolásával közöttük
- Testre szabható munkaterületek
- Színes klipek
- Projekt-irányítópult
- Beépített felhőmentés az Audio.com szolgáltatáson keresztül

## Bővítmények és ami hiányzik

A Nyquist és VST3 bővítmények minden platformon működnek, macOS-en AudioUnits, Linuxon LV2 is. Egyes funkciók egyelőre eltűntek: a tempósávok, a LADSPA bővítmények és a Vamp elemzők. Még nem tudni, visszatérnek-e a stabil kiadás előtt.

## Óvatosan

Az Audacity 3 projektjei megnyílnak a 4.0-ban, de a 4.0-ban mentett projektek valószínűleg nem nyílnak meg a 3.x-ben. Az OMG! Ubuntu azt javasolja, hogy a béta kipróbálása előtt mentsük el a projekteket, és több súlyos összeomlásról is beszámolt a tesztelés során, így a béta nem alkalmas fontos munkára.

A béta az audacityteam.org/next oldalról vagy a projekt GitHub-oldaláról tölthető le. Linuxra egyelőre csak 64 bites Intel és AMD AppImage érhető el, ARM64-es változat nincs.

## Audacity 3.7.8

A bétával együtt a csapat kiadta a mindennapi használatra szánt Audacity 3.7.8-at is. Ez javítja a többcsatornás FLAC importálását és a Distortion előbeállításait, és jobb HiDPI-megjelenítést hoz Linuxon. A végleges 4.0 kiadás dátumát nem közölték.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/audacity-4-0-beta), 2026. június 18.
