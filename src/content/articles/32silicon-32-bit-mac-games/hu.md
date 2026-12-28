---
title: "Régi 32 bites Mac-játékokat futtat Apple chipen az ingyenes 32Silicon, Rosetta nélkül"
description: "A fejlesztő által kipróbált játékok közt van a Portal 2, a BioShock Infinite és a DiRT 3. macOS 14 vagy újabb kell hozzá, és a játék saját példánya."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Apple Mac mini asztali számítógép"
coverCredit: "Fotó: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-hírek, gaming, apple]
date: 2026-12-28 07:14
image: /articles/32silicon-32-bit-mac-games/share-hu.jpg
---

Újra elindulhatnak a régi, 32 bites Mac-játékok az Apple saját chipjeire épülő gépeken. Ezt a 32Silicon nevű ingyenes, nyílt forráskódú alkalmazás teszi lehetővé, amelyet Jackson Dam fejlesztő december 26-án adott ki. A Notebookcheck szerint egy nappal később már a 0.1.5-ös verzió is megjelent, és ezzel a Batman: Arkham Asylum és az Age of Wonders III is működik.

Az Apple 2019-ben, a macOS Catalinában szüntette meg a 32 bites programok támogatását. Azóta sok megvásárolt Mac-játék nem indul el, hiába van ott a Steam-könyvtárban.

## Hogyan működik

Az Apple saját fordítórétege, a Rosetta csak 64 bites inteles programokat kezel, ezért itt önmagában nem segít. Az Apple ráadásul fokozatosan kivezeti. A Notebookcheck szerint a macOS 28-tól már csak bizonyos régebbi játékokkal működik majd.

A 32Silicon más utat választ. Futás közben fordítja le a játék inteles utasításait Arm-kódra. Emellett nagyjából 18 900 rendszerfüggvényt pótol a Mac OS X 10.6 korából, amelyek közül sokat át kellett alakítani, vagy az Apple nyilvános dokumentációja alapján újra kellett írni. Az OpenGL-es grafikát a Metal rajzolja ki.

A kód MIT-licenccel érhető el, és a szerző közlése szerint az Apple kódját nem fejtették vissza hozzá.

## Mely játékok futnak

A fejlesztő 16 kipróbált játékot sorol fel, köztük ezeket:

- Portal és Portal 2
- BioShock Infinite
- DiRT 3 és GRID 2
- Surgeon Simulator 2013
- PopCap-játékok, például a Peggle, a Bejeweled 3, a Zuma's Revenge és a Plants vs. Zombies

A beszámolók szerint a Left 4 Dead 2 és a Half-Life egy régebbi változata is elindul. Néhány hagyományos program is működik, például az iMovie HD 6, a QuickTime Player 7 és a Firefox 45.

A fejlesztő saját mérésében a Portal 2 átlagosan 531 képkockát ért el másodpercenként 1920x1080-as felbontásban, M4-es Mac minin. A Wine-nal futtatott windowsos változat 116-ot. A Notebookcheck ezeket a számokat nem ellenőrizte. Az ár a memória: a 32Silicon 2231 MB-ot használt, több mint kétszer annyit, mint a windowsos verzió.

## Korlátok és korai hibák

Néhány napos projektről és 0.1.5-ös verzióról van szó. Egy felhasználó azt jelezte, hogy a LEGO Star Wars: The Complete Saga továbbra is összeomlik. Egy másik M2 Max gépen, korábbi verzióval nagyjából 80 képkockát mért a DiRT 3-ban, de torz hanggal.

A kontrollerek támogatása egyenetlen. A PowerPC-s programok nem futnak, és azok a játékok sem, amelyek másolásvédelme saját rendszermagbővítményt igényel. A minimum a macOS 14, de a fejlesztő eddig csak macOS 27-en próbálta ki.

## Mit jelent ez neked

Ha vannak régi Mac-játékaid a Steamen, a próba csak egy kis időbe kerül. Minden játékból saját példány kell, mert az alkalmazásban nincsenek játékfájlok, és a Steam tulajdonjog-ellenőrzését sem kerüli meg. Válaszd ki a játékot a Steam Games részben, kattints a Patch gombra, és hagyd futni a Steamet. A Restore gomb visszaállítja az eredetit.

Előtte három dologra figyelj:

- **Az alkalmazást az Apple nem hitelesítette.** Egyszer engedélyezned kell a rendszerbeállítások adatvédelmi és biztonsági részében. Csak a projekt saját GitHub-oldaláról töltsd le.
- **Kerüld a védett online szervereket.** Senki sem tudja, hogyan reagál a Valve csalásellenes rendszere a módosított játékra, és egy tiltás a fiókodat érintheti.
- **Csak megbízható játékot futtass.** A módosított játék olvashatja és át is írhatja a fájljaidat.

Források: [Notebookcheck](https://www.notebookcheck.net/Free-app-runs-old-32-bit-Mac-games-such-as-Portal-2-on-Apple-silicon-without-Rosetta.1489157.0.html), [32Silicon a GitHubon](https://github.com/JacksonDam/32Silicon)
