---
title: "Robot karácsonyfa gurul el a macska elől egy Raspberry Pi 5 segítségével"
description: "Egy kamera és három különleges kerék kell hozzá: a fa felismeri a macskát, feltérképezi a szobát, és hívásra odajön. A szoftver nagyrészt nyílt forráskódú."
cover: "/images/library/lib-maker-raspberry-2/cover.webp"
coverAlt: "Raspberry Pi panel felülről"
coverCredit: "Fotó: Lucasbosch / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_B%2B_top.jpg"
tags: [it-hírek, maker, robotics]
date: 2027-01-02 07:03
image: /articles/christmas-tree-robot-avoids-cat/share-hu.jpg
---

Egy yesotech néven ismert barkácsoló mozgó robottá alakította a családi karácsonyfát, hogy az elmenekülhessen a macska elől. A projektet a Hackaday 2026. december 31-én mutatta be. A macska folyton felmászott a fára, ezért a fa kerekeket, kamerát és egy Raspberry Pi 5-öt kapott.

A teljesen feldíszített fa eligazodik a szobában, felismeri a macskát, és akkor is megindul, ha a gazdája hívja.

[Videó: yesotech robot karácsonyfája](https://www.youtube.com/watch?v=nYnUcbK_zQU)

## Mi van az ágak alatt

Az alapon három omnikerék van, szervomotorokkal hajtva. Az omnikerék peremén apró görgők ülnek, így a robot fordulás nélkül oldalra is tud menni. Egy bútorokkal teli nappaliban ez sokat ér.

Az alap a nyílt AlohaMini2 projektre épül, az pedig a Hugging Face LeRobot nevű robotikai könyvtárára. A fő alkatrészek:

- egy Raspberry Pi 5, amely a szoftvert futtatja
- egy kamera a fa közepe táján
- egy motorvezérlő és három szervomotor
- egy 5000 mAh-s lítium-polimer akkumulátor

A kamera helye is számít. A fa menet közben billeg, leginkább a tetején. Félmagasságban nyugodtabb a kép.

## Hogyan látja a fa a macskát

A robotban nincs lézeres szkenner. Mindent egyetlen hagyományos kamera képéből számol ki, több lépésben.

1. **Felismerés:** a DINOv2 modell megkeresi a macskát a képen.
2. **Távolság:** a Depth Anything V2 megbecsüli, milyen messze vannak a kép egyes részei.
3. **Padló:** a RANSAC nevű algoritmus megtalálja a padló síkját. Ami kiemelkedik belőle, az akadály.
4. **Térkép:** a szoftver jellegzetes pontokat követ képről képre, kiszámolja a saját mozgását, és megrajzolja a szabad és a foglalt területet.
5. **Útvonal:** a tervező utat választ, és az ágak szélességét is beleszámolja.

A térképezést és a helymeghatározást együtt SLAM-nek hívja a robotika: a gép egyszerre készít térképet, és keresi rajta a saját helyét. A robotporszívók is hasonló feladatot oldanak meg.

A kis hibák közben összeadódnak. Ha rossz a távolságbecslés, rossz lesz a térkép, és a fa gyenge útvonalat tervez. A Hackaday szerint ezért kellett az apró hibákat is kijavítani.

## Bevált-e

A fa hívásra tényleg odamegy, bár a jelek szerint a nagymama közelében szeret lenni. A macskát nem nagyon hatotta meg a dolog. Egy olvasó azt írta a cikk alá, hogy az ő macskája játéknak venné a menekülést.

A Hackaday nem közli a teljes árat, az építés idejét és az akkumulátor üzemidejét. A teljes fa kódjáról sem ír, a fő építőelemek viszont elérhetők a GitHubon.

## Mit jelent ez neked

Az ötlethez karácsonyfa sem kell. Ugyanez az alap elbír egy növényt, amely a fényt követi, vagy egy kis asztalt is. Először távirányítással mozgasd meg a kerekeket, aztán jöjjön a kamera, és csak utána a térkép.

Ha hasonlót építenél, gondolj a biztonságra:

- A nehéz alkatrészeket tedd minél lejjebb, hogy a robot ne boruljon fel.
- Lassan járasd, és szerelj rá kapcsolót, amely elveszi az áramot.
- A lítium akkumulátort felügyelet mellett töltsd, és védd az ütéstől meg a harapástól.
- Mozgó fára ne tegyél hálózati fényfüzért, mert a kábel beakadhat a kerekekbe.
- Az üvegdíszeket tartsd távol az állatoktól és a gyerekektől.

Ha csak a fát akarod megvédeni, egyszerűbb a falhoz rögzíteni vagy elkeríteni. A robot viszont szórakoztatóbb, és építés közben a képfelismerést meg a navigációt is megtanulod.

Forrás: [Hackaday](https://hackaday.com/2026/12/31/christmas-tree-evades-cat-uses-its-motors-to-travel-the-world/), [LeRobot](https://github.com/huggingface/lerobot), [AlohaMini](https://github.com/liyiteng/AlohaMini)
