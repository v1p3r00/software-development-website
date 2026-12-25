---
title: "Mold 3.1: már macOS-en és Windowson is fut a gyors linker, akár ötszörös tempót ígér"
description: "Béta állapotú támogatást kapott a két rendszer. A Chromium összeállításában a fejlesztő szerint macOS-en 1,7-szer gyorsabb az Apple linkerénél."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, open-source, programming]
date: 2026-12-25 07:04
image: /articles/mold-3-1-macos-windows/share-hu.jpg
---

A Linuxon gyorsaságáról ismert Mold linker mostantól macOS-en és Windowson is működik. A fejlesztő, Rui Ueyama december 24-én adta ki a 3.1-es verziót, amely béta szintű támogatást hoz a két rendszerhez. A kiadási jegyzetek szerint a Chromium böngészőt Windowson 4-5-ször gyorsabban szerkeszti össze, mint az LLVM lld-link.

A linker az az eszköz, amely a program lefordított darabjait egyetlen futtatható fájllá kapcsolja össze. Nagy projektekben minden apró módosítás után lefut, így ha lassú, a fejlesztő ül és vár.

## A közölt sebességek

A számok magától a projekttől származnak:

- **macOS, Chromium:** 1,7-szer gyorsabb, mint az Apple ld
- **Windows, Chromium:** 4-5-ször gyorsabb, mint az LLVM lld-link
- **Windows, Godot játékmotor:** 4,5-szer gyorsabb, mint a Microsoft link.exe

A Phoronix szerint a Chromium és a Clang fordító összeállítása már mindkét új platformon működik.

## Így próbálhatod ki

macOS-en a Mold az Apple ARM64-es chipjeit és a régebbi x86-64-es Maceket is támogatja. Ha Clangot használsz, a `-fuse-ld=mold` kapcsolót kell megadnod. Windowson egyelőre csak x86-64-en fut, ott a `mold-link.exe` és a `mold-lib.exe` lép a Microsoft `link.exe` és `lib.exe` programja helyére.

A Mold 3-at Rustban írták újra, a 3.1-es pedig már a Rust csomagtárából is telepíthető a `cargo install mold` paranccsal. Kész csomag jelent meg az ARM64-es Macekhez és a musl-alapú Linuxokhoz, például az Alpine-hoz is.

## Kisebb hibakereső adatok, kevesebb memória

Az új `--compact-debug` kapcsoló hosszabb szerkesztési időért cserébe összébb húzza a hibakeresési információkat. A tömörítetlen adat a Godotnál 33, a Clangnál 31, a Firefoxnál 18%-kal lett kisebb.

A frissített memóriafoglaló 8-14%-kal csökkenti a legnagyobb memóriahasználatot a Chrome, a Clang és a Firefox kiadási változatának összeállításakor. A Mold már az ARM64-es vezérlésfolyam-védelmet is támogatja, és figyelmeztet, ha egy programszegmens egyszerre írható és futtatható, mert ez biztonsági kockázat.

A kiadás javít egy olyan hibát, amely nagy programoknál, például a Chrome-nál időnként összeomlást okozott. Egy másik miatt egyes kész programok indításkor álltak le, ez is megoldódott.

## Mit jelent ez a vállalkozásodnak

A gyorsabb linkertől a kész szoftver nem lesz gyorsabb. A fejlesztés közbeni várakozás rövidül le, és az automatikus buildek ideje, ami pénzt is jelent, ha percalapon fizetsz a buildszerverért.

A nyereség főleg nagy C, C++ vagy Rust projektekben érezhető. Egy weboldalnál vagy kisebb appnál alig számít. Mivel a macOS-es és a windowsos változat béta, először fejlesztői buildeken próbáld ki, és hasonlítsd össze a mostani linkereddel. Az ügyfeleknek szánt verziókhoz maradj a bevált eszköznél.

Források: [Phoronix](https://www.phoronix.com/news/Mold-3.1-Linker), [GitHub](https://github.com/rui314/mold/releases/tag/v3.1.0)
