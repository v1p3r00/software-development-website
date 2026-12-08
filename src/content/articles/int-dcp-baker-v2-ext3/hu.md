---
title: "Közvetlenül EXT3-meghajtóra írja a mozis csomagokat az INT DCP Baker v2"
description: "A 20 dolláros Mac-alkalmazás egy feladatban négy meghajtóra ír, és már Intel-alapú Maceken is fut. Az 1-es verzió tulajdonosainak ingyenes."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Vágószoba egy rádióállomáson"
coverCredit: "Fotó: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-hírek, kreatív eszközök, videókészítés, alkalmazások]
date: 2026-12-07 18:45
---

A tokiói Interceptor Inc., egy kis Mac-szoftvergyártó, kiadta az INT DCP Baker 2-es verzióját. Az alkalmazással Macen lehet mozis szállítólemezeket készíteni. Az új verzió közvetlenül EXT3 vagy EXT2 lemezekre írja a digitális moziformátumú csomagokat, egy feladatban akár négy lemezt is megír, és már Intel-alapú Maceken is fut. A CineD december 7-én számolt be a kiadásról.

## Miért fontos ez a filmeseknek

A mozik a filmeket digitális mozicsomagként (Digital Cinema Package, DCP) kapják meg merevlemezen, és a legtöbb moziszerver azt várja, hogy a lemez az EXT2 vagy EXT3 Linux-fájlrendszert használja. A macOS ezeket a formátumokat önmagában nem tudja írni, ezért a filmeseknek és a kis utómunka-stúdióknak gyakran Linux-gépre vagy fizetős szolgáltatásra volt szükségük a szállítólemez elkészítéséhez. Az INT DCP Baker ezt a Macen elvégzi.

## Mi változott a 2-es verzióban

A fejlesztő szerint a program teljesen új felépítést kapott, saját, könnyű Linux virtuális gépre épülve. Az 1-es verzió az Apple konténereszközére támaszkodott, és először egy köztes lemezképre írt. A 2-es verzió EXT3 (alapértelmezett) vagy EXT2 formátumra formázza a lemezt, rámásolja a DCP-t, majd ellenőrzést futtat. Az Interceptor szerint a lemezkép kihagyása jelentősen csökkenti a feldolgozási időt, és nincs szükség ideiglenes tárhelyre a lemezképnek.

Az ellenőrzés be van építve. Másolás közben az alkalmazás SHA-256 ellenőrzőösszegeket számol, az ellenőrző lépés pedig visszaolvassa és összeveti a fájlokat. Minden lemezről időadatokat is tartalmazó jelentés készül. Egy feladat most már legfeljebb négy céllemezre írhat, egymás után vagy párhuzamosan. A párhuzamos írás akkor működik, ha a forrás egy, a Mac által olvasható tárolón lévő DCP-mappa.

További újdonság, hogy DCP-k adhatók olyan lemezekhez, amelyeken már van tartalom, DCP-k másolhatók vissza EXT-adathordozóról, és megadható egy legfeljebb 16 bájtos kötetcímke.

## Ár és követelmények

Az INT DCP Baker egyszeri 20 dolláros vásárlással érhető el, az első indítástól hétnapos ingyenes próbaidővel. Az 1-es verzió tulajdonosai ingyen frissíthetnek. A 2-es verzió Intel- és Apple Silicon-alapú Maceken ugyanazokkal a funkciókkal fut, és macOS 15 Sequoiát vagy újabbat igényel. Az 1-es verzióhoz Apple Silicon és macOS 26 kellett. Az alkalmazás háttérben futó segédszolgáltatást használ, amelyet a Rendszerbeállítások Bejelentkezési elemek és bővítmények részében kell engedélyezni, a lemezíráshoz pedig rendszergazdai bejelentkezés kell. A jelenlegi kiadás a 2.0.3. A mellékelt Linux-futtatókörnyezet nyílt forráskódja letölthető a fejlesztőtől.

A fesztiválokra filmet küldő független filmeseknek egy 20 dolláros eszköz, amely egyszerre több mozilemezt ír és ellenőriz, olcsó alternatíva a külső szolgáltatásokkal szemben.

A CineD az [első verzióról](https://www.cined.com/your-mac-can-finally-make-dcp-delivery-drives-int-dcp-baker-costs-just-20/) is írt.

Forrás: [CineD](https://www.cined.com/int-dcp-baker-v2-released-direct-ext3-writing-four-drives-at-once-intel-mac-support/), 2026. december 7.
