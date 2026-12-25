---
title: "A Carol of the Bellst játssza a motorjaival egy Bambu Lab P2S 3D-nyomtató"
description: "A Mostly Automated ingyenes szkriptje a nyomtatás végén, pusztán G-kóddal szólaltatja meg a dalt. Egyetlen típuson működik, szigorú biztonsági korlátokkal."
cover: "/images/library/lib-3dp-printer/cover.webp"
coverAlt: "Működő 3D nyomtató egy hackerkongresszuson"
coverCredit: "Fotó: Leonhard Lenz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:3D_printer_at_35c3_01.jpg"
tags: [it-hírek, maker, 3d-printing]
date: 2026-12-25 07:02
image: /articles/3d-printer-holiday-music-bambu/share-hu.jpg
---

Hangszert csinált egy Bambu Lab P2S 3D-nyomtatóból a Mostly Automated nevű YouTube-csatorna készítője. Egy ingyenes szkript a nyomtatófej mozgatásával játszatja el a géppel a Carol of the Bells című karácsonyi dalt, a hangot pedig a motorok adják. A projektet december 24-én a Hackaday mutatta be.

A nyomtató firmware-éhez nem kell hozzányúlni. Az egész csak G-kód, vagyis az a mozgási utasításlista, amelyet minden 3D-nyomtató követ.

https://www.youtube.com/watch?v=W9RoavRJZ70

## Hogyan lesz a mozgásból hang

A léptetőmotor zúgásának magassága a sebességétől függ. A Hackaday leírása szerint minden hang a nyomtatófej egy-egy mozdulata, a magasságát pedig a sebesség adja meg. Minél gyorsabb a fej, annál magasabb a hang.

A projekt dokumentációjában a képlet is szerepel: minden hertzhez 0,2 milliméter per másodperc tartozik. A 440 hertzes A hanghoz így 88 milliméter per másodperces mozgás kell. Az érték a hajtás alkatrészeiből számolt adat, valódi P2S-en még nem mérték le.

A Hackaday szerint a magas és a mély hangokhoz eltérő gyorsítás kellett. A videóhoz a felvételt megtisztították és összekeverték, hogy kellemesebb legyen, az asztalodon álló nyomtató tehát nyersebben fog szólni.

## A dal a nyomtatás után indul

A zene egy szokásos nyomtatási feladat végére kerül. Csak akkor kezdődik, amikor a Bambu saját záró utasításai már elvágták a filamentet, kikapcsolták a fűtést és leengedték az asztalt.

- A dallam önmagában 84 másodperc
- A négyszólamú változat, amelyben a szólamok egymás után szólalnak meg, 5 perc 45 másodperc, plusz a pozicionálás
- Az elején négy koppanás hallható, a zene az első után 2,4 másodperccel indul
- A szkript összesen 16 szólamot ír le

A Carol of the Bells Leontovych 1916-os műve, és közkincs. Ez az egyetlen dal a csomagban, sajátot nem tudsz betölteni.

## Szigorú biztonsági korlátok

A szkript csak a 0,4 mm-es fúvókával szerelt P2S-t támogatja. A fej kis területen marad, és sosem lépi túl a 200 milliméter per másodpercet. Ha a kinyomtatott tárgy 20 milliméternél magasabb, a dal kimarad.

A program a saját kimenetét is ellenőrzi, és leáll, ha nem ismeri fel a Bambu záró utasításait. Azt viszont nem látja, ha valami az asztalon maradt, és azt sem veszi észre, ha a fej elvesztette a pozícióját. A készítő arra kér, hogy maradj a szobában, tartsd távol a kezed, és készülj fel a gép leállítására.

A tesztelés egyelőre szűk körű. Mind a 16 szólamot egyetlen nyomtatón, más módszerrel játszották le, a dallam pedig december 21-én egyszer szólt nyomtatás végéről indítva. A projektnek nincs köze a Bambu Labhoz, és garancia sincs rá.

## Régi hobbi

A nyomtatós zenélés nem új ötlet. A Hackaday 2020-ban egy hackathonon született megoldásról írt, amely több 3D-nyomtatót kötött össze, és MIDI-vel vezérelte őket. Egy gép legfeljebb három hangot adott ki egyszerre, tengelyenként egyet, így több géppel teltebb akkordok szóltak.

## Mit jelent ez neked

Ha van P2S-ed, és kiismered magad a Bambu Studióban, az ünnepek alatt kipróbálhatod. Készíts külön nyomtatóprofilt a dalhoz, hogy a megszokott beállításaid érintetlenek maradjanak, és minden nyomtatás előtt futtasd le a kész fájlon a projekt ellenőrző parancsát. Nyomtató nélkül is meghallgathatod a dallamot, mert a szkript hangfájlt is tud készíteni a számítógépeden.

Más típuson ne indítsd el a fájlt, mert a pozíciók csak a P2S-hez vannak beállítva.

Források: [Hackaday](https://hackaday.com/2026/12/24/3d-printer-music-just-in-time-for-the-holidays/), [GitHub](https://github.com/Mostly-Automated/printer-music), [Hackaday](https://hackaday.com/2020/01/19/play-that-funky-3d-printer/)
