---
title: "55 százalékot gyorsult egy év alatt Linuxon az Intel Arc B580 a Phoronix tesztjében"
description: "Ugyanazt a videokártyát és gépet négy Ubuntu-rendszerrel mérték végig. A többletet az új kernel, a Mesa és a Jay shaderfordító hozta, nem új hardver."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passzív hűtésű videokártya HDMI kimenettel"
coverCredit: "Fotó: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-hírek, hardware, linux]
date: 2027-01-02 07:34
image: /articles/intel-arc-b580-55-percent-faster-linux/share-hu.jpg
---

55 százalékkal gyorsabb Linuxon az Intel Arc B580 videokártya, mint az egy évvel korábbi szoftverekkel. Ez a végeredménye annak az összehasonlításnak, amelyet Michael Larabel közölt a Phoronixon 2026. december 31-én. A kártya és a számítógép végig ugyanaz maradt, a különbség tehát a kernelből és a grafikus meghajtókból jön.

Larabel röviden foglalja össze: „Az Intel Arc B580 teljesítménye 55 százalékkal nőtt az elmúlt egy évben.”

## Négy szoftververzió, egy gép

A tesztgépben Intel Core Ultra 7 270K Plus processzor és Arc B580 dolgozott. Négy összeállítást mértek végig:

- **Ubuntu 25.10** Linux 6.17-tel és Mesa 25.2-vel, ez volt a kiindulópont
- **Ubuntu 26.04 LTS** Linux 7.0-val és Mesa 26.2-vel
- **Ubuntu 26.10** Linux 7.3-mal és Mesa 26.2-vel
- **kézzel frissített Ubuntu 26.10** a Linux 7.5 fejlesztői változatával és Mesa 26.3-mal

A Phoronix szerint az Ubuntu 25.10 volt az első kiadás, amellyel az Intel B sorozatú kártyái külön bütykölés nélkül is jól működtek. Az összehasonlítás tehát nem egy hibás meghajtóról indul.

## Programonként eltér a nyereség

A grafikonokat a Wccftech foglalta össze. A fontosabb 4K-s eredmények, a legújabb rendszert az Ubuntu 25.10-hez mérve:

- **Cyberpunk 2077:** beállítástól függően 30-40 százalékkal gyorsabb
- **HITMAN 3:** Ultra beállításon 44 százalékkal gyorsabb, átlagosan 81,28 FPS
- **Vulkan sugárkövetéses teszt:** a korábbi eredmény 2,36-szorosa

A DDraceNetwork és a YQuake2 is sokat gyorsult. A tudományos adatokat megjelenítő ParaView kisebb mértékben javult.

A Batman: Arkham Knight kilógott a sorból. A legfrissebb szoftverrel shaderhibák jelentek meg benne, és gyorsabb sem lett. A legjobb eredményét, 78,36 FPS-t az alap Ubuntu 26.10 adta. Larabel arra gyanakszik, hogy a Jayben, az Intel új shaderfordítójában maradt egy hiba.

## Honnan jön a sebesség

A tesztet a Jay megjelenése indokolta. A shaderfordító a játékok kis programjait alakítja át a grafikus chip utasításaivá. A Mesa 26.3 óta alapból a Jay dolgozik a régebbi BRW helyett, a kettőt [korábban már összevetettük](/hu/articles/intel-jay-compiler-linux-gaming/).

Az 55 százalék azonban nem csak a Jay érdeme. A teszt egy teljes év kernel- és Mesa-fejlesztését fogja át, és nem választja szét, melyik rész mennyit hozott.

A szám a Windowsról sem mond semmit. A ComputerBase decemberben [két év windowsos meghajtóit](/hu/articles/intel-arc-b580-two-years-drivers/) mérte össze, és sugárkövetés nélkül átlagosan 16 százalékos gyorsulást talált. Mások voltak a játékok, a beállítások és a kiindulópont is, ezért a két érték közvetlenül nem vethető össze.

## Mi következik

Larabel 2027-re további optimalizálást vár. Új hardver is érkezik, köztük az Xe3P grafikájú Nova Lake processzorok, amelyek linuxos támogatása ugyanezekben a meghajtókban készül.

A Linux 7.5 a teszt idején még fejlesztés alatt állt. A legtöbb felhasználóhoz csak a végleges kiadás után jut el, addig az eredmények is változhatnak valamennyit.

## Mit jelent ez neked

Ha Arc B580-at használsz Linuxon, új kártya vásárlása előtt nézd meg, melyik Mesa van a gépeden. A `glxinfo -B` parancs kiírja. A Jay a 26.3-as verziótól van alapból bekapcsolva.

A gyorsan frissülő disztribúciók kapják meg először az új verziókat. Ubuntu LTS-en biztonságosabb megvárni a hivatalos hardverfrissítéseket, mint fejlesztői kernelt tenni arra a gépre, amelyen dolgozol.

Ha frissítés után képhibát látsz egy játékban, ahogy itt a Batman: Arkham Knight esetében történt, térj vissza a régebbi verzióra, és jelezd a hibát a Mesa fejlesztőinek.

Forrás: [Phoronix](https://www.phoronix.com/review/intel-arc-battlemage-linux-2026), [Wccftech](https://wccftech.com/intel-arc-b580-gained-55-performance-in-one-year/)
