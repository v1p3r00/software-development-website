---
title: "Másodpercek alatt jósolja meg az MI a fém 3D nyomtatott alkatrészek szilárdságát"
description: "A kutatók a lassú fizikai tesztelést rövidítenék le."
cover: "/images/library/lib-3dp-nozzle/cover.webp"
coverAlt: "3D nyomtató nejlon alkatrészt nyomtat"
coverCredit: "Fotó: Svitlana Lozova / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:3D_printing_a_snow_machine_nozzle.jpg"
tags: [it-hírek, maker, 3D-nyomtatás, AI]
date: 2026-04-26 16:15
---

Dél-koreai kutatók olyan MI-keretrendszert fejlesztettek, amely másodpercek alatt megjósolja a 3D nyomtatott fém alkatrészek szilárdságát, akkor is, ha belső hibák vannak bennük. A POSTECH és a Koreai Anyagtudományi Intézet (KIMS) munkája az Acta Materialia folyóiratban jelent meg. A VoxelMatters 2026. április 26-án számolt be róla.

## A pórusok problémája

A lézeres porágyas olvasztás (LPBF), a leggyakoribb fém 3D nyomtatási eljárás, lézerrel olvasztja meg a fémport rétegről rétegre. Gyakran apró, buborékszerű üregeket hagy az alkatrész belsejében. Ezek a pórusok gyengíthetik az alkatrészt, de hogy mennyire, az a méretüktől, számuktól és helyzetüktől függ. Ennek mérése rendszerint sok ismételt mechanikai vizsgálatot igényel, ami lassú és drága.

A koreai csapat más utat választott. A hibák kiküszöbölése helyett olyan modellt tanítottak, amely figyelembe veszi őket.

## Hogyan működik

A modell többféle bemenetet használ:

- gyártási paramétereket, például a lézerteljesítményt és a pásztázási sebességet
- az anyag belső mikroszerkezetére vonatkozó adatokat
- az üregek méretét és térbeli eloszlását

Egy adatszelektív tanulásnak nevezett technika kiválasztja a szilárdságra leginkább ható változókat, ami javítja a pontosságot. Sok gépi tanulási modellel ellentétben a keretrendszer nem fekete doboz. Az előrejelzések mellett olyan egyenleteket is ad, amelyeket a mérnökök elolvashatnak és ellenőrizhetnek.

## Eredmények

A csapat egy alumínium-szilícium-magnézium (Al-Si-Mg) ötvözeten tesztelte a keretrendszert, amelyet széles körben használnak a repülőgép- és autóiparban. Az átlagos előrejelzési hiba 9,51 MPa volt, ami a kutatók szerint több mint négyszer pontosabb a meglévő módszereknél.

A munkát Kim Hyeong-seop professzor vezette a POSTECH vas- és környezetbarát anyagtechnológiai intézetéből és anyagtudományi tanszékéről, Park Jung-min KIMS-kutatóval együtt. Kim szerint a technológia megbízhatóbbá teszi a 3D nyomtatott fém alkatrészeket, és nagyban felgyorsítja kereskedelmi elterjedésüket a repülőgép- és autóiparban.

## Mi következik

A kutatók a keretrendszert hibákat is figyelembe vevő tervezési térképpé szeretnék bővíteni, amely megmutatja, hogyan változik egy alkatrész teljesítménye a gyártási beállításokkal. Egy ilyen térkép segíthet a mérnököknek olyan nyomtatási paramétereket választani, amelyekkel a szilárdság a határokon belül marad, anélkül hogy minden kombinációt tesztelniük kellene. A nyomtatott fém alkatrészek minősítése az egyik fő akadálya a biztonságkritikus iparágakban való szélesebb használatuknak, így a gyorsabb és megmagyarázható előrejelzések lerövidíthetik ezt a folyamatot.

Forrás: [VoxelMatters](https://www.voxelmatters.com/ai-framework-predicts-metal-3d-printed-part-strength-in-seconds/), 2026. április 26.
