---
title: "2027. március 15-én kezdődik a Debian 14 „Forky” fagyasztása"
description: "A Debian kiadási csapata kijelölte a Forky fagyasztási dátumait: átmenetek és eszközlánc március 15., soft április 15., hard május 15. A kiadás 2027 végén várható."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-12-17 07:20
image: /articles/debian-14-freeze-dates/share-hu.jpg
---

A Debian kiadási csapata közzétette a Debian 14, kódnevén „Forky” fagyasztási ütemtervét. Az első lépés, az átmenetek és az eszközlánc fagyasztása 2027. március 15-én kezdődik. A dátumokat Emilio Pozuelo Monfort jelentette be a kiadási csapat nevében a [debian-devel-announce levelezőlistán](https://lists.debian.org/debian-devel-announce/2026/12/msg00005.html), a [Phoronix](https://www.phoronix.com/news/Debian-14-Freeze-Dates) pedig kedden, december 15-én számolt be róluk.

## Az ütemterv

A fagyasztás a Debian fejlesztési ciklusának az a szakasza, amikor a testing ág a legtöbb változtatást már nem fogadja be, hogy stabil kiadássá lehessen csiszolni. A lépések egyre szigorúbbak:

- **2027. március 15.:** az átmenetek és az eszközlánc fagyasztása. Leállnak a nagy könyvtárátállások, és a fordítók, valamint a buildeszközök sem változnak tovább.
- **2027. április 15.:** soft freeze. Új csomagok és nagyobb változtatások már sokkal nehezebben kerülnek be.
- **2027. május 15.:** hard freeze a kulcscsomagokra és az autopkgtest-lefedettség nélküli csomagokra.
- **Teljes fagyasztás:** még nincs kitűzve.

A kiadási csapat nem ad meg megjelenési dátumot. A kiadás attól függ, hány kritikus hiba marad a fagyasztás idején. A Phoronix szerint a Debian 14.0 valamikor 2027 második felében jelenhet meg.

## Ugyanaz a minta, mint a trixie-nél

A csapat az előző kiadás menetrendjét veszi alapul: „We're going to follow trixie's schedule a bit, and hope that this time we can release sooner.” Vagyis nagyjából a trixie ütemezését követik, és remélik, hogy ezúttal hamarabb sikerül kiadni a rendszert. A Debian 13 „trixie” 2025-ben ugyanígy március, április és május közepén fagyott be lépésenként, és 2025. augusztus 9-én jelent meg. A gyorsabb kiadás azt jelentené, hogy rövidebb idő telik el a hard freeze és a stabil kiadás között.

A Debian jellemzően nagyjából kétévente ad ki új stabil verziót. A Forky azóta a testing ág, hogy a trixie stabil lett. A kiadással kapcsolatos információkat a [Debian Forky oldala](https://www.debian.org/releases/forky/) gyűjti.

## Mit jelent ez a fejlesztőknek és a felhasználóknak

A Debian-csomagok karbantartóinak ezek a dátumok jelentik a gyakorlati határidőt. Azok a könyvtárátállások, amelyek március 15-ig nem fejeződnek be, külön engedélyt igényelnek, vagy a következő ciklusra kell várniuk. Azoknak az új upstream verzióknak, amelyeket a Forkyban szeretnének látni, jóval az áprilisi soft freeze előtt be kell kerülniük. Az automatikus tesztek nélküli csomagokra májustól szigorúbb szabályok vonatkoznak, így érdemes most autopkgtest-lefedettséget adni nekik.

A Debian testing felhasználói 2027 tavaszától kevesebb nagy frissítést és több hibajavítást látnak majd.

## Mit jelent ez a vállalkozásodnak

- Ha Debian 13-as szervereket üzemeltetsz, van időd. A Debian 13 továbbra is támogatott, de 2027 második felére érdemes Forky tesztkörnyezetet tervezni.
- A Debian-csomagokat szállító szoftvercégek az áprilisi soft freeze előtt teszteljenek a Forkyn, hogy a hibákat még a disztribúción belül javítani lehessen.
- Az eszközlánc fagyasztása márciustól rögzíti a fordítók és buildeszközök verzióit, a későbbi fagyasztások pedig a legtöbb más csomagot is, így hamarosan előre látható lesz, milyen verziókkal érkezik a Debian 14.

Forrás: [Phoronix](https://www.phoronix.com/news/Debian-14-Freeze-Dates), [Debian levelezőlista](https://lists.debian.org/debian-devel-announce/2026/12/msg00005.html), [Debian](https://www.debian.org/releases/forky/)
