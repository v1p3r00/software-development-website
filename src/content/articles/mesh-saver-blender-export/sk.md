---
title: "Mesh Saver uloží každý model z Blenderu jedným klikom do vlastného súboru"
description: "Bezplatný doplnok zodpovedá štruktúre jeden súbor na asset, ktorú čakajú herné enginy."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, kreatívne nástroje, 3D grafika, vývoj hier]
date: 2026-12-05 14:45
---

Mesh Saver je nový bezplatný doplnok pre Blender, ktorý jedným kliknutím exportuje každú sieť v scéne do samostatného súboru pripraveného pre herný engine. Vytvoril ho Don Lampito a BlenderNation ho 5. decembra 2026 predstavil v príspevku od FencerDevLog. Podľa príspevku herné enginy očakávajú jeden súbor na jeden asset, kým grafici často tvoria veľa assetov v jednom súbore .blend.

## Čo robí

Doplnok je v bočnom paneli 3D zobrazenia na karte Mesh Saver. Ak nie je nič vybrané, exportuje všetky viditeľné siete. S výberom exportuje len vybrané, takže sa dá rýchlo znova exportovať pár upravených assetov. Možnosť Include Hidden pridá aj skryté siete a siete vo vylúčených kolekciách.

Mesh Saver každý objekt presunie do počiatku sveta, exportuje ho a potom ho vráti na pôvodné miesto. Obnoviť sa dá aj rotácia a mierka. Podľa používateľskej príručky sa scéna ani história vrátení nezmení. Súbory dostanú názov objektu a príponu, predvolene `_mesh`, takže z objektu Crate vznikne `Crate_mesh.glb`.

Podporované formáty sú GLB, glTF, FBX, OBJ, USD a STL. Modifikátory sa predvolene aplikujú a materiály možno vynechať, nahradiť zástupnými alebo exportovať. Detské siete možno zabaliť do súboru rodiča so zachovanou hierarchiou.

## Vstavané kolízie pre Godot

Zaujímavá je podpora Godotu. Pri exporte GLB a glTF dokáže doplnok vedľa každého assetu zapísať scénu Godot 4 s kolíznym telesom. Používateľ si vyberie obalový kváder, konvexný obal alebo trimesh a typ telesa, napríklad StaticBody3D, RigidBody3D alebo CharacterBody3D. Nízkopolygónové siete s názvom končiacim na `-colonly` alebo `-convcolonly` slúžia ako vlastné kolízne tvary. Pre Unity a Unreal príručka odporúča FBX.

Na YouTube je [ukážkové video](https://www.youtube.com/watch?v=ns6BQ4VndRU), ktoré ukazuje postup.

## Dostupnosť

Mesh Saver vyžaduje Blender 4.2 alebo novší a podľa príručky bol testovaný s Blenderom 5.1. Beží na Windows, macOS aj Linuxe, je napísaný čisto v Pythone a má licenciu GNU GPL v3. Na Gumroade je zadarmo s možnosťou zaplatiť ľubovoľnú sumu. Každú hodinu kontroluje aktualizácie stiahnutím malého súboru s verziou, čo sa dá vypnúť. Malým herným tímom, ktoré presúvajú veľa rekvizít z Blenderu do enginu, ušetrí opakovaný ručný krok.

Zdroj: [BlenderNation](https://www.blendernation.com/2026/12/05/mesh-saver-export-assets-directly-to-your-game-engine/), 5. decembra 2026
