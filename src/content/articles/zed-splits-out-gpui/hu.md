---
title: "A Zed önálló tárolóba költözteti GPUI nevű, GPU-gyorsított Rust UI-keretrendszerét, Apache 2.0 licenccel"
description: "A Zed kódszerkesztő fejlesztői leválasztották a GPUI-t a szerkesztő kódbázisáról, új kiadást tettek közzé a crates.io-n, és közös gondozásról tárgyalnak."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, nyílt forráskód, programozás]
date: 2026-12-11 07:10
image: /articles/zed-splits-out-gpui/share-hu.jpg
---

A Zed kódszerkesztőt fejlesztő Zed Industries kiemelte a GPUI-t, vagyis azt a Rust nyelvű felhasználóifelület-keretrendszert, amely a szerkesztő minden képpontját kirajzolja, a Zed kódbázisából, és önálló Git-tárolóba helyezte át. A változást Nathan Sobo társalapító jelentette be a Zed blogján december 9-én, szerdán. Ezzel együtt megjelent egy új GPUI-kiadás is a crates.io-n, már az új tárolóból közzétéve. A keretrendszer Apache 2.0 licenc alatt érhető el.

A GPUI eddig a Zed fő tárolójában élt. Aki a saját alkalmazásában akarta használni, annak onnan kellett behúznia, és olyan változásokat kellett követnie, amelyeket főleg a szerkesztő igényei alakítottak. Az új otthona a github.com/zed-industries/gpui, a dokumentáció és a rá épülő alkalmazások bemutatója pedig a gpui.rs oldalon található.

## Mi az a GPUI

A GPUI egy Rustban írt, GPU-gyorsítású UI-keretrendszer. Sobo leírása szerint úgy szervezi az alkalmazást, mint egy játékmotor: az adatokat GPU-shadereknek adja át, nem egy hagyományos widgetkészletre épít. Ő és társalapítója, Antonio a nulláról írták meg a Zedhez, és a szerkesztő kezdettől ezzel rajzolja ki a teljes felületét.

A Phoronix, amely ugyanazon a napon számolt be a leválasztásról, azt írja, hogy a GPUI-t már a mostani lépés előtt is használták a Zeden kívül. Rá épül például a GitComet, az OpenLogi és a Quiet.md nevű nyílt forráskódú projekt. A Zed saját, újabb terméke, a Delta szintén GPUI-n fut.

## Miért vált ki a Zedből

Sobo három okot sorol fel. Az első, hogy a Deltának többre volt szüksége a keretrendszertől, mint a szerkesztőnek. A webes változathoz a GPUI-t WebAssemblyre kellett portolni, hogy ugyanaz a Rust-kód böngészőfülön is fusson. A második, hogy egyre több csapat választja a Rustot alkalmazásfejlesztéshez, és Sobo szerint az AI-alapú kódolóügynökök csökkentették a nyelv tanulási görbéjét, mert ma már jól írnak Rust-kódot. A harmadik, hogy a külső fejlesztők rendszeresen kértek külön tárolót. "Minél többen építenek a GPUI-ra, annál gyakrabban halljuk ugyanazt a kérést" (The more people build on GPUI, the more often we hear the same request), írta Sobo.

Egy külön tárolóból egyszerűbb függőségként használni a GPUI-t, könnyebb követni a története alakulását, és hozzájárulni is lehet anélkül, hogy a szerkesztő kódjában kellene keresgélni. A Zed és a Delta mostantól ugyanúgy az új tárolóból veszi a GPUI-t, mint bármely más alkalmazás. A tárolóban AGENTS.md fájl és kódolóügynököknek szánt skillek is vannak.

## Hogyan működik majd a projekt

A keretrendszer magját továbbra is a Zed gondozza, és nála marad az összefésülési jog, hiszen a saját termékei is naponta erre épülnek. Hibajavításokat, dokumentációt, példákat és mérésekkel alátámasztott teljesítményjavításokat bármikor szívesen fogadnak. Új alapfunkcióknál előbb egyeztetni kell, mielőtt valaki nagyobb munkába kezd. A GPUI-ra épülő könyvtárak, például komponenskészletek, diagramok és témák a szerzőik saját tárolóiban maradhatnak, a Zed pedig bemutatja őket a gpui.rs oldalon.

Sobo azt is jelezte, hogy a mostani felállás nem végleges. "Nem akarom, hogy örökké a Zed legyen a GPUI egyetlen gondozója" (I don't want Zed to be the only steward of GPUI forever), írta. A Zed tárgyalásokat kezdett a GPUI-t használó cégekkel a felelősség megosztásáról. Az indoklása szerint egy keretrendszerre azok tudnak a legjobban vigyázni, akiknek a saját alkalmazásuk is elromlik, ha a keretrendszer elromlik.

A Zed emellett a saját munkájához épített belső együttműködési infrastruktúrát is megnyitná nyilvános projektek előtt, delta.dev néven.

## Mit jelent ez a vállalkozásodnak

Ha Rustban fejlesztesz asztali szoftvert, kevés kiforrott UI-eszközkészlet közül választhatsz, a GPUI pedig eddig egyetlen termékhez kötődött. Az önálló, Apache-licencű tároló saját kiadásokkal reálisabb lehetőséggé teszi kereskedelmi alkalmazásokhoz, és a gondozás megosztásának terve csökkenti annak kockázatát, hogy egyetlen cégtől függj. A keretrendszer ugyanakkor még fiatal, a magját a Zed irányítja, ezért mielőtt egy terméket ráépítesz, érdemes megnézni az API stabilitását és a kiadások ütemét.

Forrás: [Zed blog](https://zed.dev/blog/gpui-own-repository), [Phoronix](https://www.phoronix.com/news/Zed-Splits-Out-GPUI)
