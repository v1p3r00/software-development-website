---
title: "Chyby vo Freedom Chat odhalili telefónne čísla a PIN používateľov"
description: "Firma resetovala PIN a vydala opravenú aplikáciu."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Kamery CCTV na okraji strechy"
coverCredit: "Foto: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-správy, bezpečnosť, súkromie, mobil]
date: 2025-12-11 23:15
---

Bezpečnostné chyby v aplikácii Freedom Chat, ktorá sľubuje utajenie telefónnych čísel, odhalili telefónne čísla používateľov aj PIN kódy chrániace aplikáciu. TechCrunch o problémoch informoval 11. decembra 2025. Chyby odhalila bezpečnostná analýza (Eric Daigle) zverejnená na blogu.

## Súkromný messenger s únikmi

Freedom Chat vyšiel v júni 2025 a prezentuje sa ako bezpečný komunikátor. Za aplikáciou stojí Tanner Haas. Aplikácia nemá verejný kanál na hlásenie zraniteľností, preto TechCrunch kontaktoval vedenie firmy e-mailom.

## Telefónne čísla hádaním

Prvá chyba bola na serveroch: ktokoľvek mohol poslať milióny tipovaných telefónnych čísel a zistiť, ktoré sú registrované. Podľa zistení to odhalilo takmer 2 000 používateľov. Technika pripomína metódu, ktorú v novembri opísal výskumný tím Viedenskej univerzity pri WhatsAppe, kde zhromaždil údaje o približne 3,5 miliardy účtov.

## PIN kódy v sieťovej prevádzke

Druhá chyba sa týkala PIN kódov. Pomocou open-source nástroja na analýzu sieťovej prevádzky sa ukázalo, že aplikácia posielala PIN kódy všetkých ostatných používateľov v rovnakom verejnom kanáli, hoci v aplikácii viditeľné neboli. Každý nový používateľ je automaticky prihlásený do predvoleného kanála, takže kód každého dostali všetci. Kto pozná PIN, môže otvoriť aplikáciu na ukradnutom telefóne.

## Oprava

Firma podľa TechCrunch resetovala všetky PIN kódy a vydala novú verziu. Odstraňuje miesta, kde boli telefónne čísla občas viditeľné, a sprísnila limity proti hromadnému hádaniu. Podľa firmy správy ohrozené neboli, pretože Freedom Chat nepodporuje prepojené zariadenia. Haas už predtým stiahol z obchodov inú aplikáciu, Converso, po tom, čo chyby odhalili súkromné správy používateľov.

Zdroj: [TechCrunch](https://techcrunch.com/2025/12/11/security-flaws-in-freedom-chat-app-exposed-users-phone-numbers-and-pins/), 11. decembra 2025
