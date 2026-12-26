---
title: "Megjelent a Freenet 1.0, a szerverek nélküli web, amely nem ígér névtelenséget"
description: "Az új Freenetben a felhasználók gépei tárolják és futtatják az alkalmazásokat. Az 1.0 stabil felületeket ígér, de a projekt még kísérletinek tartja magát."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, open-source, privacy]
date: 2026-12-26 07:30
image: /articles/freenet-1-0-released/share-hu.jpg
---

December 25-én bejelentették a Freenet nevű, egyenrangú gépekből álló hálózat 1.0-s verzióját. Az alapító Ian Clarke a világháló decentralizált helyettesítőjeként írja le, amelyre a fejlesztők szerverek nélkül építhetnek valós idejű alkalmazásokat.

A verziószám főleg a fejlesztőknek szóló ígéret: a hálózaton már futó alkalmazásoknak a Freenet továbbfejlesztése után is működniük kell. A bejelentés azt is leírja, hogy a Freenet sok tekintetben még mindig kísérleti.

## Hogyan működik

Minden részt vevő számítógép, vagyis csomópont, sávszélességet, tárhelyet és számítási teljesítményt ad a hálózatnak. Az alkalmazások adatait ezek a gépek együtt tárolják és szolgálják ki. A projekt szerint a kapacitás együtt nő az igénnyel, mert egy népszerűbb alkalmazás adatait több gép őrzi.

Technikailag a Freenet egy világméretű kulcs-érték tároló. A kulcsok kis WebAssembly programok, ezeket a projekt szerződéseknek hívja, az értékek pedig a szerződések állapotát tartalmazzák. Az alkalmazásokat általában a megszokott böngésződben éred el, a saját gépeden futó kis szolgáltatáson keresztül. Natív alkalmazások is csatlakozhatnak.

## Mire használható

A projekt Atlas nevű katalógusa több mint 180 alkalmazást sorol fel. A bejelentésben szerepel többek között:

- a River csoportos csevegő
- a Fora, fórumokhoz és képes üzenőfalakhoz
- a Freebird, rövid bejegyzésekhez
- a FreeHole, titkosított fájlküldéshez
- a FreeChess sakkprogram
- a clover-search kereső

Több tucat blog is elérhető. A hálózat nagyjából egy éve működik, a csapat ezalatt hibákat javított, gyorsított rajta, és figyelte, hogyan viselkedik a gyakorlatban.

## Ez nem a régi Freenet

A név félrevezető lehet. Az eredeti, Java nyelven írt Freenet 2023 márciusában külön projektté vált, és ma Hyphanet a neve. Az új hálózat Locutus néven indult, Rust nyelven készül, és más a felépítése.

A különbség az adatvédelem miatt fontos. A projekt gyakori kérdéseket tárgyaló oldala szerint a Freenet nem állítja magáról, hogy anonimitást nyújtó rendszer, és nem is szabad így támaszkodni rá. Névtelenséget adó szolgáltatást rá lehet építeni, de maga a hálózat ezt nem nyújtja.

## Nyitott kérdések

A bejelentés elismeri, hogy vannak megoldatlan problémák, és biztosan sok a még fel nem fedezett hiba is. Nyitott terület például a káros tartalmak kezelése. Erre a projekt decentralizált hírnévrendszert szán, de ezt még csak tervként írja le.

A Freenet mögött egy 2001-ben alapított amerikai nonprofit szervezet áll, amely adományokat is elfogad.

## Mit jelent ez a vállalkozásodnak

Cégként a Freenet 1.0-val kísérletezni érdemes, ügyfeleknek szánt szolgáltatást még ne költöztess rá. Ha szoftvert fejlesztesz, a kompatibilitási ígéret miatt már van értelme kipróbálni egy kis tesztalkalmazással, a projekt oktatóanyagot és kézikönyvet is ad hozzá.

Éles használat előtt három dolgot tisztázz: ki felel az adatokért, hogyan törölnéd valakinek a személyes adatait, ha kéri, és mi történik, ha a hálózat hibázik. Olyan helyzetben ne használd, ahol valakinek a biztonsága a névtelenségén múlik.

Források: [A Freenet 1.0 bejelentése](https://freenet.org/about/news/freenet-1-0/), [Freenet GYIK](https://freenet.org/about/faq/)
