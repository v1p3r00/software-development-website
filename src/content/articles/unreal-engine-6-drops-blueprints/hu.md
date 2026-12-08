---
title: "Blueprints és Actor Gameplay Framework nélkül jön az Unreal Engine 6"
description: "Az Epic korábban fokozatos kivezetést ígért. Most már az első verzióból kihagyja őket, és AI-alapú eszközökre épít."
cover: "/images/library/lib-gaming-controller-2/cover.webp"
coverAlt: "Profi játékvezérlő elölről"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo-Switch-Pro-Controller-FL.jpg"
tags: [it-hírek, játékok, játékfejlesztés]
date: 2026-11-23 22:15
---

Az Epic Games megváltoztatta az Unreal Engine 6 terveit: a motor következő verziója a Blueprints vizuális szkriptrendszer és az Actor Gameplay Framework nélkül jelenik meg. A változásról Imran Khan írt a Game Developeren 2026. november 23-án, az Unreal Engine honlapján megjelent bejegyzés alapján.

## Mi változott

Júniusban az Epic még azt mondta, hogy a Blueprints és az Actor keretrendszer fokozatosan kivezetésre kerül, de az UE6-ban még opcióként elérhető marad. Ez a terv megszűnt. Marcus Wassmer "An update on Blueprints and the path to UE6" című bejegyzése szerint sem az UE6, sem annak korai hozzáférésű változata nem tartalmazza a Blueprintst és az Actor Gameplay Frameworköt. Az UE6-ban a játékmenetet az Epic saját programozási nyelvével, a Verse-szel és egy új hierarchikus keretrendszeren, a Scene Graphon kell felépíteni. A bejegyzés szerint az UE6 céljai az új adatmodell, a Verse-központú architektúra, a modularitás és az MI-vel való kezelhetőség.

## Az átalakítást az MI végezné

A régi és új rendszer együttélése helyett az Epic most azt várja, hogy az MI alakítja át az UE5-ös projekteket UE6-ra, akár teljesen automatikusan. A cég érvelése szerint az MI-feladatok költsége folyamatosan csökken, az átalakítás bonyolultsága viszont nagyjából változatlan. Tesztként az Epic szerint több mint 20 000 Fortnite-os Blueprintet portolt egy nagyjából 3 millió soros Verse-prototípusba, és még ellenőrzi a teljesítményt, a memóriahasználatot és az architektúrát. Az Epic szerint a változással az UE6 időben vagy akár korábban is megjelenhet, de dátumot nem ad. Az UE5 addig célzott fejlesztéseket, javításokat és támogatást kap.

## Fejlesztői reakciók

A Blueprints sok csapat munkájának központi eleme, mert a tervezők és grafikusok kódírás nélkül is építhetnek játékmenetet. A Game Developer emlékeztet, hogy a Sandfall Interactive szerint sikerjátékuk, a Clair Obscur: Expedition 33 95 százalékban Blueprintsszel készült. Chet Faliszek, a Valve egykori írója a Blueskyon azt írta, hogy a változás megnehezíti a szakterületek közötti munkát, és csapata az UE5-nél marad.

## Mit jelent

A nagy, Blueprints-alapú projekteket futtató stúdióknak komoly kérdés, hogy egyáltalán átálljanak-e az UE6-ra, és mennyire akarnak MI által generált kódra támaszkodni, amelyet aztán karban kell tartaniuk. Az Epic arra fogad, hogy az MI-eszközökkel egy tiszta szakítás olcsóbb, mint évekig fenntartani a visszafelé kompatibilitást.

Erről írt még az [Epic Games](https://www.unrealengine.com/news/an-update-on-blueprints-and-the-path-to-ue6).

Forrás: [Game Developer](https://www.gamedeveloper.com/programming/unreal-engine-6-to-remove-blueprints-and-actor-gameplay-framework-from-the-beginning), 2026. november 23.
