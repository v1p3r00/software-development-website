---
title: "A Skyscraper a Linux terminálba hozza a Blueskyt"
description: "A szöveges kliens böngésző nélkül olvas idővonalat és posztol."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt forráskód]
date: 2026-04-04 02:15
---

A Skyscraper egy új, nyílt forrású kliens, amely a terminálba hozza a Blueskyt. A programot Cameron Banga fejlesztő írta Rust nyelven, és a GitHubon tette közzé. Az OMG! Ubuntu 2026. április 4-én mutatta be, és Ubuntu 24.04 LTS rendszeren próbálta ki.

## Mit tud

A Skyscraper a Bluesky parancssori használatának alapjait fedi le. Lehet vele görgetni az idővonalat, bejegyzést írni, válaszolni, megosztani, kedvelni, profilokat megnyitni és szálakat követni. Minden billentyűzetről megy: a nyilakkal és az Enterrel lehet mozogni, az Esc pedig visszalép.

Az OMG! Ubuntu egyértelművé teszi, hogy ez nem teljes értékű kliens. A Skyscraper nem tud képeket megjeleníteni, még az olyan, képek rajzolására képes terminálokban sem, mint a Kitty. Nincs értesítési panelje, és közvetlen üzeneteket sem kezel.

## Telepítés Ubuntun

A projekt elsősorban macOS-t céloz, ott Homebrew-val telepíthető. Linuxon forrásból kell lefordítani. Az OMG! Ubuntu lépései Ubuntuhoz:

- az eszközök telepítése: `sudo apt install rustup build-essential pkg-config libssl-dev`
- a tároló klónozása a GitHubról
- `rustup default stable`
- fordítás a `cargo build --release` paranccsal, a futtatható fájl a `target/release/` mappába kerül

Ha a futtatható fájlt a `~/.local/bin` mappába tesszük, a `skyscraper` bármely könyvtárból indítható. Ha az apt-ből telepített rustup gondot okoz, a rustup.rs hivatalos telepítője a másik lehetőség.

## Bejelentkezés

Első indításkor a Skyscraper Bluesky-felhasználónevet és alkalmazásjelszót kér. Ez nem a fiók jelszava. Alkalmazásjelszót a Bluesky adatvédelmi és biztonsági beállításaiban lehet létrehozni, és külön visszavonható, így külső program soha nem látja a fő jelszót.

## Más terminálos lehetőségek

Nem a Skyscraper az egyetlen módja annak, hogy böngésző nélkül használjuk a Blueskyt. Az OMG! Ubuntu megemlíti a Go nyelven írt bsky klienst, amely szkriptekhez jobban illik, és a Rustban írt Perch-öt, amely a Blueskyval és a Mastodonnal is működik.

## Miért fontos

A Bluesky nyílt AT Protocolja megkönnyíti, hogy független fejlesztők saját klienst írjanak. Az olyan terminálos kliensek, mint a Skyscraper, könnyűek, SSH-n keresztül is gyorsan használhatók, és azoknak valók, akik napjuk nagy részét parancssorban töltik. A forráskód a [Skyscraper GitHub-tárolójában](https://github.com/CameronBanga/cli-2026-skyscraper_command_line) érhető el.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/skyscraper-bluesky-terminal-client-linux), 2026. április 4.
