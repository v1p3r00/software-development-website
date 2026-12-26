---
title: "Függvényenként választható méret vagy sebesség a Rust 1.101-ben"
description: "Az új stabil verzió a kész programokból a privát fájlútvonalakat is el tudja távolítani, a Cargo pedig már a telepített git parancsot használja a letöltéshez."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-hírek, programming, rust]
date: 2026-12-26 07:31
image: /articles/rust-1-101-released/share-hu.jpg
---

December 24-én megjelent a Rust programozási nyelv 1.101.0-s verziója. A legfontosabb újdonság, hogy az optimalizálás függvényenként szabályozható. A Cargo, a Rust fordítást és csomagokat kezelő eszköze szintén több új beállítást kapott, az egyikkel a privát mappanevek is kimaradnak a kész programokból.

## Optimalizálás függvényenként

Az optimalizálás módját eddig jellemzően egy egész programra vagy csomagra választották ki. Az 1.101-ben a fejlesztő egyetlen függvényt is megjelölhet a következő három attribútum egyikével:

- az `#[optimize(size)]` kisebb kódot kér
- az `#[optimize(speed)]` gyorsabb kódot kér
- az `#[optimize(none)]` arra kéri a fordítót, hogy ne optimalizálja a függvényt

Ez akkor hasznos, ha a program nagy részének kicsinek kell maradnia, például egy kevés memóriával rendelkező eszközön, egy számításnak viszont gyorsnak kell lennie. Az attribútumok csak az optimalizált fordításokra hatnak. A Rust csapata szerint ezek javaslatok, nem garanciák, az eredményt tehát meg kell mérni.

## Rejtve maradhatnak a fájlútvonalak

A lefordított programokban benne maradhatnak annak a gépnek a teljes fájlútvonalai, amelyen készültek. Ezekből kiderülhet egy felhasználónév vagy egy projektmappa neve. Emiatt ugyanabból a forráskódból két gépen eltérő fájl is készülhet.

A Cargo új `trim-paths` beállítása eltávolítja ezeket az abszolút útvonalakat. Fordítási profilonként adható meg, például `trim-paths = "object"` formában a `[profile.release]` alatt. A bejelentés szerint az adatvédelmet és a megismételhető fordítást is segíti, amelynél bárki ellenőrizheti, hogy egy program valóban a közzétett forráskódból készült.

## További változások a Cargóban

Az új `build.profile` beállítás a legtöbb fordítási parancs alapértelmezett profilját adja meg, az `install.profile` pedig ugyanezt teszi a `cargo install` parancsnál.

A git tárolókban lévő függőségek letöltése is megváltozott. A Cargo alapból már a gépre telepített `git` programot használja, és szükség esetén a beépített támogatásra vált vissza. Ha ez gondot okoz, a `net.git-fetch-with-cli=false` beállítással visszaáll a korábbi működés.

## Bővült a szabványos könyvtár

Az új `SyncView<T>` típus akkor segít, ha olyan adatot kell több szál között megosztani, amelynek a típusa ezt alapból nem engedi. Csak ott ad hozzáférést, ahol a fordító bizonyítani tudja, hogy más éppen nem használja az adatot, így futás közben nem kell zárolás.

Több kisebb függvény is stabil lett, köztük a `Vec::try_remove`, a `String::into_chars` és a szeletekhez való `split_once`. Windowson új lehetőség szabályozza az örökölt leírókat, amikor egy program egy másikat indít el.

## Így frissíthetsz

Ha a rustuppal telepítetted a Rustot, egy parancs elég:

`rustup update stable`

## Mit jelent ez a vállalkozásodnak

Ha a céged Rustban írt szoftvert ad ki, először a `trim-paths` beállítást nézd meg. Apró módosítás, mégis megakadályozhatja, hogy belső felhasználónevek és mappanevek kerüljenek az ügyfelekhez.

A megváltozott git letöltést próbáld ki a fordítószervereiden is. A minimális konténer-lemezképekben nem mindig van `git`, és a bejelentkezési beállítások is másképp viselkedhetnek. Az optimalizálási attribútumokat csak ott használd, ahol mérés mutat problémát, és utána mérj újra.

Források: [Rust blog](https://blog.rust-lang.org/2026/12/24/Rust-1.101.0/), [Phoronix](https://www.phoronix.com/news/Rust-1.101)
