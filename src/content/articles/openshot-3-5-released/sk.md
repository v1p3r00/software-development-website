---
title: "OpenShot 3.5 prináša novú časovú os a panel kľúčových snímok"
description: "Vývojári ho označujú za jedno z najväčších vydaní editora."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Strižňa videa v rozhlasovej stanici"
coverCredit: "Foto: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-správy, kreatívne nástroje, video, open source]
date: 2026-03-21 03:45
---

Vyšiel OpenShot 3.5, nová verzia slobodného a otvoreného editora videa. OMG! Ubuntu o vydaní informoval 21. marca 2026. Vývojári ho označujú za jedno z najväčších vydaní v 18-ročnej histórii projektu. Hlavnými zmenami sú nová predvolená časová os, maskovanie pre všetky video efekty a deklarované zrýchlenie.

## Nová časová os

OpenShot 3.5 robí predvolenou novú časovú os postavenú na QtWidgets. Predtým bola dostupná v testovacích zostaveniach. Nová časová os zachováva všetky funkcie starej a pridáva panel kľúčových snímok, ktorý uľahčuje zobrazenie a úpravu animačných bodov klipov a efektov.

## Efekty a zvuk

Všetky video efekty teraz podporujú maskovanie s novými ovládacími prvkami masky, takže efekt sa dá obmedziť na časť obrazu. Nový efekt chroma key na odstránenie zeleného alebo modrého pozadia ponúka jemnejšie okraje.

Práca so zvukom je rýchlejšia a nové zvukové prechody uľahčujú prelínanie medzi klipmi.

## Rýchlosť a export

Podľa vývojárov je OpenShot 3.5 až o 35 percent rýchlejší ako staršie verzie, pričom už predchádzajúce vydanie zrýchlilo približne o 32 percent. Joey Sneddon z OMG! Ubuntu odporučil čísla bez vlastného testovania neprijímať bez výhrad.

Export má podľa vývojárov vytvárať menšie súbory vo vysokej kvalite. Pri animovaných titulkoch, ktoré OpenShot vytvára cez Blender, je teraz predvolene zapnuté vykresľovanie na GPU.

## Experimentálne nástroje AI

Vydanie obsahuje experimentálnu integráciu s ComfyUI, uzlovým nástrojom na spúšťanie AI modelov pre obraz a video. OpenShot jasne uvádza obmedzenia. Minimálne požiadavky sú NVIDIA RTX 5070 s 12 GB alebo lepšia, procesor triedy Ryzen 9 5900, 64 GB RAM a 200 GB voľného miesta na disku a vývojári varujú, že úlohy sa budú zasekávať, zlyhávať a dávať nestabilné výsledky.

## Pod kapotou

OpenShot stojí na vlastnej knižnici v C++ s názvom libopenshot a stále používa Qt 5, pričom prechod na Qt 6 prebieha. Vydanie prináša aj opravy chýb vo všetkých podporovaných systémoch: Linux, Windows a macOS.

## Inštalácia na Linuxe

Na webe OpenShot je k dispozícii samostatný AppImage. Používatelia Ubuntu, Linux Mint a Pop!_OS môžu použiť oficiálne PPA:

sudo add-apt-repository ppa:openshot.developers/ppa
sudo apt update && sudo apt install openshot-qt python3-openshot

Nové verzie sa do PPA môžu dostať až o týždeň či dva.

## Prečo je to dôležité

Na Linuxe OpenShot súperí s bezplatnými editormi ako Kdenlive a Shotcut. Nová časová os a deklarované zrýchlenie sú zmeny, ktoré si väčšina používateľov všimne ako prvé.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/openshot-3-5-released), 21. marca 2026
