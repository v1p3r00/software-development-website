---
title: "Egy Vim-hiba miatt már a fájl megnyitása is parancsokat futtathat"
description: "A CVE-2026-160591 a terminálban futó Vimet érinti Unix-szerű rendszereken. A 9.2.1608-as javítás megoldja, a 9.2.1611 további öt rést zár be."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-hírek, security, vulnerabilities, linux]
date: 2026-12-29 07:39
image: /articles/vim-modeline-command-flaw/share-hu.jpg
---

A Vim szövegszerkesztő egyik hibája miatt parancsok futhatnak le a gépeden, ha megnyitsz egy erre a célra előkészített fájlt. A Vim fejlesztői 2026. december 27-én jelentették be a javítást, a The Hacker News egy nappal később írt róla. A hiba azonosítója CVE-2026-160591, súlyossága 8,5 a 10-ből.

A Unix-szerű rendszereken, terminálban használt Vim érintett, a 9.2.1608 előtti verziókban. A grafikus változatot a The Hacker News szerint nem érinti a hiba. A cikk megjelenéséig nem érkezett hír olyan támadásról, amely ezt használta volna.

## Hogyan működik

A Vim képes beállításokat kiolvasni magából a fájl szövegéből. Ezeket a sorokat modeline-nak hívják, és általában ártalmatlan dolgokat adnak meg, például a tabulátor szélességét. A root kivételével mindenkinél alapból be vannak kapcsolva.

Induláskor a Vim azt is megkérdezi a termináltól, hol áll a kurzor, a terminál pedig egy rövid választ küld. Az előkészített fájl át tudja írni, hogyan értelmezze a Vim ezt a választ, így az úgy viselkedik, mintha te gépelted volna be. Ezen az úton jutnak be az idegen parancsok.

Létezik egy `modelinestrict` nevű védelem, amely alapból be van kapcsolva, és korlátozza a modeline-ok lehetőségeit. Ezt a trükköt nem fogta meg, mert a billentyűkódokat sosem vetette össze az engedélyezett beállítások listájával.

A fájl megnyitása elég hozzá, semmi mást nem kell megnyomni.

## Hat javítás egy csomagban

A másik öt hiba közepes besorolást kapott:

- **9.2.1606:** kódbeszúrás Ruby-fájl megnyitásakor
- **9.2.1607:** kódbeszúrás Cucumber feature-fájl megnyitásakor
- **9.2.1609:** parancsfuttatás könyvtárnévbe írt fordított aposztrófokkal
- **9.2.1610:** parancsok becsempészése fájlneveken át a beépített fájlböngészőben, a netrw-ben
- **9.2.1611:** kódfuttatás a `gf` paranccsal egy előkészített import soron

Mind a hat javítás tehát a 9.2.1611-es vagy újabb verzióban van benne. A fő hibát egy raster0x2a nevet használó kutató jelentette AI segítségével, és a javítás megjegyzése a Claude-ot is feltünteti közreműködőként.

## Mi a teendő

Frissítsd a Vimet a rendszered csomagkezelőjével. Az Alpine edge tárolójában már elérhető a 9.2.1611. Más disztribúciók régebbi verziószám alatt is kiadhatják a javítást, ezért a disztribúciód biztonsági közleményét nézd meg, ne csak a számot.

A jelenlegi beállításaidat a Vimen belül így kérdezheted le:

```
:set modeline? modelines? modelinestrict?
```

Ez csak a beállításokat mutatja. Azt nem árulja el, hogy javított példányt használsz-e.

A frissítésig ne nyiss meg ismeretlen forrásból származó fájlt a terminálos Vimben. Ugyanez igaz a frissen letöltött projektekre, mert a támadás egy `tags` fájlban is érkezhet. Ez az az index, amely a kódban való ugrálást segíti.

## A modeline kikapcsolása kevés

A Debian a saját Vim-csomagjában letiltja a modeline-okat. Ez egy utat elzár, egy előkészített tags fájl parancsai viszont így is lefuthatnak. Tekintsd plusz védelemnek, és a frissítést mindenképp telepítsd.

## Mit jelent ez a vállalkozásodnak

A fejlesztők és a rendszergazdák egész nap idegen fájlokat nyitogatnak: naplókat, kódmintákat, ügyfelek projektjeit. A fiókjaikhoz gyakran szerverkulcsok is tartoznak. Kérd meg a Linux-gépeid gondozóját, hogy a következő frissítési körbe a Vimet is vegye be, azokon a szervereken is, ahol senki sem emlékszik a telepítésére. Sok rendszeren egyszerűen azért van ott, mert eleve benne volt.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/vim-flaw-can-run-commands-when-users.html)
