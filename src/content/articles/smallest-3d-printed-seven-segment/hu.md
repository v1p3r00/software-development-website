---
title: "Apró, 3D nyomtatott mechanikus hétszegmenses számjegy készült egyetlen léptetőmotorral"
description: "Két nyomtatott bütyköstárcsa-sor tolja ki a narancssárga szegmenseket a fekete előlapból. A tervfájlok a tesztek befejezése után érkeznek."
cover: "/images/library/lib-maker-arduino-2/cover.webp"
coverAlt: "Próbapanelhez kötött Arduino lap"
coverCredit: "Fotó: Valerio Bozzolan / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Linux_Day_Ivrea_2021_-_talk_FabLab_Arduino_sensore_qualit%C3%A0_aria.jpg"
tags: [it-hírek, maker, 3d-printing, electronics]
date: 2026-12-22 07:00
image: /articles/smallest-3d-printed-seven-segment/share-hu.jpg
---

Olyan mechanikus hétszegmenses számjegyet épített egy sjm4306 néven ismert barkácsoló, amelynek a teljes mozgó szerkezete 3D nyomtatóval készült. A projektet december 21-én mutatta be a Hackaday, amely szerint ez a legkisebb ilyen darab, amellyel eddig találkoztak. A 0-tól 9-ig terjedő számokat egy fekete előlap mögül kicsúszó narancssárga szegmensek rajzolják ki, és mindent egyetlen léptetőmotor mozgat.

## Így működik

Az előlap mögött két oszlopban bütyköstárcsák ülnek, amelyeket egy fogaskerékpár köt össze. Ahogy a motor forgatja őket, az egyes tárcsák alakja dönti el, hogy a hozzájuk tartozó szegmens előrejön vagy visszahúzódik. A számjegyek kötött sorrendben követik egymást.

A kiinduló helyzetet egy mágnes és egy Hall-érzékelő segítségével találja meg a szerkezet: az érzékelő észleli, amikor a mágnes elhalad előtte. A tárcsák és a fogaskerekek is nyomtatottak. A motort viszont hagyományos M3-as fémcsavarok tartják, mert a nyomtatottak elnyíródhatnának.

A Hackaday.io projektoldala szerint a cél egy 2 hüvelyknél, vagyis körülbelül 5 centiméternél nem sokkal magasabb számjegy, amely szokásos 0,4 mm-es fúvókával és kevés filamentből kinyomtatható. Végleges méreteket az oldal még nem közöl.

[Az sjm4306 videója a mechanikus számjegyről](https://www.youtube.com/watch?v=cxRs64RwKb0)

## A súrlódás volt a fő gond

A kis szerkezeteknél nagyobb baj a súrlódás, és ez itt is így volt. Az első változatban a szegmensek nyomtatott síneken futottak. A szerkezetet nehéz volt forgatni, és a tengelyek eltörhettek volna. A sínek többségét ezért szabadon mozgó, bepattintható karok váltották fel.

A projektnapló nyíltan ír a gyenge pontokról. A bepattintható karok kiszereléskor meglazulnak, a középső vonal, a G szegmens pedig időnként elakadt. Ezt egy áttervezett tárcsa oldotta meg, amely a napló szerint a motorral együtt is működik. Az utolsó bejegyzéskor az érzékelő tesztje még a megrendelt mágnesekre várt.

## Mire jó egy mechanikus kijelző

A LED-es számjegy folyamatosan fogyaszt, amíg világít, és erős fényben nehezen olvasható. A mechanikus számjegy úgy látszik, mint a papírra nyomtatott szöveg, és csak váltáskor igényel energiát. Cserébe nagyobb, hangosabb és bonyolultabb, ezért ritkán fér el kis eszközökben.

A Hackaday hozzászólói asztali órába képzelték el. Egyikük megjegyezte, hogy egy e-ink kijelző még kevesebbet fogyasztana.

## Mit jelent ez neked

A fájlok még nem tölthetők le. A hozzászólásokban sjm4306 azt írta, hogy készül az Arduinós tesztprogram, a fájlok pedig egy-két héten belül jöhetnek, ha nem kell nagyobb változtatás. Több számjegy együttes vezérléséhez programkönyvtár is tervben van.

Ha építenél egyet, kövesd a Hackaday.io oldalát, és várd meg a kipróbált változatot. Addig is érdemes elolvasnod a naplót, mert gyakorlati tapasztalatokat ad a súrlódásról, a tűrésekről és a kis méretű bepattintható alkatrészekről.

Forrás: [Hackaday](https://hackaday.com/2026/12/21/building-the-smallest-3d-printed-seven-segment-display/), [Hackaday.io](https://hackaday.io/project/207671-smallest-3d-printed-mechanical-seven-segment-digit)
