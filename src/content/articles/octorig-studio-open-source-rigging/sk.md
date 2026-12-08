---
title: "OctoRig Studio je bezplatná sada na rigovanie postáv v Blenderi"
description: "Antonio J. Bergoños vydal lokálne open-source nástroje na animáciu tela a tváre postavené na UniRig."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, kreatívne nástroje, 3D grafika, open source]
date: 2026-12-06 06:45
---

Antonio J. Bergoños vydal OctoRig Studio, bezplatnú open-source sadu lokálnych nástrojov na riggovanie 3D postáv a tvorbu upraviteľnej animácie tela a tváre v Blenderi. BlenderNation o projekte napísal 7. decembra. Stavia na UniRig, výskumnom modeli, ktorý automaticky predpovedá kostry a váhy pre 3D postavy.

## Riggovanie v kontrolovaných krokoch

Riggovanie, teda pridanie kostry do 3D modelu a určenie, ako sa sieť hýbe s jednotlivými kosťami, patrí k najúmornejším častiam práce s postavami. OctoRig Studio rozdeľuje automatické riggovanie na fázy. Používateľ pripraví statický model GLB, nechá UniRig predpovedať kostru, skontroluje ju a až potom sa odvodia váhy. Každá úloha zaznamenáva cesty k súborom a hashe a kostru treba pred váhovaním schváliť podľa jej hashu. Je tak jasné, na ktorej verzii kostry je výsledný rig založený, a súbory sa nepomiešajú bez povšimnutia.

## Telo a tvár

Pre animáciu tela OctoRig používa explicitné mapovanie kostí, upraviteľné pózy a pomenované zapečené animačné klipy a exportuje súbory GLB a .blend. Animácie sa dajú preniesť medzi kompatibilnými rigmi, opäť cez explicitné mapovanie kostí.

Pre tvár používateľ nastaví body čeľuste a posuny shape keys a nástroje z nich vytvoria upraviteľné ovládače tváre v Blenderi. Projekt obsahuje aj nástroj na kontrolu GLB v príkazovom riadku a lokálny prehliadač v prehliadači.

## Požiadavky a stav

Všetko beží lokálne. Automatické riggovanie potrebuje samostatné prostredie UniRig s CUDA a PyTorch, v praxi teda grafickú kartu Nvidia, a checkpointy modelu si používateľ sťahuje sám. Nástroje vyžadujú Python 3.11 alebo novší a na tvorbu Blender. Profily a body tváre treba nastaviť pre každý model.

Vývojár otvorene priznáva skorý stav projektu. Podľa BlenderNation boli nástroje pre Blender zatiaľ testované len na syntetických rigoch a na skutočných postavách ešte potrebujú umeleckú kontrolu. Kto ich chce použiť v produkcii, musí rátať s ručnou kontrolou a opravou výsledkov.

Pôvodný kód vychádza pod licenciou MIT, vybrané moduly pre Blender a animáciu používajú GPL-3.0-or-later, ako je pri doplnkoch Blendera bežné. Zdrojový kód je na [GitHube](https://github.com/Octonove/octorig-studio) a existuje aj [stránka projektu](https://invokard.com/tools/octorig).

Zdroj: [BlenderNation](https://www.blendernation.com/2026/12/07/octorig-studio-an-open-source-unirig-blender-toolkit-for-body-and-facial-character-animation/), 7. decembra 2026
