---
title: "Mikrofonnal figyelné és halkítaná a laptopok tekercszúgását az Intel egy szabadalmi irat szerint"
description: "Két mikrofon észlelné a magas, zizegő hangot, a rendszer pedig a processzor feszültségét igazítaná hozzá. Kész terméket az Intel nem jelentett be."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Szervizeléshez szétszedett laptop"
coverCredit: "Fotó: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-hírek, hardware]
date: 2027-01-02 07:26
image: /articles/intel-laptop-coil-whine-patent/share-hu.jpg
---

Az Intel olyan megoldást írt le, amellyel a laptop működés közben felismeri és csökkenti a saját elektromos zizegését. Az iratot az amerikai szabadalmi hivatal 2026. december 31-én tette közzé, a Wccftech január 1-jén írt róla. A rendszer két mikrofont használ, és finoman módosítja a processzor tápellátását.

Egy szabadalmi irat azt mutatja meg, min dolgozik egy cég. Az Intel nem közölte, hogy bármelyik laptopba bekerülne a rendszer, megjelenési dátum sincs.

## Honnan jön a hang

A tekercszúgást (angolul coil whine) halk, magas zizegésként ismerheted, amely gyakran könnyű munka közben, csendes szobában hallatszik. A neve ellenére nem mindig a tekercs okozza. Az irat az alaplap apró kerámiakondenzátoraira összpontosít. Ha gyorsan változik a feszültség a tápvonalakon, ezek rezegni kezdenek, az áramköri lap pedig hallhatóvá teszi a rezgést.

A modern processzorok az energiatakarékosság miatt folyton váltogatják az üzemállapotukat, ezért sok az ilyen változás. A gyártók rögzített BIOS-beállításokkal tompíthatják. A beszámoló szerint viszont ezek állandóan fogyasztják az akkumulátort, akkor is, ha semmit sem hallani.

## Hogyan működne

Az Intel ötlete szerint a rendszer csak akkor avatkozik be, ha a zaj tényleg hallható:

1. Az egyik mikrofon az alsó részben, a tápellátás alkatrészei és a ventilátor közelében van. A másik a kijelző fedelében a háttérzajt figyeli.
2. Egy hangfeldolgozó összeveti a két jelet. Ismeri a ventilátor fordulatszámát és lapátjainak számát, ezért le tudja vonni a hangját.
3. Ami marad, azt a kondenzátorok zizegésének tekinti.
4. Ha ez átlép egy határt, és a ventilátor mellett is hallható, egy algoritmus módosítja az érintett rész, például a teljesítménymagok vagy a grafikus egység tápbeállításait.

Két értéket állítana. Az egyik a feszültségváltozás sebessége. A másik a változások közötti rövid késleltetés, a hiszterézis, amely miatt ritkábban rezegnek a kondenzátorok. Az algoritmus rögzített szabályokra vagy gépi tanulásra is épülhet.

## Számok az iratból

Az Intel USB-s fájlmásolással szemlélteti a hatást. A teljesítménymagok tápvonalán beállított 50 ezredmásodperces késleltetés 6,3 kHz-en körülbelül 4 decibellel csökkentette a zajt, nagyjából 14-ről 10-re.

A figyelő hardver 3,3 milliwattot fogyasztana, és akár 200 milliwattot takaríthatna meg. A Wccftech szerint ez 9-30 perc plusz üzemidőt jelent. Ezek az Intel saját adatai, független mérés nincs.

A hangolás nagy része a gyárban történne. A laptop csak ritkán kalibrálna újra, például egy nagyobb firmware-frissítés után vagy az alkatrészek öregedésével.

## Nyitott kérdések

Ha az ötletből termék lesz, a gépet figyelő mikrofon adatvédelmi kérdéseket is felvet. A beszámoló nem írja le, hogyan tárolnák a hangot, és ki lehetne-e kapcsolni a funkciót. Azt sem tudni, mennyivel drágítaná a laptopot a plusz mikrofon és a hangfeldolgozás.

## Mit jelent ez neked

Ha a mostani laptopod zizeg, ez az irat nem segít rajta. Néhány egyszerű próba viszont igen:

- Hallgasd meg töltővel és töltő nélkül is, mert az adapter is lehet a forrás.
- Telepítsd a gyártó legfrissebb BIOS- vagy firmware-frissítését.
- Válts energiagazdálkodási módot az operációs rendszerben, és figyeld, változik-e a hang.
- Ha új a gép, és zavar a zaj, használd ki az elállási időt. A tekercszúgás általában ártalmatlan, ezért a garanciális igényt elutasíthatják.

Laptopvásárlás előtt olvass olyan tesztet, amelyben zajt is mérnek, az első napokban pedig próbáld ki a gépet csendes szobában.

Forrás: [Wccftech](https://wccftech.com/intel-patent-reduce-laptop-coil-whine-dynamic-voltage-control/)
