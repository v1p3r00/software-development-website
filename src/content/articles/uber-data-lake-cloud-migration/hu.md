---
title: "Három év alatt a Google felhőjébe költöztette 750 petabájtos adattavát az Uber"
description: "Hét adatközponti zónát és 1,5 millió processzormagot váltottak ki leállás nélkül. Az adatfeladatok 99 százalékához a gazdáiknak nem kellett hozzányúlniuk."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Szerversorok egy egyetemi adatközpontban"
coverCredit: "Fotó: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-hírek, cloud, devops]
date: 2027-01-02 07:07
image: /articles/uber-data-lake-cloud-migration/share-hu.jpg
---

Az Uber a saját adatközpontjaiból a Google Cloudba költöztette a teljes kötegelt adattavát, nagyjából 750 petabájtot. Az átállás körülbelül három évig tartott, és 2026 novemberében érte el a 100 százalékot, írja a cég a mérnöki blogján. Az InfoQ december 30-án számolt be a projektről.

Az adattó a nyers adatok központi tárolója, ebből dolgoznak az elemzők és az automatikus feladatok. Az Ubernél ez Apache Hadoopon futott, a saját adatközpontok hét zónájában, 1,5 millió processzormaggal. Az éles rendszer a költözés alatt végig működött.

## Miért nem ment egy lépésben

Az Uber négy korlátot nevez meg:

- minden zónát teljesen ki kellett üríteni, mielőtt lekapcsolhatták
- a felhős kapacitásra szánt keret rögzített volt
- a régi és az új környezet közötti hálózat csak korlátozottan volt terhelhető
- az éles működés nem állhatott le, és az adatok is csak korlátozott ideig késhettek

Ezért nem volt elég egyszerűen átmásolni mindent. A szerzők szerint a munka kevésbé volt adatmásolás, sokkal inkább hároméves gyakorlat abban, hogyan lehet két adattavat egyként működtetni.

## Két tó, amely egynek látszik

Az Uber erre építette meg a Cloudlake nevű rendszert. Az adatfeladatok név szerint kérnek egy táblát, és nem kell tudniuk, hol tárolják.

A legfontosabb szabály, hogy egy adathalmazt egyszerre csak egy helyen lehet írni. Máshol az írást letiltják. Így nem jöhet létre két eltérő változat ugyanabból az adatból.

A kiválasztott adathalmazokat mindkét oldalon tárolták. A csúcson, 2025 elején az adatok 54 százaléka volt meg mindkét környezetben. 2026 második negyedévére több mint 85 százalékuk már csak a felhőben volt.

Egy külön szolgáltatás méri, mennyire vannak lemaradva a másolatok, és oda irányítja a lekérdezéseket, ahol elég friss az adat. Az ütemezett feladatok megvárják, amíg elkészülnek a bemeneteik, vagy lejár egy megadott időkorlát.

## Régi útvonalak, új tároló

A Hadoop fájlrendszere és a Google Cloud Storage másképp működik, sok régebbi feladat kódjába pedig közvetlenül beleírták a tárolási címeket. Az Uber olyan fordítóréteget készített, amely futás közben írja át a régi útvonalakat az újakra.

Az összetartozó feladatokat együtt költöztették. A rendszer először próbafuttatást végzett, majd átmásolta az adatokat, két ütemezett futás között megállította a feladatokat, és átadta az írási jogot. Hiba esetén visszaállt az előző állapotra.

Az Uber szerint a feladatok mintegy 99 százaléka úgy költözött át, hogy a gazdáiknak semmin sem kellett változtatniuk. Tízből kilenc esetben a másolatok két percnél kevesebbel voltak lemaradva.

## Ami nyitva maradt

Az Uber bejegyzése a műszaki megoldásokra összpontosít. Az InfoQ olyan olvasókat is idéz, akik azt kérdezték, tényleg megtakarítást hoz-e a váltás. Egyikük szerint a saját adatközpontnak olcsóbbnak kellett lennie. Az általunk átnézett összefoglalókban nincs költségadat. Az Uber további bejegyzéseket ígér a rendszer egyes részeiről.

Minden eredményt maga az Uber közölt, független fél nem ellenőrizte őket.

## Mit jelent ez a vállalkozásodnak

Kevés cégnek van 750 petabájtja, de ugyanezek a gondok előjönnek akkor is, amikor egy kis cég adatbázist, webshopot vagy fájlszervert költöztet.

- **Döntsd el, melyik rendszer a mérvadó.** Egy adott adatot egyszerre csak egy helyen lehessen módosítani.
- **Csoportosan költöztess.** Az azonos adatokat használó programok együtt menjenek.
- **Tarts próbát, és legyen visszaút.** Írd le előre, mikor állsz le, és mikor térsz vissza a régi rendszerre.
- **Számolj a dupla költséggel.** Az átállás alatt a régi és az új környezetet is fizeted.
- **Állj le, ha megteheted.** Az InfoQ által idézett egyik Medium-szerző szerint két rendszert egyként futtatni csak akkor éri meg, ha nem állhatsz le. Sok kis cégnek egy előre bejelentett hétvégi leállás olcsóbb és biztonságosabb.

Forrás: [Uber](https://www.uber.com/us/en/blog/uber-data-lake/), [InfoQ](https://www.infoq.com/news/2026/12/uber-data-lake-migration/)
