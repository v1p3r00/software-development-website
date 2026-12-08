---
title: "Négy év fejlesztés után alfába lépett a Ladybird böngésző"
description: "Linuxra és macOS-re vannak tesztverziók. Egyes oldalak még nem működnek, és a csapat biztonsági ígéretet sem tesz."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, nyílt forráskód, web]
date: 2026-11-24 02:15
---

A Ladybird, a Chromium, WebKit vagy Gecko helyett saját motorra épülő független böngésző négy év fejlesztés után elérte első alfa kiadását. A kiadásról Joey Sneddon írt az OMG! Ubuntun 2026. november 23-án.

## Mi ez az alfa

A Ladybird csapata szerény, de működő tesztkiadásnak nevezi. Egyes oldalak nem működnek, mások összeomolhatnak, és a csapat szerint a biztonságra semmilyen ígéretet nem tesznek. A böngésző Linuxra (x86-64 és Arm64) és csak Apple Silicon alapú macOS-re érhető el. Linuxon Flatpakkal telepíthető, Ubuntu 24.04-en és 26.04-en apt-tároló is hozzáadható.

## Böngésző a nulláról

Ma szinte minden böngésző három motor egyikére épül: a Google Blinkre, az Apple WebKitre vagy a Mozilla Geckóra. A Ladybird más. A projekt GitHub-oldala szerint a HTML, a CSS, a DOM, az elrendezés, a JavaScript és a WebAssembly mind a nulláról készült. A projekt a SerenityOS hobbi operációs rendszerből nőtt ki, és alapítója, Andreas Kling vezeti. A memóriabiztonság érdekében a csapat a Rust nyelvre tér át, a C++ kódot pedig saját szavaikkal ember által irányított MI-kódolóeszközökkel portolják.

## Mi működik

Az alfában vannak lapok (felül vagy opcionálisan függőlegesen), megjelenési beállítások kényszerített sötét móddal, könyvjelzők, előzmények, lapkereső, oldalankénti beállítások, értesítések és letöltési panel. Beépített tartalomblokkoló is van. Bővítmények és más böngészőkből való adatimport még nincs. Alapértelmezett keresőt nem állítottak be, a Google, a DuckDuckGo, az Ecosia és a Kagi közül lehet választani. Fejlesztőknek a WebDriver és a Firefox DevTools protokoll is támogatott.

A cikk tesztjében a Spotify és a Netflix nem működött jól, a 480p-s YouTube pedig akadozott.

## Finanszírozás és vita

A Ladybird adományokból és szponzorációból él, nem keresőmotoros szerződésekből vagy felhasználói adatokból. Támogatói között van a Proton, a Cloudflare, a Shopify, Mitchell Hashimoto és a 37signals. A cikk azt is megjegyzi, hogy Klinget korábbi, a nemsemleges nyelvről tett megjegyzései és David Heinemeier Hansson, a 37signals társalapítója bejegyzéseinek megosztása miatt kritika érte.

## Miért fontos

Egy negyedik független motor sokszínűbbé tenné a webet egy olyan időszakban, amikor a Blink uralkodik. A Ladybird még messze van a napi használattól, béta vagy stabil kiadásnak nincs dátuma, de az alfa hiteles kezdet.

Erről írt még a [Ladybird](https://ladybird.org/posts/alpha/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/ladybird-browser-enters-alpha), 2026. november 24.
