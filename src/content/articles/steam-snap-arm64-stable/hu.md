---
title: "Stabil csatornára került az Arm64-es Steam Snap"
description: "Az x86-os Steam-klienst a FEX emulátorral futtatja."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, játékok, disztribúciók]
date: 2026-06-02 23:15
---

A Canonical Arm64-es gépekre készült Steam Snapje elérte a stabil csatornát. Az OMG! Ubuntu 2026. június 2-án arról írt, hogy a januárban bejelentett csomaggal az Arm-alapú linuxos gépek tulajdonosai egyetlen paranccsal telepíthetik és futtathatják a Steamet.

## Hogyan működik

A Valve nem kínál natív linuxos klienst Arm processzorokra a weboldalán. A Canonical Snapje ezt úgy kerüli meg, hogy a Steam szokásos x86-os változatát a FEX-en, egy x86-os kódot Arm processzorokra fordító emulátoron keresztül futtatja. A Steamen vásárolt játékok is többnyire x86-os programok, így ugyanazon a fordítórétegen futnak. Az OMG! Ubuntu megjegyzi, hogy a Valve áprilisban csendben elkezdett linuxos Arm buildeket kiadni a Steamből, de ezekre a fő weboldala nem hivatkozik.

## Új beállítások

A stabil kiadás elérhetővé teszi a FEX beállításait, köztük a „thunking” kapcsolóit. A thunking bizonyos könyvtárhívásokat, például grafikai hívásokat, emuláció helyett natív Arm kódhoz továbbít, ami javíthatja a teljesítményt. Alapértelmezetten ki van kapcsolva. A Canonical részéről Mitchell Augustin szerint hatása erősen függ a játéktól és a platformtól, és a Canonical házon belül DGX Spark és Snapdragon X Elite eszközökön tesztelte.

## Tesztelt hardver és teljesítmény

A Canonical az NVIDIA DGX Sparkon, a Radxa Orion O6 lapon és a Lenovo ThinkPad X13s-en tesztelte a Snapet. Sok népszerű játéknál stabil teljesítményről számol be. Az OMG! Ubuntu óv a csodavárástól, különösen régebbi vagy alacsony fogyasztású Arm eszközökön, például egylapos számítógépeken. Nem minden játék és platform fut majd simán vagy megbízhatóan.

A stabil csatorna rendszeresen frissül. Aki hamarabb akar újabb buildeket, átválthat az edge vagy a release candidate csatornára, a stabilitás rovására.

## Telepítés

A felhasználók az App Centerben a „Steam” keresésével vagy a `sudo snap install steam` paranccsal telepíthetik, majd bejelentkezhetnek és letölthetik a játékokat, mint bármely más PC-n. A Canonical a Snapet nem hivatalos, legjobb szándékú projektnek nevezi, amelyet a Canonical tart karban, nem a Valve. A hibák a projekt GitHub-oldalán jelenthetők.

## Miért fontos

Az Arm processzorok egyre inkább megjelennek a laptopokban és asztali gépekben, a Qualcomm Snapdragon X chipjeitől az NVIDIA saját Arm platformjaiig. A játék a Linux on Arm egyik gyenge pontja volt, mert szinte minden PC-s játék x86-ra készül. Egy működő Steam-csomag az első lépés afelé, hogy ezek a gépek játékra is használhatók legyenek, a Valve saját Arm buildjei pedig szélesebb támogatást ígérhetnek.

A Canonical [bejelentése](https://discourse.ubuntu.com/t/canonical-s-steam-snap-is-now-stable-on-arm64/83664) további részleteket tartalmaz.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/steam-arm64-snap-stable), 2026. június 2.
