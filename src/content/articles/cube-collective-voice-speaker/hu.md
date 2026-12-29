---
title: "Voice Cube: nyomtatható, nyílt forrású okoshangszóró Home Assistanthoz"
description: "A 120 mm-es kocka magán az eszközön ismeri fel az ébresztőszót, és infrás meg 433 MHz-es készülékeket is vezérel. A tervei és a firmware-je nyilvános."
cover: "/images/library/lib-creative-audio/cover.webp"
coverAlt: "Hangkeverőpult tolószabályzói"
coverCredit: "Fotó: Lchader / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Audio_mixer_close_up.jpg"
tags: [it-hírek, maker, okosotthon, esp32]
date: 2026-12-29 07:02
image: /articles/cube-collective-voice-speaker/share-hu.jpg
---

Florian Rossmark közzétette a Voice Cube terveit. Ez egy okoshangszóró Home Assistanthoz, amelyet otthon kinyomtathatsz és összerakhatsz. A Hackaday 2026. december 28-án mutatta be. A 120 mm-es kockában ESP32-S3 chip dolgozik, és az elképzelés szerint minden szobába ugyanaz a kivitel kerülhet.

## Mit tud

Kimondod az ébresztőszót, a kocka pedig a saját chipjén felismeri. Ezután a hangodat a Home Assistantnak küldi, vagyis annak az ingyenes okosotthon-szoftvernek, amely egy otthoni gépen fut. A kocka hallgat és megszólal, a szerver pedig kitalálja, mit szeretnél. A tetejére koppintva is felébresztheted.

A mikrofont egy fizikai kapcsolóval némíthatod el, ezt piros fény jelzi.

Több más eszköz feladatát is átveszi:

- **Érzékelők:** hőmérséklet, páratartalom és fény, opcionálisan radar, amely megállapítja, van-e valaki a szobában.
- **Távirányítás:** infravörös adó és vevő, valamint CC1101 rádió a 433 MHz-es készülékekhez. A projekt oldala a tévét, a ventilátort és a karácsonyfa fényeit említi példának.
- **Fények:** 12 LED-es gyűrű egy áttetsző belső doboz mögött, amely sötétben magától halványabb lesz.
- **Bluetooth-közvetítő:** a közeli Bluetooth-eszközök jeleit továbbítja a Home Assistantnak.

## Mennyi munka megépíteni

Ez annak való, aki magabiztosan forraszt. Egyedi nyomtatott áramkör kell hozzá, és a Hackaday szerint a hangszóró meg a mikrofon üregével gondosan kell bánni. A neoprén tömítéseket kézzel kell kivágni, ehhez sablont találsz a leírásban.

A 3D-nyomtatott elemekhez nem kell támaszték. A sötét ház PLA-ból vagy PETG-ből készülhet, a világító részek átlátszó PETG-ből. A készítő azt javasolja, hogy előbb egy kis illesztési próbát nyomtass, és csak utána a rengeteg fénybetétet.

A firmware ESPHome-ra épül. Egy közös csomagból és szobánként egy kis beállítófájlból áll, így a második vagy harmadik kocka beállítása már kevesebb munka lehet.

## Licencek és fájlok

A firmware MIT, a hardver CERN-OHL-S 2.0, a kézikönyv CC BY-SA 4.0 licencű. A tárolóban nyomtatható fájlokat, OpenSCAD-forrást, KiCad-fájlokat és a panel gyártásához szükséges adatokat találsz. A projekt nevére és logójára a licencek nem vonatkoznak.

## Korlátok

A panelnek két változata van. Az INMP441 mikrofonos A változat elkészült, és napi használatban van. A Seeed Studio ReSpeaker Lite moduljára épülő B változatot megtervezték és legyártották, de még nem próbálták ki. A gyors útmutató is az A rendelését kéri.

Az általunk olvasott oldalak nem adnak meg teljes alkatrészárat, és mérést sem arról, hogy a kocka milyen jól hall messziről vagy zajban. Az adatvédelem a Home Assistant beállításaitól is függ. Ha felhős szolgáltatást kötsz a hangfeldolgozásba, a beszéded elhagyja a lakást.

## Mit jelent ez neked

Ha már használsz Home Assistantot, és van 3D-nyomtatód, ez egy jól dokumentált téli projekt. Először egyetlen kockát építs, használd néhány hétig, és csak utána rendelj alkatrészt a többi szobába.

Ha forrasztás nélkül szeretnél hangvezérlést, egy kész Home Assistant-eszközzel gyorsabban célba érsz. A 433 MHz-es adó használata előtt nézd meg a helyi szabályokat is, és csak a saját készülékeidet vezéreld.

Források: [Hackaday](https://hackaday.com/2026/12/28/the-cube-collective-is-listening/), [Voice Cube a GitHubon](https://github.com/rossmarkflo/voice-cube)
