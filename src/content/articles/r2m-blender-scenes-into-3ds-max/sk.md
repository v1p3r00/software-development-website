---
title: "R2M importuje scény z Blenderu do 3ds Max"
description: "Plugin od Panoptikonu podporuje 3ds Max 2021 až 2027 a stojí 9 eur mesačne alebo 99 eur natrvalo."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, kreatívne nástroje, 3D grafika, aplikácie]
date: 2026-12-04 08:15
---

Importér scén R2M od firmy Panoptikon pre Autodesk 3ds Max teraz priamo načíta súbory .blend z Blenderu. Nástroj vznikol na prenos modelov z Rhina do Maxu a teraz umožňuje presunúť do Maxu aj scény z Blenderu vrátane procedurálnej geometrie, bez ručného exportu. Podporu Blenderu otestoval 4. decembra 2026 Digital Production v článku s podpisom Bela Beier.

## Čo sa prenesie

Siete prídu do Maxu ako Editable Poly alebo Editable Mesh s normálami a UV. Krivky a text sa premenia na siete. Kolekcie z Blenderu sa stanú vnorenými vrstvami v Maxe a prepojené duplikáty a inštancie kolekcií môžu zostať inštanciami alebo sa zlúčiť do jedného objektu. Kamery si zachovajú záber a rozmery sa prevedú na systémové jednotky Maxu. Skripty vložené v súbore .blend zostanú neaktívne.

Materiály postavené na Principled BSDF s obrazovými textúrami sa preložia na V-Ray, Corona alebo materiál Physical v Maxe. Objekty s viacerými materiálmi dostanú materiál Multi/Sub-Object a zabalené obrázky sa uložia do priečinka textures vedľa scény.

Svetlá sa neprenášajú. Podľa Digital Production zostanú svetlá vzadu, takže treba počítať s časom na nové nasvietenie záberu.

## Geometry Nodes a modifikátory

V automatickom režime R2M vyhodnotí scénu pomocou lokálnej inštalácie Blenderu, takže výsledok modifikátorov a Geometry Nodes sa zapečie. Používateľ môže zvoliť nastavenia pre render alebo viewport, prípadne vyhodnotenie vypnúť. Vstavaná čítačka, ktorá funguje bez Blenderu, vynecháva modifikátory, Geometry Nodes, krivky, text a dáta prepojené z iných súborov .blend.

## Opätovná synchronizácia a živé prepojenie

Funkcia re-sync nahradí len zmenenú geometriu na existujúcich objektoch v Maxe. Materiály, modifikátory, transformácie, nastavenia renderera a odkazy vytvorené v Maxe, napríklad plochy rozmiestnenia Forest Pack, zostanú zachované. Jeden háčik: Rhino dáva každému objektu trvalé ID, Blender však objekty rozlišuje podľa mena. Premenovanie objektu v Blenderi sa preto javí ako zmazanie a nový objekt.

Živé prepojenie umožňuje Maxu sledovať posuny, otočenia a zmeny mierky v Blenderi ešte pred uložením súboru. V testoch Digital Production na malých scénach trvali transformácie asi desatinu sekundy, úpravy geometrie sekundy. Renderovacie uzly môžu hotovú scénu otvoriť a vyrenderovať bez obsadenia licencie.

## Verzie a cena

R2M bol testovaný s Blenderom 3.6 a 5.2 a podporuje 3ds Max 2021 až 2027 vo Windows 10 a 11. Komprimované súbory .blend, predvolené v Blenderi 5.2, vyžadujú pri vstavanej ceste Max 2024 alebo novší. Testovaný build bol 0.5.55.

Licencia na jedno miesto stojí 9 eur mesačne, 29 eur ročne alebo 99 eur ako trvalá licencia, bez DPH a vrátane aktualizácií. 14 dňová skúšobná verzia so všetkými funkciami nevyžaduje platobnú kartu.

Zdroj: [Digital Production](https://digitalproduction.com/2026/12/04/r2m-blender-to-3ds-max/), 4. decembra 2026
