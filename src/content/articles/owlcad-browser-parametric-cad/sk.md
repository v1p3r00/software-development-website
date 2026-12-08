---
title: "OwlCAD prináša parametrický CAD pre 3D tlač do prehliadača"
description: "Beta od Spare Matter nepotrebuje inštaláciu ani účet."
cover: "/images/library/lib-3dp-printer-2/cover.webp"
coverAlt: "Stolová 3D tlačiareň v knižničnej dielni"
coverCredit: "Foto: John Abella / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Delaware_Libraries_Ultimaker_3D_Printer_Build-02.jpg"
tags: [it-správy, maker, 3D tlač, aplikácie]
date: 2026-09-30 12:15
---

Spare Matter Corp vydala OwlCAD, parametrický CAD nástroj pre 3D tlač, ktorý beží celý v prehliadači. Nevyžaduje inštaláciu ani účet, celý editor je zadarmo a platený plán Pro pridáva funkcie navrhovania s umelou inteligenciou a server MCP pre AI agentov. VoxelMatters o spustení bety informoval 30. septembra 2026.

## Bezplatný editor v prehliadači

OwlCAD spracúva modely lokálne v počítači používateľa, nie na serveri. Editor obsahuje náčrty s väzbami, vysunutie, rotáciu, ťahanie a loft, zaoblenia a skosenia, zostavy s väzbami a kusovníkmi, ako aj premenné a vzorce. Ponúka aj 33 generátorov bežných dielov, ako sú ozubené kolesá, závity, pánty, krabičky a zásobníky Gridfinity.

Pre tlač ponúka predvoľby lícovania, kontrolu previsov, tenkých stien a vodotesnosti, profily tlačiarní, automatickú orientáciu a odhad hmotnosti a ceny. Importuje súbory STL, 3MF, OBJ, STEP, DXF, SVG a OpenSCAD, pričom OpenSCAD sa otvára ako upraviteľný strom. Exportovať sa dá do STL, 3MF, OBJ, GLB, STEP, DXF a SVG. Všetky formáty exportu sú zadarmo a používatelia môžu predávať výtlačky aj súbory bez licenčných poplatkov.

## AI, ktorá nechá model upraviteľný

Plán Pro stojí 12 dolárov mesačne alebo 120 dolárov ročne. Jeho režim AI vracia parametrický strom uzlov zo základných telies, booleovských operácií a transformácií, takže rozmery zostávajú upraviteľné a zmeny sa dajú vrátiť. Úpravy cez funkciu Modify with AI sa pridávajú do histórie modelu a nezapečú sa do geometrie. K dispozícii je aj generovanie sochárskej siete jedným klikom.

Podľa firmy sieť si pamätá, ako niečo vyzerá, kým parametrický model si pamätá, ako vznikol.

## Server MCP pre agentov

Používatelia Pro dostanú aj hostovaný server MCP s 29 nástrojmi. Funguje s Claude Code, Claude Desktop, Cursorom alebo akýmkoľvek klientom HTTP MCP a nespotrebúva AI kredity. Limity sú 2000 volaní na token denne, 100 nových projektov na účet denne a export do 8 MB alebo 200 000 trojuholníkov. Dokumentácia upozorňuje, že uhly sú v stupňoch, takže model uložený v radiánoch sa zobrazí takmer bez otočenia a bez jasného varovania.

V ukážke Gemini 3.6 Flash vytvoril dosku 80 x 60 x 5 mm so štyrmi 4 mm otvormi, bez previsov a s odhadovanou spotrebou 18,5 gramu PLA.

## Technológia a konkurencia

Náhľad využíva React a Three.js, booleovské operácie zabezpečuje Manifold skompilovaný do WebAssembly vo Web Workeri a export STEP používa OpenCascade. OwlCAD sa porovnáva s nástrojmi TinkerCAD, Onshape, Fusion 360, FreeCAD, SelfCAD a OpenSCAD. Kombinácia bezplatného editora v prehliadači a prístupu pre agentov cieli na tvorcov, ktorí chcú navrhovať tlačiteľné diely s pomocou nástrojov AI.

Zdroj: [VoxelMatters](https://www.voxelmatters.com/owlcad-brings-parametric-cad-and-ai-powered-design-to-the-browser/), 30. septembra 2026
