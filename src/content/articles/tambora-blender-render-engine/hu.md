---
title: "Játékokból ismert sugárkövetéssel gyorsítja a Blendert az ingyenes Tambora"
description: "A kísérleti bővítmény a fejlesztő tesztjeiben akár 5,6-szor gyorsabban készített állóképet a Cyclesnél. Animációnál ennek a minőség az ára."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Mérnök 3D modellen dolgozik a számítógépnél"
coverCredit: "Fotó: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-hírek, 3d-graphics, open-source]
date: 2027-01-01 07:02
image: /articles/tambora-blender-render-engine/share-hu.jpg
---

Megjelent a Tambora 0.1.0, egy ingyenes és nyílt forráskódú renderelőmotor a Blender 5.3-hoz. A független fejlesztő, ZDisket a videójátékokból ismert sugárkövetési módszerekkel gyorsítja az animációk készítését, és valós idejű, sugárkövetett előnézetet is ad. A Wccftech 2026. december 31-én írt róla.

A fejlesztő Nvidia GeForce RTX 5090 kártyán végzett tesztjeiben az állóképek akár 5,6-szor gyorsabban készültek el, mint a Blender saját sugárkövető motorjával, a Cyclesszel. Független mérés még nincs.

## Kevesebb sugár, több zajszűrés

A Cycles azt számolja ki, hogyan halad a fény a jelenetben. Minden képponthoz sok sugarat küld, és a kép minden mintával tisztább lesz. Ez pontos, de lassú.

A játékoknak néhány ezredmásodpercük van egy képkockára, ezért csak pár sugarat használnak. Az eredmény szemcsés, és egy zajszűrő program tisztítja meg. A Tambora hasonlóan dolgozik. A Fast Animation mód képpontonként 8 mintát használ, a Quality jellemzően legfeljebb 32-t. Ezután az Intel Open Image Denoise 3 távolítja el a szemcséket.

A motor célja az, hogy a kép jól nézzen ki. Nem akar pontosan egyezni a Cycles eredményével, és például az üvegen áthaladó fényt leegyszerűsíti.

## Mit mondanak a számok

A Wccftech ezeket az eredményeket közli a fejlesztő tesztjeiből:

- **Előnézet:** 36 képkocka másodpercenként a Barbershop bemutatójelenetben, felskálázással.
- **Animáció:** 624 Full HD előnézeti képkocka 33 másodperc alatt.
- **Egy perc a Barbershopból:** becslés szerint 13 perc, a Cyclesben 12,4 óra.

Az utolsó összehasonlítást óvatosan kezeld. A két motor eltérő minőségi beállításokkal futott, és a Tambora elveszít néhány finom részletet. Az idő ráadásul becslés.

Más körülmények között kisebb az előny. Ha be van kapcsolva a Blender Persistent Data beállítása, amely két kép között is a memóriában tartja a jelenetet, állóképnél 3,5-szeresre csökken a különbség. A hét tesztelt jelenetből kettőben a Cycles volt a gyorsabb.

## Hardver és korlátok

A Tambora Windows 10-en, Windows 11-en és Linuxon fut. A Vulkan nyílt grafikus szabványra épül, ezért nincs az Nvidiához kötve. A projekt Nvidia RTX, AMD Radeon RX 6000 és újabb, valamint Intel Arc kártyákat sorol fel. Eddig csak Nvidia kártyán próbálták ki. A régebbi kártyák egy egyszerűbb, sugárkövetés nélküli módot használhatnak.

A projekt oldala figyelmeztet, hogy ebben a változatban lesznek hibák. Szemcse maradhat a ködben, a vékony krómrészeken és a csak ablakon át megvilágított szobákban. Az Open Shading Language nem támogatott.

A kód a Claude Code AI-eszközzel készült, ezt a projekt nyíltan közli. GPL 3.0 vagy újabb licenc alatt érhető el, néhány beépített résznek saját licence van. Az elkészült képek a felhasználóéi.

## Mit jelent ez a vállalkozásodnak

A renderelési idő pénzbe kerül, akár áramként és hardverként, akár egy renderfarm számlájaként. Ha termékvideót vagy építészeti bejárást készítesz, egy gyors motor jól jöhet a vázlatokhoz és a jóváhagyáshoz.

- **Először előnézetre használd.** A mozgást és a kameramunkát megmutathatod az ügyfélnek a Tamborával, a végleges változatot pedig Cyclesben rendereld.
- **Próbáld ki a saját jeleneteiden.** Az üveg, a köd és a sötét belső tér a gyenge pont, ezeket hasonlítsd össze egymás mellett.
- **Legyen másolatod a projektről.** Ne telepíts 0.1-es verziót arra a gépre, amelyen másnap le kell adnod valamit.
- **Nézd meg a kártyádat.** AMD vagy Intel grafikával az első tesztelők közé tartozol majd.

Forrás: [Wccftech](https://wccftech.com/new-open-source-blender-render-engine-tambora-uses-gaming-optimized-ray-tracing-slashes-animation-rendering-times-from-hours-to-minutes/), [Tambora a GitHubon](https://github.com/ZDisket/Tambora)
