---
title: "Az NVForever 64 bites motorra viszi a Fallout: New Vegast"
description: "A modderek csapata hónapokig dolgozott a portoláson, és most új verziót adott ki."
cover: "/images/library/lib-modding-case/cover.webp"
coverAlt: "Két casemodder egyedi számítógépet épít egy kiállításon"
coverCredit: "Fotó: D-Kuru / Wikimedia Commons, CC BY-SA 3.0 at"
coverSource: "https://commons.wikimedia.org/wiki/File:Case_modding-case_modders_-_gamescom_2009_PNr%C2%B00146.JPG"
tags: [it-hírek, játékok, modding]
date: 2026-12-07 15:15
---

Az NVForever, a Fallout: New Vegas rajongók által készített helyettesítő motorja elérte a 0.9.2-es verziót. A projekt a játék motorját a nulláról építi újra modern, Rust nyelven írt 64 bites programként, a játékosok pedig a saját példányuk adatfájljait használják hozzá. A DSOGaming december 7-én írt a kiadásról.

## Mi az NVForever

A projekt saját leírása szerint a Fallout: New Vegas mögötti motor nyílt forrású, tiszta szobás újraimplementációja, amelyet Rustban írtak a nulláról. Nem tartalmaz Bethesda-tartalmat. A felhasználók a saját, legálisan megvásárolt példányuk Data mappájára irányítják, a program pedig módosítás nélkül olvassa ezeket a fájlokat. Az RPG Codex egy korábbi bejegyzése szerint nincs benne Bethesda-, Obsidian- vagy Gamebryo-kód, és nyilvános dokumentáció, valamint az eredeti játék megfigyelése alapján írták. A megközelítés hasonló az OpenMW-hez, a The Elder Scrolls III: Morrowind nyílt forrású motorjához.

Az eredeti, 2010-es játék 32 bites motoron fut, ami korlátozza a használható memóriát, és gyakran okoz összeomlást erősen modolt telepítéseknél. Egy 64 bites újraimplementáció megszünteti ezt a korlátot.

## Funkciók

Az NVForever már olvassa a játék archívumait, pluginjait, modelljeit, textúráit és animációit, és fizikával, MI-vel, harccal, párbeszédekkel, küldetésekkel és szkriptekkel tölti be a Mojave-sivatagot. Támogatja a klasszikus V.A.T.S.-t és egy Mark and Fire módot is. A grafikai beállítások között van FSR 3.1, DLSS, HDR és volumetrikus felhők. A 0.9.0-s verzió legfeljebb hatfős kooperatív módot és osztott képernyőt hozott. Van fotómód is, és kísérleti jelleggel az eredeti játék mentései is átalakíthatók. Az indítóprogramban modkezelő, Mod Organizer 2 támogatás és a népszerű Stewie's Tweaks is van.

Néhány dolog még hiányzik. Az NVSE szkriptbővítő teljes támogatása, amelyre sok nagy modnak szüksége van, még nincs kész, és a V.A.T.S.-ből hiányoznak az erős támadások és az aknák.

## Követelmények

A játékosoknak a Fallout: New Vegas 1.4.0.525-ös verziójára van szükségük minden DLC-vel. Csak a Steam-változatot tesztelték. A motor 64 bites Windows 10-en és 11-en, valamint 64 bites Linuxon fut, a Steam Decket is beleértve. Az Apple Silicon Macek és az Android kísérleti támogatást kaptak, de hivatalos letöltés nincs hozzájuk. Vulkan vagy DirectX 12 támogatású videókártya kell, és a játékon felül nagyjából 10 GB tárhely. Az FSR-hez Vulkan, a DLSS-hez Windows és Nvidia RTX kártya kell.

Az NVForever GPL-3.0-or-later licenc alatt jelent meg. A LootJunkieAzza nevű GitHub-fiók tartja karban, szabadidőben készül, külső közreműködők segítségével. Az indítóprogram telepíti a frissítéseket, és megtartja az előző verziót a visszaálláshoz.

Lásd az [NVForever weboldalát](https://nv-forever.com/) és a [GitHub-kiadásokat](https://github.com/LootJunkieAzza/NVForever/releases).

Forrás: [DSOGaming](https://www.dsogaming.com/mods/nvforever-brings-fallout-new-vegas-to-a-64-bit-engine/), 2026. december 7.
