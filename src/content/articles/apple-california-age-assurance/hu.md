---
title: "Január 1-jétől szülő igazolja a kiskorúak életkorát az új kaliforniai Apple-fiókoknál"
description: "2027. január 1-jétől Kaliforniában szülőnek kell megerősítenie a 18 év alattiak életkorát új Apple-fióknál. Alabamában az Apple leállította a bevezetést."
cover: "/images/library/lib-regulation-court-2/cover.webp"
coverAlt: "Faburkolatos tárgyalóterem"
coverCredit: "Fotó: Brandonrush / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Boone_County_Courthouse_Courtroom.jpg"
tags: [it-hírek, apple, regulation]
date: 2026-12-24 07:09
image: /articles/apple-california-age-assurance/share-hu.jpg
---

2027. január 1-jétől Kaliforniában szülőnek vagy gondviselőnek kell megerősítenie az életkorát annak, aki 18 év alatt hoz létre Apple-fiókot. Az Apple a fejlesztőknek írta le, hogyan működik majd a változás, számolt be róla december 23-án a 9to5Mac. Alabamában ugyanerre a napra tervezték a hasonló bevezetést, azt azonban egyelőre felfüggesztették.

## Mi változik Kaliforniában

A szabály a január 1-jén vagy később létrehozott fiókokra vonatkozik. Ezeknél az alkalmazások fejlesztői automatikusan megkapják a felhasználó korcsoportját. Az adat az Apple Declared Age Range nevű programozási felületén (API) érkezik.

Az új működéshez legalább iOS 27.3, iPadOS 27.3 vagy macOS 27.3 kell.

## Miért áll Alabama

Az alabamai törvény, a HB161 szintén január 1-jén lép hatályba. Az Apple szerint a részletszabályok még készülnek, és ezek befolyásolhatják, mit kell tenniük a cégeknek a megfeleléshez. Ezért a tervezett bevezetést egyelőre leállította.

Volt már ilyen. Egy évvel korábban az Apple Texasban is szüneteltette a hasonló változtatásokat egy bírósági döntés után, majd júniusban mégis bevezette őket. Az alabamai szünet is lehet átmeneti, új dátumot viszont nem mondott a cég.

A sorban Indonézia és az Egyesült Arab Emírségek következik. Az Apple szerint hamarosan ott is lesznek követelmények, időpont ezeknél sincs.

## Mi a fejlesztők dolga

Az Apple támogatási oldala szerint a munka nagy része a fejlesztőkre hárul. A legfontosabb pontok:

- Ahol a törvény előírja, az alkalmazásnak a Declared Age Range API-n keresztül kell ellenőriznie a felhasználó életkorát.
- Az alkalmazás saját korhatárát az Apple nem tartatja be, ez a fejlesztő feladata marad.
- A 18+ besorolás nem mentesít az API használata alól ott, ahol az kötelező.
- Jelentős frissítésnél a gyereknek szülői hozzájárulásra lehet szüksége. Azt, hogy mi számít jelentősnek, a helyi jog alapján a fejlesztő dönti el.
- Ha a szülő visszavonja a hozzájárulást, az Apple nem engedi elindulni az alkalmazást.

Az Apple azt is tanácsolja, hogy a fejlesztők kérdezzenek meg jogászt a saját kötelezettségeikről. A szabályokat a Sandbox tesztkörnyezetben ki lehet próbálni, a korcsoportoktól a helyhez kötött korlátozásokon át a visszavont hozzájárulásig.

Ahol nincs ilyen törvény, ott az alkalmazás csak akkor lát korcsoportot, ha a felhasználó maga osztotta meg.

## Mit jelent ez a vállalkozásodnak

Ha az alkalmazásod csak Európában érhető el, ez a bejelentés most nem változtat semmin. Ha az Egyesült Államokban is letölthető, január 1. előtt három dolgot nézz meg:

- elérhető-e Kaliforniában, és van-e benne korhatáros tartalom vagy funkció,
- használja-e már a Declared Age Range API-t, és mit csinál, ha nem kap életkort,
- jól reagál-e, ha egy szülő visszavonja a hozzájárulást.

Csak annyi életkoradatot gyűjts, amennyi tényleg kell. A korcsoport is egy gyerek személyes adata, ezért az adatkezelési tájékoztatódban írd le, mire használod.

Források: [9to5Mac](https://9to5mac.com/2026/12/23/apple-details-age-assurance-requirements-for-california-alabama-rollout-paused/), [Apple Developer](https://developer.apple.com/support/age-assurance)
