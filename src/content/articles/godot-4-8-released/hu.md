---
title: "Megjelent a Godot 4.8: beépített 3D nyomvonalak, VRAM-takarékos textúrastreamelés és Apple Vision Pro támogatás"
description: "A nyílt forráskódú Godot motor 4.8-as kiadása Trail3D node-ot, kísérleti textúrastreamelést VRAM-kerettel, lebegtethető szerkesztőnézeteket és visionOS XR-t hoz."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Két monitor, billentyűzet és egér egy gamer szoba asztalán"
coverCredit: "Fotó: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-hírek, játékok, godot, open-source]
date: 2026-12-12 07:25
image: /articles/godot-4-8-released/share-hu.jpg
---

A Godot Engine projekt kiadta a Godot 4.8-at, az ingyenes, nyílt forráskódú játékmotor új verzióját, amely beépített 3D nyomvonal-effekteket, a videomemória-használatot csökkentő kísérleti textúrastreamelést, valamint rengeteg szerkesztő-, renderelési és platformfejlesztést hoz. A GamingOnLinux december 11-én, pénteken számolt be a kiadásról, és úgy fogalmazott, hogy ez „ismét egy nagy kiadása a nyílt forráskódú, többplatformos játékmotornak” (another big release of the open source and cross-platform game engine). A hivatalos kiadási oldal az új Android SDK-kezelőtől az Apple Vision Pro támogatásáig sorolja az újdonságokat.

## Nyomvonalak és textúrastreamelés

A 3D-s fejlesztők számára két újítás emelkedik ki. Az új Trail3D node beépített megoldást ad olyan effektekhez, mint a kardsuhintás, a rakéták csóvája vagy a gumiabroncsok nyoma. Eddig ezeket a fejlesztőknek maguknak kellett megírniuk, vagy kiegészítőkre kellett támaszkodniuk.

A másik a textúrastreamelés, amelyet a Godot csapata textúra mip-szint streamelésnek nevez. Kísérleti funkció, és a Forward+ és a Mobile renderelőben működik. A motor nem tölt be minden textúrát azonnal teljes részletességgel, hanem a finomabb részleteket csak akkor, amikor szükség van rájuk, a fejlesztők pedig videomemória-keretet állíthatnak be a streamelt textúráknak. Nagy pályás játékoknál vagy kevés VRAM-mal rendelkező videokártyákon ez döntheti el, hogy egy jelenet belefér-e a memóriába, vagy akadozni kezd.

A renderelés ezen felül képernyőtéri kontaktárnyékokat kap az irányított fényekhez a Forward+ módban, a Compatibility renderelő pedig decal-támogatást, így a decalok a webes exportokban is elérhetők.

## Változások a szerkesztőben

A 2D, 3D és Script főképernyők mostantól dokkokként viselkednek, így külön ablakba lebegtethetők vagy bezárhatók. Játéktesztelés közben a támogatott 2D node-ok közvetlenül a Game nézetben mozgathatók és átméretezhetők.

A felhasználói felület témái mostantól hangot is lejátszhatnak például gombnyomásnál vagy fülváltásnál. A VisualShader node-csoportokkal a shadergráf részei újrahasználható blokkokba szervezhetők. A szkriptelés kísérleti GDScript-szimbólumátnevezést és egy közelítő szövegegyezést kereső FuzzySearch API-t kap, a Quick Open találati sorrendje pedig javult.

A teljesítményoldalon gyorsabb lett a node-ok eltávolítása a jelenetfából. A Godot mérésében 16 000 node eltávolítása az új módszerrel 14 ezredmásodpercig tartott a korábbi nagyjából 3,1 másodperc helyett, ha a gyerekelemeket hátulról előre veszik ki, és közben olvassák a fát.

## Platformok és bevitel

Egyszerűbb lett az Android-export. A szerkesztő új Android SDK-kezelője le tudja tölteni és be tudja állítani az Android és Java SDK-kat, és szükség esetén létrehozza a Gradle build mappát. Androidon és iOS-en az AccessKit révén megérkezett a mobilos képernyőolvasó-támogatás.

Az XR terén a Godot 4.8 natív, immerzív alkalmazásokat tud készíteni az Apple Vision Pro-ra a Mobile renderelővel, és támogatja az XREAL Aurát, valamint az OpenXR Spatial Containereket. Egy kísérleti API több érintést is be tud olvasni az olyan kontrollereken, mint a DualShock 4 és a DualSense, a támogatott giroszkópok pedig automatikusan kalibrálódnak, ha a mozgásbevitel be van kapcsolva.

Linuxon az önálló játékokban alapértelmezetten az Alt+Enter kapcsolja a teljes képernyőt, ezt a fejlesztők módosíthatják vagy kikapcsolhatják. A webes szerkesztő teljesítményprofilozást, élő jelenetszerkesztést és a futó játékok jelenetfájának vizsgálatát kapta. A C#-projektekhez mostantól legalább .NET 10 SDK kell, és használhatók a C# 14 funkciói.

## Mit jelent ez neked

Független stúdióknak és hobbifejlesztőknek a 4.8 több okot is megszüntet arra, hogy külső bővítményekhez nyúljanak, főleg a nyomvonalak és az Android-beállítás terén. A textúrastreamelés még kísérleti, ezért alaposan teszteld, mielőtt egy kiadott játékban építesz rá. Ha C#-ot használsz, frissítés előtt tervezd meg az átállást a .NET 10-re. A projekt szerint a Godot „az adományaitok révén létezhet” (is made possible by your donations), és a felhasználókat a Development Fundhoz irányítja.

Forrás: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/godot-4-8-is-out-with-built-in-3d-trails-and-texture-streaming-to-save-vram/), [Godot Engine](https://godotengine.org/releases/4.8/)
