---
title: "Egy kattintással külön fájlba menti a Blender-modelleket a Mesh Saver"
description: "Az ingyenes bővítmény a játékmotorok által várt, eszközönként egy fájlos szerkezetet követi."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Mérnök 3D modellen dolgozik a számítógépnél"
coverCredit: "Fotó: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-hírek, kreatív eszközök, 3D-grafika, játékfejlesztés]
date: 2026-12-05 14:45
---

A Mesh Saver egy új, ingyenes Blender-bővítmény, amely egy kattintással külön fájlba exportálja a jelenet minden hálóját, játékmotorhoz előkészítve. Don Lampito készítette, a BlenderNation 2026. december 5-én FencerDevLog bejegyzésében mutatta be. A bejegyzés szerint a játékmotorok eszközönként egy fájlt várnak, a grafikusok viszont gyakran sok eszközt építenek egyetlen .blend fájlban.

## Mit csinál

A bővítmény a 3D nézet oldalsávjában, a Mesh Saver fülön található. Ha semmi nincs kijelölve, minden látható hálót exportál. Kijelöléssel csak azokat, így gyorsan újra lehet exportálni néhány módosított eszközt. Az Include Hidden opció a rejtett és a kizárt gyűjteményekben lévő hálókat is hozzáadja.

A Mesh Saver minden objektumot a világ origójába mozgat, exportálja, majd visszateszi a helyére. A forgatás és a méretezés is visszaállítható. A felhasználói útmutató szerint a jelenet és a visszavonási előzmény nem változik. A fájlok az objektum nevét és egy utótagot kapnak, alapból `_mesh`-t, így a Crate nevű objektumból `Crate_mesh.glb` lesz.

A támogatott formátumok: GLB, glTF, FBX, OBJ, USD és STL. A modifierek alapból alkalmazódnak, az anyagok kihagyhatók, helyettesítő anyagra cserélhetők vagy exportálhatók. A gyermekhálók a szülő fájljába is kerülhetnek, a hierarchia megtartásával.

## Beépített Godot-ütközés

Figyelemre méltó a Godot-támogatás. GLB- és glTF-exportnál a bővítmény minden eszköz mellé ütközőtesttel ellátott Godot 4 jelenetfájlt is írhat. Választható befoglaló doboz, konvex burok vagy trimesh alak, valamint olyan testtípusok, mint a StaticBody3D, a RigidBody3D vagy a CharacterBody3D. A `-colonly` vagy `-convcolonly` végű, alacsony poligonszámú hálók egyedi ütközőalakként működnek. Unityhez és Unrealhez az útmutató FBX-et ajánl.

A YouTube-on egy [bemutatóvideó](https://www.youtube.com/watch?v=ns6BQ4VndRU) mutatja a munkafolyamatot.

## Elérhetőség

A Mesh Saverhez Blender 4.2 vagy újabb kell, az útmutató szerint Blender 5.1-gyel tesztelték. Windowson, macOS-en és Linuxon fut, tisztán Pythonban íródott, GNU GPL v3 licenccel. A Gumroadon ingyenes, tetszőleges összeggel támogatható. Óránként egy kis verziófájl letöltésével ellenőrzi a frissítéseket, ez kikapcsolható. A sok kelléket Blenderből játékmotorba mozgató kis csapatoknak egy ismétlődő kézi lépést spórol meg.

Forrás: [BlenderNation](https://www.blendernation.com/2026/12/05/mesh-saver-export-assets-directly-to-your-game-engine/), 2026. december 5.
