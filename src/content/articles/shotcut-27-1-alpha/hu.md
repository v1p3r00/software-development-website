---
title: "Vulkan-alapú feldolgozást és választható AI-segédet kap a Shotcut 27.1"
description: "Megjelent az ingyenes videóvágó alfa verziója. A dekódolás, a szűrők és az exportálás is futhat a videokártyán, az AI-csevegés pedig alapból ki van kapcsolva."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Vágószoba egy rádióállomáson"
coverCredit: "Fotó: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-hírek, creative-tools, video-production]
date: 2026-12-28 07:05
image: /articles/shotcut-27-1-alpha/share-hu.jpg
---

Kipróbálható az ingyenes Shotcut videóvágó következő nagy verziójának előzetese. A 27.1 alfa 2026. december 26-27-én került fel a GitHubra. Új feldolgozási módja a Vulkanon keresztül a videokártyát dolgoztatja, és kapott egy Coproducer nevű panelt is, amelyben az AI-funkciók választhatók. A stabil kiadást a fejlesztők 2027. január végére ígérik.

## Mindent a videokártya végez

A Vulkan olyan közös felület, amelyen keresztül a programok különböző gyártók videokártyáit használhatják. Az új módban a dekódolás, a szűrők, az előnézet és a kódolás is a kártyán maradhat, Windowson, Linuxon és macOS-en egyaránt. A szűrők 16 bites lebegőpontos számokkal dolgoznak, így több egymásra rakott effekt után is több részlet marad meg. A Phoronix szerint a megoldás a libplacebo könyvtárra épül.

A módot a beállításokban, a Settings > Processing Mode > Linear 10-bit (GPU/CPU) > Vulkan (New) útvonalon kapcsolhatod be. Egyelőre kísérleti. A kiadási jegyzet azt tanácsolja, hogy Nvidia-kártyával Windowson vagy Linuxon kapcsold ki az exportálásnál a párhuzamos feldolgozást.

Már több mint húsz szűrőnek van Vulkanos változata. Köztük van a méretezés, a vágás, a maszkok, a 3D LUT, a színezés, az elmosás, az élesítés, a ragyogás és az időátképezés. A HDR-anyagot többféle módszerrel lehet hagyományos kijelzőre alakítani, egy új szűrő pedig az ellenkező irányt, az SDR-ből HDR-be alakítást végzi.

A régebbi OpenGL/Movit mód elavultnak számít. A kiadási jegyzet szerint valamikor 2027-ben valószínűleg ki is kerül a programból.

## Coproducer, AI-jal vagy anélkül

A Coproducer panel AI nélkül is használható. Lehet vele keresni a felhasználói útmutatóban, és olyan szkripteket futtat, amelyek automatizálják az idővonalat, a lejátszási listát, a szűrőket, a feliratokat és az exportálást. Öt mintaszkript is jár hozzá, az egyik például átmeneteket szúr be.

Erre két AI-funkció építhető:

- Csevegés, amely OpenAI-kompatibilis szolgáltatáshoz vagy a saját gépeden, llama.cpp-vel futó modellhez kapcsolódik. Meg tudja nézni a projektet, keres az útmutatóban és a fórumon, és szerkeszteni is tud.
- Helyi MCP-szerver, amelyen át külső AI-eszközök olvashatják és módosíthatják a projektet. A módosítások visszavonhatók.

A kiadási jegyzet szerint minden AI-funkciót neked kell bekapcsolnod, beállítás nélkül semmi nem fut és nem csatlakozik sehová.

## Kisebb változások, amelyeket észreveszel

- Simábban indul a lejátszás, és gyorsabb az idővonal húzása, mert ilyenkor csak a kulcsképkockákat dolgozza fel.
- Az animációk ismételhetők, az egyszerű kulcskockák pedig saját gyorsulási görbét kapnak.
- Új mozgáselmosás-szűrő került be.
- A Delete és a Backspace már csak akkor töröl klipet, ha az idővonal az aktív, így kevesebb a véletlen törlés.
- A médiaformátumokat kezelő FFmpeg a 9.1-es verzióra frissült.

Windowson egy javítás külön figyelmet érdemel. A telepítő már nem töröl fájlokat, ha egy meglévő, nem a Shotcuthoz tartozó mappát adsz meg neki.

## Mások is erre mennek

A Phoronix megjegyzi, hogy egy másik ingyenes vágóprogram, az OpenShot 4.3 is nemrég kapott teljes Vulkanos videófeldolgozást.

## Mit jelent ez neked

Az alfa verzió tesztelésre való. Csak akkor telepítsd, ha az új módot próbálnád ki, készíts másolatot a projektjeidről, és fizetős munkát ne nyiss meg benne. Ha most az OpenGL/Movit módot használod, egy rövid projekten már érdemes kipróbálnod a Vulkanost. Nézd meg, hogy megvannak-e benne a megszokott szűrőid, és ugyanolyan-e az exportált kép.

Ha zavar az AI egy vágóprogramban, nincs mit kikapcsolnod. A csevegés addig nem működik, amíg meg nem adsz egy szolgáltatást vagy el nem indítasz egy helyi modellt.

Források: [Shotcut 27.1 alfa, kiadási jegyzet](https://github.com/mltframework/shotcut/releases/tag/v26.12.26), [Phoronix](https://www.phoronix.com/news/Shotcut-27.1-Alpha)
