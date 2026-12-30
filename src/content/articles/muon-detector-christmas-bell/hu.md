---
title: "Csengő szól a karácsonyfán, amikor egy müon halad át a díszen"
description: "Sean Hodgins ESP32-S3 vezérlővel épített részecskedetektort karácsonyfadísznek, a terveket közzétette. A közönséges háttérsugárzást is jelzi."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Otthoni elektronikai munkapad szerszámokkal és alkatrészekkel"
coverCredit: "Fotó: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-hírek, maker, science]
date: 2026-12-30 07:00
image: /articles/muon-detector-christmas-bell/share-hu.jpg
---

Sean Hodgins olyan karácsonyfadíszt épített, amely megszólaltat egy kis csengőt, amikor müont észlel. A müon a kozmikus sugárzás nyomán keletkező részecske. A projektet a Hackaday mutatta be 2026. december 29-én. A tervek a GitHubon elérhetők, így bárki tanulmányozhatja vagy megpróbálhatja megépíteni.

A készítő azt szerette volna, hogy a fát a lehető legvalódibb csillagok díszítsék.

## Mi az a müon

A kozmikus sugárzás az űrből érkező gyors részecskékből áll. Amikor ezek a felső légkörbe csapódnak, új részecskék jönnek létre, köztük müonok. A müon az elektronhoz hasonlít, de sokkal nehezebb. Sok közülük leér a földfelszínre, és észrevétlenül áthalad a tetőn, a bútorokon és rajtunk is.

Látni vagy érezni nem lehet őket, ezért detektor kell hozzájuk. A nagyok kutatóintézetekben állnak, de egy egyszerű változat egy karácsonyfára is felfér.

## Hogyan veszi észre a dísz

A díszben két darab különleges műanyag, úgynevezett szcintillátor van, egymástól 15 mm-re. Amikor egy részecske áthalad rajta, az anyag nagyon halványan felvillan. A darabokra illesztett érzékelő, a szilícium fotoelektron-sokszorozó elektromos jellé alakítja a villanást.

A jel nagyjából 100 nanoszekundumig tart, ez túl rövid a dísz kis vezérlőjének. Az áramkör ezért 20 mikroszekundumra nyújtja. Ezután olvassa be az ESP32-S3, egy olcsó, wifis vezérlőchip.

A lényeg a párosításban van. Ha a két műanyag szinte egyszerre villan fel, akkor valószínűleg ugyanaz a részecske ment át mindkettőn, és az jó eséllyel müon. Ha csak az egyik villan, a forrás inkább a közelben van, például a levegőben lévő radon vagy egy régi, rádiumos óra számlapja.

## Csengő, fény és weboldal

Valószínű müonnál egy kis szervomotor megszólaltatja a csengőt, a fény pedig kékeszöldre vált. Háttérsugárzásnál a dísz halkan kattan, és pirosan világít. A vezérlő élő weboldalt is futtat a mérésekkel. Az áramot egy 18650-es tölthető akkumulátor adja.

A külső fény megzavarná az érzékelőket. A műanyagot ezért alufólia és fekete szigetelőszalag borítja, és 3D-nyomtatott házban ül. Hab és optikai gél szorítja az érzékelőhöz.

https://www.youtube.com/watch?v=GhGmhIRKtfk

## Oktatási projektre épül

A dísz alapja a Cosmic Watch, Spencer Axani és munkatársai projektje, amelynek oldala az amerikai MIT egyetemnél található. Ez leírja, hogyan lehet kis müondetektort építeni, és tudományos cikk is készült róla.

## Mit jelent ez neked

Fizikaszakkörnek vagy barkácsklubnak jó ötlet, mert az eredmény mérhető és hallható is. Első forrasztási gyakorlatnak viszont nehéz. Az érzékelők 29 volton működnek, a háznak teljesen fényzárónak kell lennie, és az akkumulátorral is óvatosan kell bánni.

Biztonsági eszköznek ne használd. A dísz megmutatja, hogy van körülöttünk sugárzás, de nem hitelesített radon- vagy dózismérő. Ha a lakásod radonszintje aggaszt, végeztess hiteles mérést.

Forrás: [Hackaday](https://hackaday.com/2026/12/29/a-muon-was-detected-to-ring-this-bell/)
