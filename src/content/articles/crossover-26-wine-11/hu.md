---
title: "Wine 11.0-val és NTSync támogatással jelent meg a CrossOver 26"
description: "Több Windowsos programot és játékot futtat."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, játékok, Wine]
date: 2026-02-10 22:15
---

A CodeWeavers kiadta a CrossOver 26-ot, a Wine fizetős változatát, amellyel Windowsos játékok és alkalmazások futtathatók Linuxon és macOS-en. Az OMG! Ubuntu 2026. február 10-én számolt be a kiadásról. Az új verzió a 2026 januárjában megjelent stabil Wine 11.0-ra épül, amely több mint 6000 változtatást és javítást hozott.

## Újdonságok Linuxon

Linuxon a CrossOver 26 támogatja az NTSync-et, egy kernelmeghajtót, amely a Windows szálszinkronizálási módszerét utánozza. Ez érezhetően javíthatja a windowsos játékok és alkalmazások teljesítményét. Az NTSync a 6.14-es és újabb Linux-kernelekben érhető el, bár a disztribúciók eltérően állíthatják be. A kiadás továbbfejlesztett Wayland-meghajtót is tartalmaz fogd és vidd támogatással.

## Erős macOS-fókusz

Az OMG! Ubuntu szerint a kiadás nagyrészt a macOS-re összpontosít. Frissíti azokat a grafikus fordítórétegeket, amelyekkel a DirectX-es játékok más rendszereken is futnak: a D3DMetal 3.0 a DirectX-et az Apple Metal felületére, a vkd3d 1.18 a DirectX 12-t Vulkanra fordítja, emellett frissült a DXMT 0.72 és a Wine Mono 10.4.1 is. A CodeWeavers a Macen már működő címek között említi a Helldivers 2-t többjátékos móddal, a God of War Ragnaröket és a Final Fantasy VII Rebirth-öt. A CodeWeavers saját kompatibilitási oldala szerint a Cronos: The New Dawn települ, de nem fut.

A linuxos játékhoz az OMG! Ubuntu a ProtonDB-t ajánlja, a szintén Wine-ra épülő Valve Proton közösségi adatbázisát.

## Ár és licenc

A CrossOver 12 hónapnyi támogatással és frissítésekkel 60 fontba kerül, korlátozott ideig 26 százalékos kedvezménnyel. Ingyenes próbaverzió is van, és aki a lejárat után 30 napon belül megújít, 50 százalék kedvezményt kap. A támogatás lejárta után a telepített verzió tovább működik, csak frissítések és technikai támogatás nélkül. Az érvényes támogatással rendelkező ügyfelek már most frissíthetnek.

## Miért fontos

A CodeWeavers a Wine projekt egyik fő hozzájárulója, és a CrossOver eladásai segítik ennek a munkának a finanszírozását. A CrossOverhez készült fejlesztések visszakerülnek a Wine-ba, onnan pedig a Protonba és a Steam Deckre. 2025 végén megjelent a CrossOver ARM64-es Linuxra szánt előzetese, és a Wine 11 WOW64-támogatása segíthet abban, hogy később stabil ARM-változat is legyen.
Erről írt még: [CodeWeavers](https://www.codeweavers.com/blog/mjohnson/2026/02/10/crossover-26-cures-artificial-incompatibility-with-windows-games-on-mac)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/crossover-26-released), 2026. február 10.
