---
title: "Sugárkövetett globális megvilágítást és tükröződéseket ad az Elden Ring PC Remaster mod, de csak offline játékhoz"
description: "A fromsoftserve DirectX 12 modja RTGI-vel, sugárkövetett tükröződésekkel és árnyékokkal építi újra az Elden Ring fényeit. Az Easy Anti-Cheatet ki kell kapcsolni."
cover: "/images/library/lib-modding-case/cover.webp"
coverAlt: "Két casemodder egyedi számítógépet épít egy kiállításon"
coverCredit: "Fotó: D-Kuru / Wikimedia Commons, CC BY-SA 3.0 at"
coverSource: "https://commons.wikimedia.org/wiki/File:Case_modding-case_modders_-_gamescom_2009_PNr%C2%B00146.JPG"
tags: [it-hírek, modding, játék]
date: 2026-12-10 07:10
---

Új mod érkezett az Elden Ring PC-s változatához, amely sugárkövetett globális megvilágítással, sugárkövetett tükröződésekkel és egy sor további renderelési fejlesztéssel alakítja át a játék fényeit. Az Elden Ring PC Remaster modot fromsoftserve készítette, aki korábban egy Bloodborne remaster projekten is dolgozott. A mod december 8-án került fel a Nexus Modsra 0.25-ös verzióként, a DSOGaming és a TweakTown még aznap beszámolt róla.

## Mit változtat a mod

Az Elden Ringben már van a FromSoftware saját sugárkövetési opciója, a TweakTown szerint azonban a teljesítményigénye miatt a legtöbb játékos kikapcsolva hagyta. fromsoftserve modja más utat választ. Önálló DirectX 12 modként a játék shadereit módosítja, az oldala szerint "No ReShade, no Mod Engine, and no regulation.bin edits required", vagyis nem kell hozzá ReShade, Mod Engine, és a regulation.bin fájlt sem kell szerkeszteni.

Az opcionális sugárkövetési funkciókhoz DirectX Raytracing 1.1-et vagy újabbat támogató GPU kell, és a játék saját Ray Tracing beállítását is be kell kapcsolni. Ezek:

- Teljes felbontású, sugárkövetett ambient occlusion, amely a játék fél felbontású változatát váltja, a kameramozgást figyelembe vevő zajszűrővel a szellemképek csökkentésére.
- Sugárkövetett globális megvilágítás többszörös pattanású indirekt szórt fénnyel.
- Sugárkövetett tükröződések a fényes felületeken és a vízen.
- Sugárkövetett napárnyékok, amelyek menet közben ki-be kapcsolhatók, kikapcsolva raszteres árnyékokra váltanak.

Akinek nincs sugárkövetésre képes hardvere, az is kap fejlesztéseket. Ilyen a képtér- és próbarács-alapú hibrid globális megvilágítás, az eredeti SSAO-t leváltó, nagyobb sugarú ambient occlusion shader, a nagyobb felbontású helyi fényárnyékok, valamint egy olyan korlát eltávolítása, amely visszafogta a fénycsillanásokat, így a páncélok és fémek élesebbnek hatnak. A parallax occlusion mapping mélységet ad a téglának és a kőnek, 33 előre hangolt felülettel és egy játékon belüli Material Studióval. Egy memóriában dolgozó patcher csökkenti a textúrák hirtelen felbukkanását és növeli a látótávolságot anélkül, hogy a játék fájljaihoz nyúlna. A TweakTown a hajladozó fű, fák, ellenfelek és NPC-k mozgásvektor-javításait is felsorolja.

NVIDIA RTX kártyákon a mod DLSS-t és DLAA-t is kínál, alapból kikapcsolva. A beállítások a Home billentyűvel megnyitható menüben, élőben állíthatók. A TweakTown szerint a mod "works flawlessly out of the box on AMD, Intel, and NVIDIA silicon", vagyis mindhárom gyártó hardverén azonnal hibátlanul működik. A mod oldala minimumként AMD RX 500-as, Intel Arc vagy Xe, illetve NVIDIA GTX 10-es sorozatú GPU-t ad meg. Teljesítményadatokat sem a mod oldala, sem a beszámolók nem közölnek.

## Csak offline

A legfontosabb korlát az online játék. A mod saját DirectX 12 proxy DLL-eket használ, az oldala nagybetűkkel figyelmeztet, hogy "OFFLINE USE ONLY", azaz csak offline használható. Az Easy Anti-Cheatet egy offline indítóval ki kell kapcsolni, így a mod co-opban és PvP-ben nem használható. A meglévő ReShade-et vagy más d3d12.dll és dxgi.dll proxykat előbb el kell távolítani.

A Nexus Mods oldalon a mod MI-vel segítettként van megjelölve. A szerző azt írja, hogy a mögöttes shaderszerkesztést a Claude végezte, az effektek kiválasztása és beépítése viszont a saját munkája. A mod engedélyei tiltják az újrafeltöltést és a más játékokra való átalakítást engedély nélkül.

## Mit jelent ez neked

Ha PC-n főleg egyedül játszol az Elden Ringgel, ez a mod mélyebben alakítja át a játék kinézetét, mint egy ReShade-beállítás, és a sugárkövetési opciók nélkül sokféle GPU-n futhat. Cserébe amíg telepítve van, le kell mondanod az online funkciókról, mert az Easy Anti-Cheatnek kikapcsolva kell maradnia. A 0.25-ös verzió korai kiadás, így változásokra számíthatsz. Mielőtt a sugárkövetési beállítások mellett döntesz, teszteld a teljesítményt a saját gépeden, mert mérési eredmények még nem jelentek meg.

Forrás: [DSOGaming](https://www.dsogaming.com/mods/elden-ring-just-got-a-pc-remaster-mod-featuring-rtgi-and-ray-traced-reflections/), [Nexus Mods](https://www.nexusmods.com/eldenring/mods/11906), [TweakTown](https://www.tweaktown.com/news/115172/elden-ring-gets-a-proper-ray-tracing-overhaul-with-a-new-community-made-graphics-mod/index.html)
