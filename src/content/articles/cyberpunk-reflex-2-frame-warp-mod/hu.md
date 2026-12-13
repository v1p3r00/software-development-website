---
title: "Egy Cyberpunk 2077-modifikáció beépíti az Nvidia Reflex 2 Frame Warpot, és képkocka-generálással is párosítja"
description: "A chasmlol nevű modder ReShade-kiegészítője a The Finals futtatókörnyezetével hozza el a Reflex 2 Frame Warpot a Cyberpunk 2077-be, kísérleti DLSS Frame Generation támogatással."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Két monitor, billentyűzet és egér egy gamer szoba asztalán"
coverCredit: "Fotó: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-hírek, modding, cyberpunk-2077, nvidia]
date: 2026-12-13 07:22
image: /articles/cyberpunk-reflex-2-frame-warp-mod/share-hu.jpg
---

Egy chasmlol néven ismert modder olyan ReShade-kiegészítőt adott ki, amely az Nvidia Reflex 2 Frame Warp technológiáját a Cyberpunk 2077-be is elhozza, pedig a játék hivatalosan nem támogatja. A GitHubon közzétett mod ugyanazt a Frame Warp futtatókörnyezetet használja, amely a The Finals nevű lövöldözős játékkal érkezik. A megjelenésről a DSOGaming csütörtökön, december 11-én számolt be, a Wccftech pedig szombaton egy olyan bemutatóról írt, amelyben a Frame Warp hatszoros DLSS Frame Generationnel működik együtt.

Az időzítés figyelemre méltó: a Wccftech szerint az Nvidia alig két nappal a mod megjelenése előtt vezette be a Reflex 2-t a The Finalsben.

## Mit csinál a Frame Warp

A Reflex 2 az Nvidia késleltetéscsökkentő technológiája, a cég szerint akár 75 százalékkal is mérsékelheti a rendszer késleltetését. Kulcseleme, a Frame Warp, az egérmozdulat és a kamera képernyőn látható elfordulása közötti késést célozza. Közvetlenül a megjelenítés előtt a legfrissebb egérpozícióhoz igazítja a képkockát, így a nézet gyorsabban reagál, mint amit a teljes renderelési folyamat lehetővé tenne. Az összes bemeneti késést ugyanakkor nem szünteti meg.

A Cyberpunk-modban a kezelőfelület a helyén marad, a játékos fegyvere és keze pedig kivehető a hatás alól. Számos további beállítás is van:

- A Draw Ahead minden képkocka előtt kicsit tovább fordítja a kamerát, így kevesebb torzításra van szükség, és csökkenhet a képszéleken jelentkező elkenődés.
- A bemeneti késleltetés opció azt követi, merre mutatott az egér néhány ezredmásodperccel korábban, így kevesebb a széleken megjelenő hiba, cserébe kissé lassabb a reakció.
- Extra képkockák is beszúrhatók, amelyek a meglévő képet újabb egérpozíciókhoz igazítják a simább kameramozgásért. Új nézetet nem renderelnek, és alapból ki vannak kapcsolva.
- Egy FPS-számláló a játék és a mod képkockaszámát is mutatja.
- Egy mozgás opcióval a Frame Warp a játékos mozgását is követi, nem csak az egér fordítását. A DSOGaming szerint ennek haszna kicsi, és csak a Cyberpunkban működik.

## Frame Warp és képkocka-generálás

A legszokatlanabb funkció a DLSS Frame Generation kísérleti támogatása. Az Nvidia szerint a Frame Warp nem kompatibilis a Frame Generationnel, a mod azonban a generált képkockákra is alkalmazza. A Wccftech szerint minden generált képkocka a legfrissebb egérpozícióhoz igazodik.

A DSOGaming azt írja, hogy a tesztelt játékfájlokkal RTX 5090-en akár hatszoros Frame Generation is elérhető, de az eredmények eltérhetnek, és egyes kezelőfelület-elemeknél halvány szellemkép jelenhet meg.

A goodive123 nevű Reddit-felhasználó működés közben mutatta be a modot. Maximális beállításokkal és path tracinggel az alap képkockasebesség nagyjából 60 FPS volt, hatszoros Frame Generationnel pedig körülbelül 360 FPS. A kijelzőn „Latency 0 ms” szerepelt, a Wccftech azonban figyelmeztet, hogy ez nem jelent valódi, nulla végponttól végpontig tartó bemeneti késést. A felhasználó szerint az élmény „kivételesen reszponzív”, független késleltetésmérést azonban senki nem tett közzé. Az Nvidia hivatalosan 70 FPS körüli képkockasebességnél ajánlja a Reflex 2-t a legjobb képminőségért.

## A mod korlátai

A kiegészítő csak egérrel irányított, belső nézetes kamerával működik. Kontrolleres célzást nem támogat, menükben nem fut, és ott sem, ahol a kamera következő helyzete nem jelezhető előre. A DSOGaming szerint a Reflex 2 minden GeForce RTX videokártyán működik.

## Mit jelent ez neked

Ha egérrel, GeForce RTX kártyán játszol a Cyberpunk 2077-tel, a mod ingyenes lehetőség a Reflex 2 kipróbálására, mielőtt az Nvidia több játékba is elhozná. A képkocka-generálásos módot kezeld kísérletiként, számíts időnként képhibákra, és ments el a ReShade-beállításaidat. A DSOGaming szerint hamarosan más játékokhoz is érkezhetnek hasonló Reflex 2-modok.

Forrás: [DSOGaming](https://www.dsogaming.com/mods/nvidia-reflex-2-mod-released-for-cyberpunk-2077/), [Wccftech](https://wccftech.com/modder-combines-nvidia-reflex-2-frame-wrap-with-6x-frame-generation-in-cyberpunk-2077/)
