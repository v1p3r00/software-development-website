---
title: "A Minecraft Java Edition 26.4 alapértelmezetté teszi a Vulkant, és jégbarlangokat hoz"
description: "A Deep Freeze frissítéssel a Java Edition Vulkanra vált, az OpenGL tartalék marad. Érkezik egy új barlangbiom, a Frostbite nevű ellenség és a Freezing hatás."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Gamer PC világító alkatrészekkel, üveg oldallap mögött"
coverCredit: "Fotó: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-hírek, játék]
date: 2026-12-10 07:23
---

A Mojang kiadta a Minecraft: Java Edition 26.4-es, „Deep Freeze” nevű frissítését, amellyel a játék PC-s változata alapértelmezésben a Vulkan grafikus felületet használja. A minecraft.net hivatalos frissítési jegyzetei december 8-i dátumot viselnek. A renderelési változás mellett a frissítés új barlangbiomot, új ellenséges lényt, új blokkokat és egy zenei funkciót is hoz a zenegépekhez.

## Alapból Vulkan, tartaléknak OpenGL

A Java Edition sokáig OpenGL-re támaszkodott, így a váltás minden támogatott PC-n megváltoztatja, hogyan kommunikál a játék a grafikus hardverrel. „Vulkan is now the default graphics backend”, vagyis mostantól a Vulkan az alapértelmezett grafikus háttérrendszer, írja a frissítési jegyzet. Akinek a hardvere ezt nem bírja, az sem marad ki: ha a gép nem támogatja a Vulkan 1.2-t, a játék továbbra is OpenGL-re vált vissza.

A Mojang a Vulkan-út követelményein is lazított. A háttérrendszernek már nincs szüksége a dynamic rendering és a push descriptor kiterjesztésekre, ami több videokártyán és illesztőprogramon teheti lehetővé a használatát. A videobeállítások között a Graphics API „Prefer Vulkan” opciója már nem kísérleti, a „Default” pedig ugyanúgy működik, mint a „Prefer Vulkan”. A jegyzetek szerint a játék egy induláskori összeomlás után sem módosítja magától ezt a beállítást.

A megjelenésről beszámoló GamingOnLinux kiemeli, hogy az OpenGL-tartalék nem marad meg örökre, mivel a Mojang folytatja a játék korszerűsítését. A frissítési jegyzetek nem adnak dátumot a kivezetésére.

Két további technikai változás is említést érdemel. A Java alapértelmezett heap-mérete mostantól a rendszermemóriához igazodik, legfeljebb a RAM 25 százalékát használja, legfeljebb 4 GB-ig. A windowsos játékosok emellett kapnak egy új, kísérleti „Prefer DXGI Present” beállítást.

## Jégbarlangok és a Frostbite

Tartalmi oldalon a legfontosabb újdonság az Ice Caves, egy új felszíni világbeli barlangbiom, amely a hidegebb biomok alatt generálódik. Főként tömörített jégből (Packed Ice) és kalcitból áll, jégcsapok, hófoltok és jégkristályok díszítik.

A barlangokkal új ellenfél is érkezik. A Frostbite egy zombiváltozat, amely hideg biomokban jelenik meg, és közelharc, valamint Ice Ball nevű jéglövedékek dobálása között váltogat, a lövedék hátralöki a célpontot. Az új Freezing hatás lassan megfagyasztja az érintett játékosokat és lényeket, a bőrpáncél véd ellene. A zombik, a Drownedok és a Huskok immunisak a fagyásra, a bőrpáncél azt is megakadályozza, hogy Frostbite-tá vagy Strayjé alakuljanak, a Strayek pedig mostantól több hideg biomban jelennek meg.

Az új blokkok között van az Ice Crystal, az Icicle, a rálépéskor megrepedő Brittle Ice, a Packed Ice Bricks és a Snow Bricks, valamint a Calcite, a Polished Calcite és a Polished Calcite Bricks teljes készlete. Egy új Cold Sulfur Cube archetípus mozgás közben Frosted Ice-t hagy maga után.

## Zene, köd és akadálymentesség

A zenegépek lejátszási listákat kapnak. Ha közvetlenül egy zenegép fölé ládát teszel, a zenegép lejátssza a benne tárolt lemezeket, a GamingOnLinux szerint ez a sima, a csapdás és bármelyik rézláda-változattal működik. Új zenei lemez is érkezett, a Hyper Potions „Flurry” című száma.

Az új „Improved Fog” videobeállítás összemossa az égboltot a terep ködével. Alapból be van kapcsolva, kivéve a Fast grafikai előbeállításnál. A játékon belüli képernyők, például a barkácsasztal, már támogatják a billentyűzetes navigációt és a felolvasást. A Social Interactions képernyőt az „Other Players” váltotta, és érkezett egy új Player Options képernyő is. Az új nyelvek a jávai és a chavacano (Zamboanga).

## Mit jelent ez neked

Ha a videokártyád támogatja a Vulkan 1.2-t, a játék a frissítés után egyszerűen Vulkanon indul, a régebbi hardver pedig OpenGL-en keresztül működik tovább. Ha valami furcsán néz ki a frissítés után, először a videobeállítások Graphics API opcióját érdemes megnézned, szem előtt tartva, hogy a játék összeomlás után sem változtat rajta magától. Ha renderelést módosító modokat használsz, nézd meg, frissültek-e már a 26.4-hez, mielőtt egy nagy világot átállítasz. Ahogy minden nagyobb verzió előtt, most is érdemes biztonsági mentést készítened a fontos világaidról.

Forrás: [Minecraft.net](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-4), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/minecraft-java-edition-26-4-deep-freeze-is-out-with-vulkan-as-the-default-lots-of-new-content/)
