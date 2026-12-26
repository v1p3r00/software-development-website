---
title: "Ingyenes bővítménnyel nyitja meg a Final Cut Pro a Sony FX5 X-OCN felvételeit"
description: "A nablet macOS-bővítményének 1.3.1-es változata kezeli az FX5 C1 és C2 formátumát, és javítja az expozíció beolvasását. Előbb ellenőrizd a szoftververziókat."
cover: "/images/library/lib-creative-camera/cover.webp"
coverAlt: "Full-frame tükör nélküli fényképezőgép váza"
coverCredit: "Fotó: Franz van Duns / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Sony_Alpha_7R_IV_elevated_front_view_of_camera_body_with_exposed_sensor.jpg"
tags: [it-hírek, video-production, sony]
date: 2026-12-26 07:11
image: /articles/nablet-x-ocn-sony-fx5-final-cut/share-hu.jpg
---

A Sony FX5 tulajdonosai a nablet ingyenes bővítményével közvetlenül a Final Cut Próban vághatják a kamera X-OCN felvételeit. A CineD szerint az FX5 támogatása a nablet X-OCN Media Extension 1.3.0-s változatában jelent meg, a mostani 1.3.1 pedig az importált klipek expozíciójának kezelését is javítja.

## Mit tud a bővítmény

Az X-OCN a Sony tömörített felvételi formátuma, amely mozgásteret hagy az expozíció és a színek utólagos állításához. A Final Cut Pro magától nem nyitja meg. A nablet bővítménye a macOS szintjén adja hozzá a támogatást, ezért a klipek dupla kattintással a QuickTime Playerben is elindulnak, és más olyan programokban is, amelyek kezelik az Apple Media Extensions bővítményeit. A fájloknak MXF konténerben kell lenniük.

Az FX5 három minőségi szinten rögzít, ezek az X-OCN LT, a C1 és a C2, és 32 bites lebegőpontos hangot is tud. A Sony CineD által idézett adatai szerint a C1 fájljai 25 százalékkal kisebbek az LT-nél, a C2 pedig további 20 százalékkal kisebb a C1-nél.

A bővítmény a VENICE, a BURANO, az F65, az F55 és az F5 felvételeit is kezeli. A régebbi Sony RAW fájlokat az 1.1.0-s változat óta támogatja.

## Nézd át a korábbi projektek expozícióját

Az 1.3.1 változása azoknak fontos, akik Cine EI módban, a kamera alap ISO-értékétől eltérő expozíciós indexszel forgatnak. A bővítmény importáláskor most már az eredeti értéket alkalmazza. Ha ilyen klipeket korábbi változattal hoztál be a Final Cut Próba, leadás előtt nézd meg újra az expozíciójukat.

## Beállítások a Final Cut Próban

Az Info panel Edit RAW Properties gombja ezeket a vezérlőket nyitja meg:

- **Színhőmérséklet:** 2000-15 000 K
- **Árnyalat:** -100 és +100 között
- **Expozíciós index:** ISO 80-32 000, emellett legfeljebb egy fényérték eltolás mindkét irányba
- **Élesség:** csak X-OCN-hez, a régebbi RAW fájlokhoz nem
- **Kimeneti színtér:** Scene Linear / 2020, S-Log3 / S-Gamut3 vagy S-Log3 / S-Gamut3.Cine

A CineD az Apple egyik tanácsát is továbbadja. Importáláskor kapcsold ki az optimalizált és a proxy média készítését. Ha bekapcsolva marad, az átkódolt fájlokat törölni kell, mielőtt a RAW beállításokon változtathatnál.

## Milyen verziók kellenek

Az alap X-OCN formátumokhoz, vagyis az XT-hez, az ST-hez és az LT-hez macOS 15.6 Sequoia és Final Cut Pro 11.1 szükséges. Az FX5 C1 és C2 formátumához, valamint a 32 bites lebegőpontos hanghoz a termékoldal macOS 26 Tahoe-t és Final Cut Pro 12.4-et ír. A CineD viszont észrevette, hogy a kézikönyv egy másik része Final Cut Pro 13-at vagy újabbat említ. Amíg a nablet ezt nem tisztázza, próbáld ki előbb egy rövid klippel.

A gépnek is elég gyorsnak kell lennie, mert az X-OCN feldolgozása sok számítást igényel. A tárhely szintén számít. Az FX5 5K open gate módban, 24 képkocka/másodperc mellett, LT minőségben 721 Mb/s adatsebességgel rögzít, ami másodpercenként körülbelül 90 MB. Számításunk szerint ez óránként nagyjából 325 GB.

## Telepítés

A bővítmény ingyenes. A letöltési linket a nablet e-mailben küldi el, fiók nem kell hozzá. Telepítés után a Rendszerbeállításokban, a Login Items & Extensions résznél kapcsold be a nablet X-OCN Decodert és a Processort is, majd indítsd újra a Final Cut Prót. Az Apple Pro Video Formats csomagja is legyen friss.

## Mit jelent ez neked

Ha FX5-tel forgatsz és Final Cut Próban vágsz, már nem kell előbb egy másik programban átalakítanod az X-OCN klipeket. Fizetős munka előtt menj végig a teljes folyamaton egy rövid próbafelvétellel: import, szín, hang, export.

Csak a bővítmény kedvéért ne frissíts macOS-t vagy Final Cut Prót egy projekt közepén. Ha DaVinci Resolve-ban dolgozol, nincs rá szükséged, mert a 21.0.4-es változat nyár óta ismeri az FX5-öt. Avid Media Composerhez külön bővítményt ad a nablet, ezt augusztusban frissítette.

Forrás: [CineD](https://www.cined.com/nablet-x-ocn-media-extension-final-cut-pro-sony-fx5/)
