---
title: "Emulátorban újra elindul a Linux a nyolcvanas évekbeli Sun-3 gépeken, a Claude segítségével"
description: "Daniel Palmer fejlesztő a Claude AI-modellel javította meg a Sun-3 munkaállomások Linux-támogatását. Az eredményt csak QEMU-ban mutatták be, valódi gépen nem."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "1980-as évekbeli 8 bites otthoni számítógépek gyűjteménye"
coverCredit: "Fotó: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-hírek, linux, open-source]
date: 2027-01-01 07:30
image: /articles/linux-on-sun-3-with-claude/share-hu.jpg
---

Évekig tartó elhanyagoltság után ismét működik a Linux támogatása a Sun-3 gépeken, vagyis a Sun Microsystems 1985-ben bemutatott munkaállomásain. Daniel Palmer fejlesztő a Linux-kernel levelezőlistájára küldte el a javításokat, és jelezte, hogy a munkában a Claude nevű AI-modell is segített. Erről a Phoronix számolt be 2026. december 31-én.

Egy fontos korlát van. Az eredmény a QEMU emulátorban látható, fizikai Sun-3 gépen végzett próbát a Phoronix nem említ.

## Mit javítanak a foltok

Két javítás azt hozza rendbe, amit a fejlesztők bit rotnak neveznek. Az a kód, amelyet senki sem futtat, lassan elromlik, mert a kernel többi része közben megváltozik körülötte. Palmer szerényen fogalmaz a célról: a javításokkal a gépnek el kell jutnia odáig, hogy a soros porton ki tudjon írni valamit.

Ez az első életjel egy rendszer élesztésekor. További javítások messzebbre jutnak. Működésbe hoznak egy valódi sorosport-meghajtót, és a gép elindul egy apró felhasználói környezetig, amely a nolibc könyvtárra épül. Ez a szabványos C könyvtár minimális helyettesítője, a kernel forrásában található, és tesztelésre használják.

Grafikus felület nem része a munkának. A beszámoló azt sem állítja, hogy a javítások bekerültek volna a fő kernelbe.

## Mire használták az AI-t

A Sun-3 javítása egy nagyobb munka része. Palmer azt szeretné, ha a kernel m68k kódja által támogatott gépek emulátorban is elérhetők lennének, mert így eredeti hardver nélkül is tesztelhető rajtuk a Linux. Az m68k a Motorola 68000-es processzorcsaládját jelöli. Ilyen chip működött az Amigában, az Atari ST-ben és a korai Macintosh gépekben is.

Palmer elmondása szerint a Claude megkapta a QEMU és a kernel forráskódját, és azt a feladatot, hogy emulálja a támogatott m68k gépeket. A modell Palmer szerint Palm Pilot emulátorokat is készített.

Az ilyen feladat gyakorlati okból illik egy AI-modellhez. A kernel kódja leírja, milyen viselkedést vár a hardvertől, az emulátor pedig gyorsan megmutatja, hogy egy módosítás működik-e. Ugyanennek gyenge pontja is van. Ha az emulátor a kernel elképzelése alapján készül, mindkettő ugyanazt a hibát hordozhatja, és ezt csak valódi gép leplezné le.

## Miért sérülékeny a régi hardverek támogatása

A Sun-3 a Motorola 68020-as processzorára épült. A Sun később saját SPARC processzoraira váltott, így a Sun-3 már a Linux 1991-es megjelenésekor is régi konstrukciónak számított. Kevés működő példány maradt, és még kevesebben futtatnak rajta új kernelt.

A kernel karbantartói rendszeresen mérlegelik, hogy töröljék-e a felhasználó és tesztelő nélkül maradt platformok kódját. Egy emulátor változtat ezen, mert az automatikus tesztek minden új kernelverzión lefuthatnak.

## Mit jelent ez neked

Ha van egy Sun-3 géped, tekintsd ezt fejlesztés alatt álló munkának. A következő hasznos lépés az m68k karbantartóinak ellenőrzése és egy próba fizikai gépen.

Fejlesztőként bármilyen régi kódnál hasznát veszed a tanulságnak. Mielőtt AI-eszközre bízod a javítást, készíts olyan környezetet, ahol a program automatikusan elindítható és ellenőrizhető. Az eredményt utána a valódi célrendszeren is próbáld ki.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-Sun-3-LLM-Resurrection)
