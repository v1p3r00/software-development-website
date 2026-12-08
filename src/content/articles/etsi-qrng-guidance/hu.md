---
title: "Útmutatót adott ki az ETSI a kvantumos véletlenszám-generátorokhoz"
description: "A TR 104 171 jelentés azokat az eszköz- és rendszerszintű gyengeségeket tárgyalja, amelyek rontják a kimenet biztonságát."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, tudomány]
date: 2026-09-28 07:15
---

Az európai szabványügyi testület, az ETSI útmutatót adott ki kvantum véletlenszám-generátorok (QRNG) építéséhez és értékeléséhez. Figyelmeztet, hogy a kimenetük átmehet a statisztikai teszteken, és mégis támpontot adhat a támadóknak a későbbi számokhoz. Az ETSI TR 104 171 jelű műszaki jelentés az eszközök és a körülöttük lévő rendszerek gyengeségeit vizsgálja. A Help Net Security 2026. szeptember 28-án írt róla.

## Miért fontosak a véletlen számok

A titkosítási kulcsok, a munkamenet-tokenek és sok biztonsági protokoll olyan számokon múlik, amelyeket a támadó nem tud kitalálni. A QRNG-k nem determinisztikus algoritmusokból, hanem kvantumjelenségekből nyerik a véletlenszerűséget, így elvben kimenetük megjósolhatatlan. Az ETSI szerint a gyakorlatban egy QRNG biztonsága sokkal többen múlik, mint maga a kvantumforrás.

Mark Pecen, az ETSI kvantumtechnológiai bizottságának elnöke szerint a biztonságos véletlenszerűség a teljes megvalósítás épségén nyugszik.

## A teszteken átmenni nem elég

A jelentés a véletlen számokat a forrástól az alkalmazásig követi. Kitér arra, hogyan ellenőrzik a gyártók a forrást, hogyan dolgozzák fel a nyers kimenetet, és hogyan figyelik a hibákat működés közben. Foglalkozik a fizikai manipulációval, az információszivárgással és a más rendszerekhez való kapcsolódással is. Fontos megállapítása, hogy a számok átmehetnek a szokásos statisztikai teszteken, és mégis szivárogtathatnak információt. Egy QRNG értékeléséhez ezért érteni kell az eszközt, a körülötte lévő alkatrészeket és a működési körülményeket.

Az ETSI egy újabb kockázatra is felhívja a figyelmet. Az MI segíthet a támadóknak mintázatokat találni az érzékelők, a tápegységek vagy a jelfeldolgozás zajában, vagy összefüggést találni az energiafelhasználás, az elektromágneses kibocsátás és a kimenet között.

## Ajánlások

A jelentés az érzékeny hardver árnyékolását, a nyers kimenet megbízható feldolgozását, a váratlan mintázatok ellenőrzését, valamint a hibák és zavarok figyelését ajánlja. Szabályozott vagy magas biztonsági igényű felhasználásra egy entrópia zéró bizalom nevű megközelítést ír le: a forrást a működés során végig ellenőrzik és figyelik, hardveres és szoftveres védelemmel, biztonságos kapcsolatokkal és külön védelemmel a közös rendszereken. Az eszközöknek naplózniuk kell, mikor keletkeztek a számok, milyen szoftver futott, és hogyan követhető vissza a kimenet.

Az ETSI egységes módszert is sürget a QRNG-k összehasonlítására biztonsági jellemzők, sebesség, energiafelhasználás, méret és integrálhatóság szerint. A The Quantum Insider szerint a jelentés jövőbeli szabványosítási prioritásként jelöli meg az erősebb biztonsági tanúsítási modelleket.

## Miért fontos

A QRNG-ket egyre gyakrabban árulják kvantumbiztos biztonsági termékek részeként, sokszor erős marketingállításokkal. Az ETSI jelentése gyakorlati kérdéseket ad a vevők és az értékelők kezébe a kvantum szón túl, a gyártóknak pedig viszonyítási pontot arról, mit kell tartalmaznia egy biztonságos megvalósításnak.

Erről írt még: [The Quantum Insider](https://thequantuminsider.com/2026/09/24/etsi-guidance-secure-quantum-random-number-generators/)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/09/28/quantum-random-number-generator-qrng-guidance/), 2026. szeptember 28.
