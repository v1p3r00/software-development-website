---
title: "Akár 54 százalékkal gyorsabb linuxos csomagokat készít hangolt fordítással a The Ur Project"
description: "A Clear Linux egykori tervezőjének új disztribúciója jellemző feladatokon tanítja be a programokat a végső fordítás előtt. Eddig három csomagot mértek."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, open-source]
date: 2026-12-30 07:20
image: /articles/ur-project-linux-distribution/share-hu.jpg
---

Közzétette egy gyorsító fordítási módszer első eredményeit a The Ur Project, az Intel korábbi mérnöke, Auke Kok által vezetett új Linux-disztribúció. A projekt karácsony napján megjelent blogbejegyzése három csomagnál 5 és 54 százalék közötti gyorsulásról számol be. A Phoronix 2026. december 29-én írt róla.

Kok a Clear Linux, az Intel sebességéről ismert disztribúciójának egyik tervezője volt. A The Ur Project keretében készülő általános célú operációs rendszer neve Sandcastle.

## Mit mértek

Az összehasonlítás alapja a projekt szokásos fordítása, ezzel állították szembe az egyes programoknál legjobb optimalizálási kombinációt:

- `jq`, JSON-adatokat feldolgozó eszköz: 28-54 százalékkal gyorsabb
- `lua`, egy kis programozási nyelv: 11-25 százalékkal gyorsabb
- `sqlite3`, széles körben használt adatbázis: 5-11 százalékkal gyorsabb

A szerző maga is gyors, nem alapos méréseknek nevezi ezeket. A számok a projekttől származnak, és az 54 százalék a legjobb egyedi eredmény. Nem azt jelenti, hogy az egész számítógép ennyivel gyorsabb lesz.

## Hogyan működik a módszer

A legtöbb disztribúció az `-O2` nevű közepes optimalizálási szinttel fordítja a programokat. A The Ur Project három dolgot tesz hozzá. Az első az erősebb `-O3` szint. A második a linkelési idejű optimalizálás (LTO), amely fájlok helyett egyszerre az egész programot nézi.

A harmadik a profilvezérelt optimalizálás (PGO). A programot először mérőpontokkal fordítják le, és jellemző feladatokat adnak neki. A fordító ezután a rögzített profil alapján gyorsítja a legtöbbet használt részeket.

Sok múlik a jó betanításon. Amikor az SQLite-ot a saját tesztkészletével tanították, az elemző lekérdezések 4 százalékkal lassabbak lettek. Egy mindössze tízsoros, valósághű feladattal viszont 6-7 százalékkal gyorsultak.

## Miért nehéz ez egy egész disztribúciónál

Egy disztribúcióban rengeteg csomag van, és mindegyikhez saját betanító feladat kell. A projekt ráadásul reprodukálható fordítást szeretne, vagyis azt, hogy bárki újra elkészíthesse és összehasonlíthassa ugyanazt a fájlt. A profil viszont futásonként eltér, ezért nem készülhet el egyszerűen a fordítás közben.

A The Ur Project emiatt előre elmenti a profilt, és a forráskód aláírt részeként kezeli. Minden profilt három gép készít el. Ha az egyik eltér a másik kettőtől, a fordítás leáll, amíg egy ember át nem nézi. A mérőpontos programokat külön kulccsal írják alá, így véletlenül sem lehet őket telepíteni.

Ennek ára van. Az ilyen csomagok minden frissítésének meg kell várnia az új betanítást, ami percekig tart, és ez a biztonsági javításokra is igaz.

## Mi következik

A szerző általában is jóval tíz százalék feletti gyorsulást vár a módszertől, de hozzáteszi, hogy ez még nincs bizonyítva. További csomagokat a projekt saját gépein, éjszakánként tanítanak majd be, ami hetekig is eltarthat.

## Mit jelent ez neked

Ezt a kísérletet érdemes figyelni, de most még nem ok a rendszerváltásra. Maga a Clear Linux is intő példa, mert az Intel 2025-ben átmeneti idő nélkül szüntette meg.

Ha saját szoftvert futtatsz szervereken, ugyanezek az eszközök neked is elérhetők. A GCC a PGO-t és az LTO-t is támogatja. Kezdd egyetlen programmal, amely sok processzoridőt használ, tanítsd be valódi feladatokkal, és mérj előtte is, utána is.

Forrás: [The Ur Project](https://ur.foo-projects.org/posts/pgo/), [Phoronix](https://www.phoronix.com/news/Ur-Project-PGO-LTO)
