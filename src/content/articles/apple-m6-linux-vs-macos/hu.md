---
title: "Az Apple M6-on már közel jár a Linux a macOS sebességéhez az Aurora Silicon első mérésein"
description: "A Phoronix ugyanazon a Mac minin mérte a két rendszert. A SuperTuxKart grafikus tesztjeiben a Linux nyert, Blenderben, AI-ban és átlagban a macOS."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Apple Mac mini asztali számítógép"
coverCredit: "Fotó: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-hírek, linux, hardware]
date: 2026-12-30 07:12
image: /articles/apple-m6-linux-vs-macos/share-hu.jpg
---

Az Apple M6-os chipjén a Linux sebessége már közel van a macOS-éhez, derül ki a Phoronix 2026. december 28-án közölt méréseiből. A lap ugyanazon a Mac minin futtatta a két rendszert. Az összesített átlagban a macOS volt gyorsabb, de néhány tesztet a Linux nyert meg, pedig az M6 támogatása még csak első béta.

A linuxos oldalt az Aurora Silicon adta, amely az M1-től az M6-ig viszi el a Linuxot a Macekre. A béta megjelenéséről december 24-én írtunk.

## A tesztgép

A Mac miniben 12 magos M6 chip, 16 GB memória és 256 GB-os tárhely volt. Előbb macOS 27.3.1, majd az Aurora Silicon Fedora 45-re épülő kiadása futott rajta Linux 7.3 kernellel és KDE Plasma asztallal.

A Phoronix grafikonokon mutatja az eredményeket. Ezért azt írjuk le, melyik rendszer volt előrébb, pontos értékek nélkül.

## Miben volt gyorsabb a Linux

- **Grafika.** A SuperTuxKart autós játékban mind a 12 grafikonon a Linux nyert, Full HD-tól 4K-ig. A szerzőt lenyűgözte, milyen jól futott a játék.
- **Szkriptnyelvek.** A Pythont mérő PyBench és a PHP-t mérő PHPBench is gyorsabb volt Linuxon.
- **Az adatfeldolgozás egy része.** A JSON-fájlokat olvasó simdjson hat tesztjéből kettőben a Linux vezetett.

## Miben volt gyorsabb a macOS

- **3D-s képszámítás.** A Blender mind az öt jelenetnél gyorsabb volt macOS-en, csak a processzort használva.
- **Videó és hang.** Az x265 videókódolásban és a WavPack hangkódolásban a macOS vezetett.
- **Helyi AI.** A nyelvi modellek utolsó tesztsorában minden grafikonon a macOS lett az első, az Apple Metal felületével. A szövegalkotás sebességét a Phoronix így is versenyképesnek nevezi. Egyes modelleknél az első szó is hamarabb megjelent macOS-en.
- **Egyéb feladatok.** A Stockfish sakkprogramban, a gyakori Git-parancsoknál és a QuantLib pénzügyi tesztben is a macOS volt gyorsabb.

A különbség egy része nem feltétlenül az operációs rendszerekből ered. A QuantLibnél a szerző megjegyzi, hogy a macOS az Apple LLVM/Clang fordítóját használja, a Linux pedig a GCC 16-ot, tehát eltérő eszközzel készültek a programok.

## Fogyasztás és apró hibák

Az energiagazdálkodás is működött a Mac minin. Az egész gép csúcsban 54 wattot vett fel, üresjáratban 6 wattra esett vissza. A szerző annyi gondot említ, hogy a KDE asztal néhány ablakeffektusa lassú volt, a játékok és a 3D-s programok viszont jól futottak.

A cikk lenyűgözőnek nevezi a szereplést, mert e béta előtt a Linux még soha nem futott M6-on.

## Mi következik

A Phoronix külön cikkben hasonlítja majd össze a Linuxot futtató M6-ot az AMD Ryzen és az Intel Core Ultra processzorokkal. Azt is követni akarja, hogyan változnak az eredmények 2027-ben az Aurora Silicon további optimalizálásával.

## Mit jelent ez neked

Egy új Macen már nem a sebesség a fő érv a Linux ellen, hanem az, hogy a rendszer még kiforratlan. Egy bétában olyan területen is lehet hiba, amelyet a sebességteszt nem mér, például az alvó módnál vagy a kiegészítőknél.

- Azon a Macen, amelyre a munkádhoz szükséged van, maradj a macOS-nél.
- Ha egy tartalék gépen kipróbálnád a Linuxot, készíts mentést, és nézd meg a projekt listájában, mit támogat a pontos modelleden.
- Ha főleg videót kódolsz, Blendert használsz vagy helyi AI-t futtatsz, ezekben a tesztekben a macOS volt gyorsabb.

Forrás: [Phoronix](https://www.phoronix.com/review/apple-m6-macos-linux)
