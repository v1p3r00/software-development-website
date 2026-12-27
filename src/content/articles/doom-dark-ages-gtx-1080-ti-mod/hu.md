---
title: "Egy moddal GTX 1080 Ti-n is elindul a DOOM: The Dark Ages, sugárkövető hardver nélkül"
description: "MrKrut0y nagyjából 64 FPS-t mért 1080p-ben, a legalacsonyabb beállításon. Az árnyékok és tükröződések hibásak lehetnek, az eredményt független fél nem ellenőrizte."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Gamer PC monitorral, billentyűzettel és hangszórókkal"
coverCredit: "Fotó: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-hírek, gaming, modding, nvidia]
date: 2026-12-27 07:31
image: /articles/doom-dark-ages-gtx-1080-ti-mod/share-hu.jpg
---

Egy MrKrut0y néven ismert modder kísérleti eszközt adott ki, amellyel a DOOM: The Dark Ages Nvidia GeForce GTX 1080 Ti kártyán is elindul. A játék hivatalosan sugárkövetésre képes videokártyát kér, ebben a régi modellben viszont nincs erre szolgáló hardver. A modder 1920x1080-as felbontásban nagyjából 64 képkockát mért másodpercenként, írta december 26-án a Wccftech.

A projekt neve DoomPascal, a GTX 1080 Ti Pascal nevű chipgenerációja után. A 0.2.0-s verzió érhető el a GitHubon.

## Mit teszteltek

Az eredmény magától a moddertől származik, a Wccftech szerint független mérés nem erősítette meg. A tesztgép és a beállítások:

- AMD Ryzen 5 5600 processzor
- 64 bites Windows 10, 582.78-as Nvidia driver
- a legalacsonyabb, Handheld PC nevű grafikai szint
- natív 1080p TAA élsimítással, felskálázás és képkockagenerálás nélkül

Más régi kártyákról nincs megerősített adat.

## Hogyan kerüli meg a követelményt

A DoomPascal a játék és a videokártya drivere közé ül be. Módosítja, hogy a játék milyen képességeket lát a kártyán, és a régi chipnek is érthető formára fordítja a shadereket, vagyis a képet kirajzoló kis programokat.

A legfontosabb egyszerűsítés a fénysugarak vizsgálatánál történik. Amikor a játék megkérdezi, mibe ütközik egy sugár, az eszköz sokszor azt feleli, hogy semmibe. Így a kártyának nem kell elvégeznie a számára túl nehéz munkát, de ennek látható ára van.

A projekt oldala szerint emiatt elromolhatnak az árnyékok és a tükröződések, és az is hibás lehet, hogy mi látszik a képen. A menük és az átvezetők villoghatnak. A Wccftech arra is figyelmeztet, hogy ez nem az eredetivel azonos látványú, sugárkövetés nélküli változat.

## AI segítségével készült

MrKrut0y elmondása szerint egy GPT Astra 6.3 néven megjelölt AI-modell végig részt vett a munkában, a kutatástól a kódoláson és a hibanaplók elemzésén át a dokumentációig. Ötletet adott jase212007 Thanos Wrapper nevű eszköze is, amellyel az Indiana Jones and the Great Circle futott GTX 1050 Ti-n.

A projekt nem áll kapcsolatban az id Software-rel, a Bethesdával vagy az Nvidiával.

## Mit jelent ez neked

Saját, Steamen telepített példányra van szükséged a játékból. Az indító megkeresi a játékot, menti a módosítandó fájlokat, és szabályos kilépés után visszaállítja őket. Összeomlás esetére külön helyreállítás is van. Az első indítás több percig tarthat, a shaderadatoknak pedig körülbelül 440 MB hely kell.

Kísérletként tekints rá. Ha van otthon egy GTX 1080 Ti-d, érdekes lehet kipróbálni. Ha viszont hibátlan fényekkel szeretnéd végigjátszani a játékot, maradj a hivatalosan támogatott kártyáknál. Régi GTX-et ne vegyél emiatt, mert eddig egyetlen gépen próbálták ki. Telepítés előtt mentsd el a játékállásaidat.

Források: [Wccftech](https://wccftech.com/nvidias-gtx-1080-ti-refuses-to-die-ai-assisted-doom-the-dark-ages-mod-bypasses-mandatory-ray-tracing-achieves-64-fps-at-native-1080p/), [DoomPascal a GitHubon](https://github.com/MrKrut0y/doom-dark-ages-gtx-1080-ti)
