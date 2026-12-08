---
title: "Shotcut 25.12 pridáva plnú 10-bitovú úpravu videa"
description: "Prináša aj lineárne spracovanie farieb a lepšie hardvérové kódovanie na Linuxe."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Strižňa videa v rozhlasovej stanici"
coverCredit: "Foto: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-správy, kreatívne nástroje, video, open source]
date: 2025-12-31 01:45
---

Vyšiel Shotcut 25.12, najnovšia verzia bezplatného open-source video editora, ktorá prináša podporu 10 bitov aj do spracovania na CPU. OMG! Ubuntu o vydaní informoval 30. decembra 2025. Shotcut beží na Linuxe, macOS a Windows.

## 10 bitov na procesore

Doteraz sa pri 10-bitových klipoch v Shotcute dali používať len GPU efekty alebo niekoľko základných CPU filtrov bez prechodov a kompozície. Vo verzii 25.12 väčšina CPU filtrov, prechodov a režimov miešania funguje s 10- aj 12-bitovými zdrojmi. Niekoľko filtrov kvôli obmedzeniam externých knižníc stále pracuje v 8 bitoch.

## Lineárne spracovanie farieb

Vydanie prináša štyri režimy spracovania: natívny 8-bitový CPU, natívny 10-bitový CPU, lineárny 10-bitový CPU a experimentálny lineárny 10-bitový GPU/CPU. Podľa vývojárskeho tímu dávajú lineárne režimy presnejšie výsledky pri orezávaní a zmene veľkosti, sú však pomalšie a ich zrýchlenie je naplánované na ďalšie vydanie. Program už vie zobraziť aj len filtre, ktoré fungujú v aktuálnom režime.

## Ďalšie zmeny

- Vizuálny prehliadač predvolieb pre HTML generátor s dvoma novými predvoľbami "Chrome" a "Neon Flux"
- Hardvérové kódovanie NVIDIA NVENC pri nahrávaní obrazovky na Linuxe pod X11
- Podpora titulkov mov_text a SSA pri extrakcii titulkov
- Vylepšený kodér VA-API v balíkoch AppImage a Snap
- Upravené predvoľby VP8 a VP9 WebM

Opravy riešia pokazené prelínačky, zlyhania exportu pri názvoch súborov so špeciálnymi znakmi a problémy s alfa kanálom pri vnorených klipoch.

Shotcut sa dá stiahnuť zo shotcut.org, na Linux ako binárka, AppImage, Flatpak alebo Snap.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2025/12/shotcut-25-12-released-cpu-pipeline-improvements), 31. decembra 2025
