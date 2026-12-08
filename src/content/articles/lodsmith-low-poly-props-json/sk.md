---
title: "lodsmith vytvára v Blenderi low-poly herné rekvizity z JSON receptov"
description: "Bezplatný doplnok pod licenciou Apache-2.0 beží lokálne."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, kreatívne nástroje, 3D grafika, vývoj hier]
date: 2026-12-06 10:15
---

lodsmith je bezplatný open-source doplnok pre Blender, ktorý z jednoduchých receptov JSON stavia low-poly rekvizity pre nezávislé hry, celé na počítači používateľa. BlenderNation o ňom napísal 6. decembra. Doplnok vychádza pod licenciou Apache-2.0 a jeho kód je na GitHube pod účtom saengha.

## Recepty namiesto modelovania

Myšlienka je jednoduchá. Používateľ nainštaluje doplnok, vyberie recept, napríklad debnu, a stlačí Build. Výsledkom je sada pomenovaných častí siete so známym rozpočtom trojuholníkov, pripravená pre herný engine. Podľa BlenderNation zbierka teraz obsahuje 136 receptov v 18 tematických sadách, napríklad krčma, kováčska dielňa a tábor. Popis projektu uvádza akcie na plánovanie, stavbu, kontrolu a export, nástroj na prichytenie objektov k zemi a rozhranie príkazového riadka na tvorbu, kontrolu a kombinovanie receptov.

Každý recept je jeden súbor JSON. Cieľový počet trojuholníkov je viazaný na počet častí a stavba vytvára samostatné pomenované časti, napríklad veko debny, namiesto jednej zlúčenej siete. Rekvizity sa tak neskôr ľahšie upravujú, animujú alebo vymieňajú. Krok Validate kontroluje názvy a počty trojuholníkov a hotové rekvizity sa exportujú ako súbory GLB, bežný formát pre herné enginy a web.

## Lokálne a predvídateľne

Projekt zdôrazňuje, čo nerobí. lodsmith nevolá cloudové API na generovanie sietí, ako Rodin, Tripo či Hunyuan, a nenechá model spúšťať ľubovoľný Python kód Blendera v scéne používateľa. Mnohé novšie AI nástroje pre 3D buď posielajú požiadavky online generátorom sietí, alebo nechávajú jazykový model písať a spúšťať skripty v Blenderi. lodsmith namiesto toho stavia každú rekvizitu z pevného, čitateľného receptu, takže výsledok je vždy rovnaký a nič neopustí počítač.

Jeho plánovacia funkcia je porovnávanie kľúčových slov, nie jazykový model. Podľa popisu sa v budúcnosti plánuje lokálny open-source plánovač s LLM a hosťovaná knižnica pre tímy.

## Ľahké prispievanie

Prvý príspevok do projektu je len jeden súbor JSON a netreba upravovať Python. To uľahčuje herným grafikom pridať vlastné rekvizity do spoločnej zbierky. Doplnok vyžaduje Blender 4.2 alebo novší.

Zdrojový kód a návod na inštaláciu sú na [GitHube](https://github.com/saengha/lodsmith).

Zdroj: [BlenderNation](https://www.blendernation.com/2026/12/06/lodsmith-local-low-poly-game-props-from-json-recipes/), 6. decembra 2026
