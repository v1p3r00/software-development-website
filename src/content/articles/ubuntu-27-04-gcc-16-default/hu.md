---
title: "Az Ubuntu 27.04 a GCC 16-ra vált alapértelmezett fordítóként, miután a 26.10 a GCC 15-nél maradt"
description: "Az Ubuntu 27.04 fejlesztői archívumában a gcc-defaults csomag már a GCC 16-ra mutat, hónapokkal a 2026 áprilisi GCC 16.1 után."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, nyílt forráskód, ubuntu]
date: 2026-12-20 07:23
image: /articles/ubuntu-27-04-gcc-16-default/share-hu.jpg
---

A 2027 április végére várt Ubuntu 27.04 már a GCC 16-tal fordítja a szoftvereket alapértelmezett C és C++ fordítóként. A változást a Canonical 2026-os 50. és 51. hetére vonatkozó disztribúciós munkajelentése rögzítette, és a Phoronix december 18-án számolt be róla. Ezzel véget ér egy szokatlan szünet: az októberben megjelent Ubuntu 26.10 a GCC 15-öt tartotta meg alapértelmezettnek, pedig a GCC 16 tavasz óta elérhető volt.

## Mi változott

A jelentés szerint az alapértelmezett fordítót kiválasztó gcc-defaults csomag mostantól a GCC 16-ra mutat. A csomag bekerült a 27.04 kiadási ágába, vagyis abba a fejlesztői archívumba, amelyből a napi buildek és tesztképek készülnek. A változásnaplója a GCC 16.2-es verzióra való átállást rögzíti.

A gcc-defaults csomag határozza meg, melyik fordítóverziót használják az általános gcc és g++ parancsok, valamint a build-essential metacsomag. Az átállítás ettől kezdve az archívum összes csomagjának fordítását érinti, ezért a ciklus elején meghozott döntés nagyjából négy hónapot ad a karbantartóknak a fordítási hibák kijavítására a megjelenés előtt.

## Miért volt kivétel a 26.10

Az Ubuntu rendszerint az őszi kiadásában veszi át az adott év új GCC-sorozatát. A GCC 14 az Ubuntu 24.10-ben, a GCC 15 az Ubuntu 25.10-ben lett alapértelmezett. A Phoronix 2026 októberében azt írta, hogy az Ubuntu 26.10 megtörte ezt a mintát, és a build-essential, valamint a kapcsolódó csomagok esetében a GCC 15-nél maradt. A 26.10-ben elérhető volt egy gcc-16 csomag annak, aki használni akarta, de nem ez volt az alapértelmezett, és a Phoronix nem talált nyilvános magyarázatot a döntésre.

A 27.04-gyel az Ubuntu behozza a lemaradást. A fordító a kiadás megjelenésekor nagyjából egyéves lesz, és a 16.2-es verzióig már az első stabil kiadás óta gyűjtött hibajavításokat is tartalmazza.

## Mit hoz a GCC 16

A GCC 16.1 2026 áprilisában jelent meg. Újdonságai között van az AMD Zen 6 processzorok célzása a znver6 opcióval, az Arm AGI CPU támogatása, javított hibaüzenetek és újabb C és C++ nyelvi funkciók. Az Ubuntu felhasználói számára a fő előny, hogy az archívum csomagjai az újabb fordító optimalizációival készülnek, a fejlesztők pedig külön verziók telepítése nélkül kapják meg a friss nyelvi támogatást az alapértelmezett eszközláncban.

Az újabb GCC-kiadások a régebbi kóddal szemben jellemzően szigorúbbak, ezért a disztribúciók az alapértelmezett fordító cseréje után általában fordítási hibák hullámával szembesülnek. Ezeket a javításokat gyakran visszaküldik az eredeti projekteknek, ami más disztribúcióknak is segít.

## Mi következik

A GCC 17 2027 április környékére várható, közel az Ubuntu 27.04 megjelenéséhez, így abba a verzióba már nem kerül be. A Phoronix szerint a GCC 17 az Ubuntu 27.10-ben válhat alapértelmezetté, de az is lehet, hogy a Canonical a következő hosszú támogatású kiadásig, az Ubuntu 28.04-ig vár. A Canonical döntést még nem jelentett be.

## Mit jelent ez a vállalkozásodnak

Az Ubuntun fejlesztő vagy arra binárisokat szállító cégeknek érdemes már most tesztelniük a kódjukat a GCC 16-tal, akár a 27.04 napi buildjein, akár a jelenlegi kiadások gcc-16 csomagjával. A leggyakoribb probléma az, hogy az új fordítóverzióban egyes figyelmeztetésekből hiba lesz. A hosszú támogatású kiadásokat használó csapatokat ez a frissítésig nem érinti, de ha tudják, melyik fordítót használják a következő kiadások, könnyebben megtervezhetik a buildfolyamatok és konténerképek átállását.

Forrás: [Phoronix](https://www.phoronix.com/news/Ubuntu-27.04-Default-GCC-16), [Phoronix (Ubuntu 26.10)](https://phoronix.com/news/Ubuntu-26.10-GCC-15-Default)
