---
title: "Visszagörgetési kereséssel és görgetősávval jelent meg a Ghostty 1.3"
description: "A terminál azt is jelzi, ha egy hosszú folyamat véget ér."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, nyílt forráskód, fejlesztőeszközök]
date: 2026-03-10 23:15
---

Megjelent a Ghostty 1.3.0, a Zig nyelven írt nyílt forrású terminálemulátor új verziója. Az OMG! Ubuntu 2026. március 10-én számolt be róla. Hat hónapnyi munka eredménye, 180 közreműködő több mint 2800 commitjával, a fő újdonságok pedig a görgetési előzményekben való keresés és a natív görgetősávok.

## Keresés és görgetősávok

Megérkezett két leginkább kért funkció. A terminál kimenetében mostantól Linuxon Ctrl+Shift+F, macOS-en Cmd+F billentyűvel lehet keresni, a billentyűparancsok módosíthatók. Ebben a kiadásban a keresés csak a látható területen lévő szövegben talál egyezést, a teljes görgetési előzményben még nem.

A projekt szerint a keresés egy külön szálon fut, a terminál be- és kimenetével párhuzamosan, így nem lassítja a kimenetet. A szál a keresés bezárásakor leáll.

A Ghostty natív rendszergörgetősávokat is kap, ezek most minden felhasználónál be vannak kapcsolva. Ubuntun átfedő görgetősávként jelennek meg, csak akkor látszanak, ha az egér a közelükben van.

## Egyéb újdonságok

- értesítés egy parancs befejeződésekor, a konfigurációs fájlban állítható hanggal, értesítéssel, késleltetéssel és fókuszviselkedéssel
- click-events, amellyel kattintással mozgatható a kurzor a parancssorban Fish, Nushell, Zsh és más shellek alatt
- az OSC 133 teljesebb megvalósítása, ezek a vezérlőszekvenciák jelölik a promptot és a parancsok kimenetét
- osztott panelek átrendezése húzással, egyelőre macOS-en, GTK-támogatás tervben

## Linuxos változások

A linuxos változat kétujjas húzással vált lapot, új -e és --working-directory parancssori kapcsolókat, helyes ablakközépre igazítást egyedi méretnél, a GNOME középső gombos beillesztési beállításának tiszteletben tartását és működő XKB-billentyűkiosztást kap.

## Gyorsabb megjelenítés

A funkciók mellett a kiadás több száz teljesítményjavítást tartalmaz. A jobb be- és kimenetkezelés és az újratervezett renderelő kétszer-ötször rövidebbre csökkenti azt az időt, amíg a terminál zárolva van, ami nagy terhelésnél is egyenletes kimenetet segít.

## Telepítés

A Ghostty macOS-en, Linuxon és FreeBSD-n fut, Windowson nem. macOS-re hivatalos, beépített frissítést tartalmazó változat van, Homebrew-n keresztül is. Linuxra még nincs hivatalos csomag. Folyamatban van a Ghostty felvétele az Ubuntu tárolójába, de az Ubuntu 26.04 LTS-be valószínűleg nem kerül be. Addig közösségi DEB, AppImage, nem hivatalos snap, az Ubuntu 24.04-hez és 25.10-hez közösségi PPA (ppa:mkasberg/ghostty-ubuntu) vagy forrásból fordítás közül lehet választani.

## Háttér

A Ghosttyt a HashiCorp társalapítója, Mitchell Hashimoto hozta létre, az 1.0-s verzió 2024 decemberében jelent meg. Célja, hogy gyors és funkciógazdag legyen, miközben minden platformon a natív felületet használja, Linuxon GTK-t, macOS-en SwiftUI-t.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ghostty-1-3-terminal-brings-big-new-features), 2026. március 10.
