---
title: "Névtelen GitHub-felhasználó állítja: AI segítségével bizonyította a Langlands-program egy fő részét"
description: "A feltöltés több mint 18 millió sornyi kód. Az MIT egyik matematikusa ellenőrzi, és eddig nem talált hibát, de a bizonyítást még senki sem erősítette meg."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Szuperszámítógép-sorok egy NASA-létesítményben"
coverCredit: "Fotó: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-hírek, ai, science]
date: 2026-12-30 07:42
image: /articles/langlands-ai-proof-claim/share-hu.jpg
---

Egy névtelen szerző olyan anyagot töltött fel a GitHubra, amely állítása szerint a Langlands-program egyik fő részének bizonyítása. Ez a matematika egyik legnagyobb nyitott vállalkozása. A „constantterm” nevű fiókban elérhető munka a hírek szerint AI segítségével készült. A SiliconANGLE és a The Decoder 2026. december 29-én írt róla. Azt, hogy a bizonyítás helyes, egyelőre senki sem erősítette meg.

## Mit állít a szerző

A Langlands-program sejtések gyűjteménye, vagyis olyan állításoké, amelyeket a matematikusok igaznak gondolnak, de még nem bizonyítottak. A kanadai Robert Langlands egy 1967-es, André Weilnek írt levelében vázolta fel először. Gyakran a matematika nagy egyesített elméletének hívják, mert két távoli területet köt össze: az egész számok vizsgálatát és az erősen szimmetrikus függvényekét.

A feltöltött anyag az úgynevezett reciprocitást mondja ki az esetek széles körére, a szaknyelven GL(n)-nek nevezett csoportokra számtestek felett. Eddig csak néhány eset volt lezárva. Az elsőt, a GL(1)-et a 20. század első felében fejezték be. A GL(2) egy részét Andrew Wiles igazolta, és erre épül a nagy Fermat-tétel 1995-ös bizonyítása is.

A tárhely más híres állításokat is az eredményei közé sorol, például az általánosított Riemann-sejtést ugyanezekre a csoportokra.

## Mit ellenőriztek eddig

A bizonyítás Lean nyelven készült, amelyben a számítógép minden logikai lépést ellenőrizni tud. Több mint 18 millió sorból áll, az exportált adat pedig 99,7 gigabájt.

Andrew Sutherland, az MIT matematikusa független ellenőrzéseket futtat, és közzéteszi az eredményeket. A SiliconANGLE szerint december 29-én reggelig nyolc ellenőrzésből öt sikerült, egy még futott, kettő pedig nem adott eredményt. Az utóbbi kettőnél a fájl túl nagy volt az egyik ellenőrző programnak. Sutherland a Claude Code nevű AI-eszközzel dolgozik, és eddig semmi olyat nem talált, ami miatt el kellene vetni a munkát.

Van azonban egy fontos korlát. A gép azt tudja igazolni, hogy a lépések következnek egymásból. Sutherland szerint külön kérdés, hogy a kódban szereplő állítások tényleg azt jelentik-e, amit a nevük sugall. Ehhez embereknek kell végigolvasniuk a definíciókat.

## Mit mondanak a matematikusok

Hector Pasten, a Chilei Pápai Katolikus Egyetem matematikusa a Scientific Americannek azt mondta, hogy egy érvényes bizonyítás sok új vizsgálati tárgyat adna a számelmélet kutatóinak. Szerinte a szakma ezt az eredményt nagyon távolinak gondolta.

## Ki állhat mögötte

A szerző csak annyit írt alá, hogy névtelen. A közösségi médiában többen találgatják a nevét, de a The Decoder szerint az eddigi nyomok aligha bizonyítják, ki készítette a munkát. Eddig senki sem vállalta magára.

## Mit jelent ez neked

Kezeld óvatosan a megoldott problémáról szóló címeket, amíg a szakemberek át nem nézték a definíciókat és a fő tételt. Az esetnek gyakorlati tanulsága is van, ha AI-t használsz kódoláshoz vagy számításokhoz. Az automatikus ellenőrzés annyit mutat meg, hogy a munka megfelel a saját szabályainak. Azt, hogy jó feladatot oldott-e meg, továbbra is embernek kell megnéznie.

Forrás: [SiliconANGLE](https://siliconangle.com/2026/12/29/ai-assisted-proof-claims-to-settle-part-of-maths-grand-unified-theory-the-langlands-program/), [The Decoder](https://the-decoder.com/someone-may-have-proved-part-of-the-grand-unified-theory-of-mathematics-with-ai/)
