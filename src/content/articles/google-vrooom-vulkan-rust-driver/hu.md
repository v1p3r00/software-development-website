---
title: "A Google megnyitotta a VROOOM kódját, ez egy processzoron futó, Rustban írt Vulkan driver"
description: "A szoftveres driver a Vulkan 1.4-et célozza Linuxon és Androidon, és nem a Mesára épül. Még fejlesztés alatt áll, sebességadatokat nem közöltek."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, open-source, graphics]
date: 2026-12-24 07:15
image: /articles/google-vrooom-vulkan-rust-driver/share-hu.jpg
---

A Google közzétette a VROOOM forráskódját. Ez egy új, nagyrészt Rust nyelven írt Vulkan driver, amely a processzoron rajzolja ki a grafikát, így videokártya sem kell hozzá. A Phoronix december 22-én írt róla, miután megjelent egy kérelem, amely hivatalos Vulkan driverazonosítót kér a projektnek.

A Vulkan olyan programozási felület, amelyen keresztül a játékok és más programok 3D grafikát rajzolnak. A VROOOM név a Vulkan Rust Out-of-Order Machine rövidítése.

## Miért külön projekt

Linuxon a nyílt forráskódú Vulkan driverek többnyire a Mesa projektből származnak. A Mesának már van processzoron futó drivere, a Lavapipe. A VROOOM nem a Mesára épül, és más nagy könyvtáraktól sem függ.

A projekt oldala szerint a cél a Vulkan 1.4 támogatása. A driver AVX2-t tudó 64 bites x86-os és NEON-t tudó ARM processzorokon fut, Linuxon és Androidon. Az ablakkezelőhöz kapcsolódó kis részek C nyelven készültek.

## Hogyan működik

A processzor nem tudja közvetlenül futtatni a grafikai shadereket, ezért a drivernek előbb le kell fordítania őket. A VROOOM a Cranelift kódgenerátorral, futás közben alakítja gépi kóddá a shadereket. Az eredményt eltárolja, így ugyanazt a shadert nem kell újra lefordítani.

A munkát a processzor rögzített számú szála között osztja el. Az oldal ezeket a képességeket is felsorolja:

- legfeljebb 8K-s képek
- 4x MSAA élsimítás
- geometry shaderek
- sugárkövetéshez használt ray query kiterjesztések
- kijelző nélküli mód automatikus tesztekhez

A memóriát előre lefoglalja, és ha elfogy, szabályos Vulkan-hibát kell adnia. A projekt jelmondata is erre utal: "No OOM in VROOOM", ahol az OOM a memória elfogyását jelenti.

## Amit még nem tudni

A driver fejlesztés alatt áll. A Phoronix szerint a Google azon dolgozik, hogy teljesen megfeleljen a Khronos Vulkan-tesztcsomagjának. A projekt oldalán egyelőre sem megfelelőségi eredmény, sem teljesítményadat nincs. A mellékelt tesztszkripttel össze lehet vetni a Lavapipe-pal, de a Google ilyen eredményt nem tett közzé.

Az ablakkezelőkről kissé eltérnek a források. A Phoronix szerint most csak a linuxos Wayland és az Android működik, a projekt oldala viszont az X11-et is felsorolja.

Azt sem írja a Google az oldalon, melyik termékében használja majd a drivert.

## Mit jelent ez neked

Ha játszol, semmi sem változik. A processzoron rajzolás sokkal lassabb, mint a videokártyán, ez a driver tehát nem váltja le azt, amit most használsz.

Ha szoftvert fejlesztesz, hasznos lehet automatikus grafikai tesztekhez olyan szervereken, amelyekben nincs videokártya. A Rust szokásos cargo eszközével lefordíthatod, a tesztszkript pedig a Lavapipe-pal is összeveti az eredményt. Az Apache 2.0 licenc az üzleti felhasználást is megengedi. Éles rendszerben várd meg vele a megfelelőségi eredményeket, addig maradjon a Lavapipe a viszonyítási alap.

Források: [Phoronix](https://www.phoronix.com/news/Google-VROOOM-Vulkan), [VROOOM a GitHubon](https://github.com/google/vrooom)
