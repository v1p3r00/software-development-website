---
title: "CG General pred renderovaním hľadá chyby v scénach Blenderu"
description: "Doplnok navrhne opravy, ale sám nič nemení."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, kreatívne nástroje, 3D grafika, Blender]
date: 2026-12-06 19:15
---

CG General je nová sada doplnkov pre Blender, ktorá hľadá problémy v 3D scéne ešte pred renderovaním. Vytvoril ju Muhammad Haris Saleem, samostatný 3D umelec, ktorý na nej pracoval popri zamestnaní na plný úväzok, napísal BlenderNation 6. decembra. Podľa hesla projektu je cieľom zistiť, čo je zle, ešte pred renderom.

## Triage: 98 kontrol

Hlavným nástrojom je Triage. Spúšťa približne 98 kontrol v oblastiach výkonu, geometrie, materiálov, svetiel, nastavení renderu, organizácie scény a animácie a riggingu. Nálezy zoraďuje podľa závažnosti. Triage len diagnostikuje a nič nemení. Kontroly bežia lokálne a voliteľná AI funkcia Insights nálezy zoskupí a navrhne ich príčiny.

Triage sa predáva aj samostatne na trhovisku Superhive. Podľa BlenderNation je tam dostupný ako samostatná, úplne lokálna verzia bez účtu a bez AI.

## Lighting Doctor

Druhý nástroj, Lighting Doctor, je prvým z tých, ktoré vývojár nazýva špecialistami. Vyrenderuje scénu, analyzuje svetlo, objekt a kameru a navrhne konkrétne zmeny svetiel, napríklad ich uhla alebo vzdialenosti, aj s vysvetlením. Podľa BlenderNation sa každý návrh dá prijať alebo preskočiť, takže nič sa nepoužije automaticky. Lighting Doctor potrebuje pripojenie na internet.

## AI a súkromie

AI funkcie používajú model Claude od Anthropicu cez komerčné API. Podľa webu projektu Lighting Doctor posiela vyrenderovaný náhľad a štruktúrované zhrnutie scény, Insights v Triage posiela len zhrnutie. Samotný súbor .blend sa nikdy nenahráva. Web uvádza, že Anthropic na týchto vstupoch v predvolenom stave netrénuje a dáta do 30 dní maže.

## Cena

Predplatné nie je. Triage stojí 14,99 dolára a obsahuje 50 konzultácií, ktoré využívajú len AI funkcie. Celý balík CG General stojí 39,99 dolára, obsahuje 200 konzultácií a všetkých budúcich špecialistov bez príplatku. Prvých desať zákazníkov dostane zľavu 25 percent a peniaze sa dajú vrátiť do 60 dní. Doplnky vyžadujú Blender 4.2 LTS alebo novší a fungujú s Cycles aj EEVEE.

Sada je dostupná na [cggeneral.net](https://cggeneral.net/).

Zdroj: [BlenderNation](https://www.blendernation.com/2026/12/06/cg-general-a-diagnostic-add-on-that-finds-whats-wrong-with-your-scene-before-you-render-it/), 6. decembra 2026
