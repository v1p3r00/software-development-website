---
title: "SmartUndo+ v Blenderi vráti zmeny len na vybraných objektoch"
description: "Doplnok funguje mimo lineárneho zásobníka krokov späť v Blenderi."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, kreatívne nástroje, 3D grafika, Blender]
date: 2026-12-06 00:45
---

Nový platený doplnok pre Blender s názvom SmartUndo+ mení spôsob, akým v tomto 3D programe funguje vrátenie zmien. Namiesto krokovania jednou spoločnou históriou samostatná skratka Ctrl+Alt+Z vráti len zmeny patriace k aktuálnemu kontextu, napríklad k vybranému objektu, k stromu uzlov pod kurzorom alebo k jednej animačnej krivke. BlenderNation vydanie zverejnil 7. decembra 2026.

## Prečo je obmedzené vrátenie užitočné

Bežné vrátenie zmien v Blenderi je lineárne. Ak umelec posunie jeden objekt, upraví materiál a potom modeluje na inej sieti, na obnovenie prvého objektu musí vrátiť všetko, čo urobil potom. SmartUndo+ to rieši samostatnými stopami. Podľa príspevku na BlenderNation skratka Ctrl+Alt+Z obmedzí vrátenie na daný kontext.

Správanie závisí od editora. V režime Edit vracia zmeny geometrie. V režime Sculpt odstráni jeden ťah. V Node Editore vráti strom uzlov pod kurzorom a sieť ostane nezmenená. V Graph Editore vráti jeden kanál F-Curve. Keď je vybraných viac objektov, vracajú sa spolu, no každý na vlastnej stope.

Doplnok nenahrádza vstavaný systém. Príspevok uvádza, že pôvodná skratka Ctrl+Z ostáva nezmenená.

## Čo sleduje

Podľa zoznamu funkcií v oznámení SmartUndo+ sleduje transformácie, modifikátory, obmedzenia, údaje objektov, shape keys, pose bones, vlastné vlastnosti, shadery, geometry nodes, compositor, animáciu, drivery a geometriu sietí. Pridáva panel histórie v bočnom paneli N, koláčové menu na Ctrl+Alt+Y a pomenované kontrolné body uložené priamo v súbore .blend, takže zostanú zachované aj po opätovnom otvorení projektu.

Má aj medzery. Simulačné cache, častice, látky, kvapaliny a grease pencil zatiaľ nesleduje. Vyžaduje Blender 5.0 alebo novší. Na YouTube je [ukážkové video](https://www.youtube.com/watch?v=o5-8mAYSyPs), ktoré ukazuje doplnok v praxi.

## Cena a dostupnosť

SmartUndo+ sa predáva na Superhive Markete s tromi licenciami: 25 dolárov pre osobné použitie, 89 dolárov pre malé štúdio a 249 dolárov pre štúdio. Príspevok napísal prispievateľ BlenderNation s prezývkou kunemann.

Pre umelcov, ktorí často pracujú na viacerých objektoch alebo nastaveniach uzlov naraz, ponúka nástroj spôsob, ako opraviť jednu chybu bez straty neskoršej práce. Ako obstojí vo veľkých scénach, ukáže až jeho používanie v ostrej produkcii.

Zdroj: [BlenderNation](https://www.blendernation.com/2026/12/07/smartundo-undo-only-whats-selected/), 7. decembra 2026
