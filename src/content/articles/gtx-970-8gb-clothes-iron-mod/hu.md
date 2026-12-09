---
title: "Egy modder vasalóval 8 GB-osra bővített egy 30 dolláros GTX 970-et, a VBIOS rejtett profilját használva"
description: "Egy Reddit-felhasználó kicserélte egy régi GeForce GTX 970 összes memóriachipjét, és kiderült, hogy az Nvidia a firmware-ben hagyott egy kihasználatlan 8 GB-os profilt."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Asztali számítógép videokártyája"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-hírek, maker, gpu, hardvermod]
date: 2026-12-09 07:13
---

Egy Reddit-felhasználó 4-ről 8 GB-ra bővítette egy 12 éves Nvidia GeForce GTX 970 videómemóriáját. Ehhez egy 30 dolláros használt kártya, memóriachipenként nagyjából 5 dollár és egy közönséges ruhavasaló kellett, utóbbi a panel előmelegítésére. A módosításhoz nem kellett a kártya firmware-ét átírni, mert az Nvidia eleve hagyott egy kihasználatlan 8 GB-os memóriaprofilt a GTX 970 VBIOS-ában. A projektről a Notebookcheck december 7-én, a Tom's Hardware december 8-án számolt be.

## Hogyan csinálta

Az alapkártya egy Asus Strix GTX 970 volt. Az összes eredeti GDDR5 memóriachipet leforrasztották, és 1 GB-os Samsung modulokra cserélték, ezeket egyenként nagyjából 5 dollárért vették egy helyi boltban.

A forrasztási felszerelés egyszerű volt. A vasaló a panel alatt kb. 120 °C-on tartotta a lapot előmelegítésként. Egy 400 °C-ra állított Lukey 702 forrólevegős állomással szedték le a gyári chipeket, az újakat pedig 360 °C-on, ólmos forraszanyaggal golyózták újra.

A kulcs egyetlen konfigurációs (strap) ellenállás. A videókártyák ilyen ellenállásokkal jelzik a firmware-nek, milyen memóriakonfiguráció van beszerelve. A GTX 970 VBIOS-ában a 7-es bejegyzésnél már szerepel egy 8 GB-os profil, ennek kiválasztásához 45 kΩ-os ellenállás kell. Helyette két 22 kΩ-os ellenállást kötöttek sorba. A Notebookcheck megfogalmazásában nem kellett VBIOS-t írni, „because Nvidia already did everything required”, vagyis az Nvidia már mindent elvégzett, ami kell.

## Működik?

A kártya most mind a 8 GB-ot felismeri, átmegy az Nvidia MODS/MATS memóriatesztjein, és futnak rajta a játékok. Teljesítménymérés még nincs, de a modder megosztja az eredményeket, ha lesz rá igény. A következő projekt is megvan: egy 12 GB-ra bővített GTX 980 Ti, ehhez a chipeket már megrendelték.

A GTX 970 egyik furcsasága megmaradt. A kártya arról volt híres, hogy 4 GB-ját 3,5 GB gyors és 0,5 GB lassabb memóriára osztotta. Ez 2015-ben nagy port kavart, és egy csoportos per végén az Nvidia kártyánként 30 dollárt fizetett az amerikai vásárlóknak. 8 GB-tal a felosztás 7 GB gyors és 1 GB lassú memória lett.

## Nem az első ilyen

A modder egy brazil csapatnak tulajdonítja az ötletet, amely hasonló bővítést végzett, és a Notebookcheck szerint azt mondta, a VRAM duplázása „is not new at all”, vagyis egyáltalán nem új. 2025 márciusában brazil modderek már 8 GB-ra bővítettek egy GTX 970-et, és egyes játékokban a GTX 1060-hoz közeli teljesítményt mértek. Az újdonság most az alacsony költség, az egyszerű eszközök, és annak megerősítése, hogy a 8 GB-os profil végig ott volt a gyári VBIOS-ban.

## Mit jelent ez neked

Ez olyanoknak való projekt, akik már forrasztottak sűrű lábkiosztású alkatrészeket. A Notebookcheck figyelmeztet, hogy „one mistake while soldering the chips can kill the card for good”, vagyis egyetlen forrasztási hiba végleg tönkreteheti a kártyát. A régi kártyák legtöbb tulajdonosának a gyakorlati haszna csekély. A hobbistáknak viszont megmutatja, hogy a régi hardverek firmware-ében gyakran több lehetőség rejlik, mint amit a bolti specifikáció sejtet, és hogy a régebbi GPU-k memóriabővítése szerény eszközökkel is elérhető.

Forrás: [Notebookcheck](https://notebookcheck.net/Nvidia-left-an-8-GB-memory-profile-in-the-GTX-970-s-VBIOS-and-a-modder-just-used-it.1470772.0.html), [Tom's Hardware](https://www.tomshardware.com/video-games/retro-gaming/redditor-doubles-a-usd30-geforce-gtx-970-to-8gb-of-vram-with-a-philips-clothes-iron-soldering-a-single-resistor-unlocks-nvidias-built-in-vbios-profile), [Wccftech](https://wccftech.com/modder-upgrades-nvidia-gtx-970-to-8gb-vram-using-clothes-iron/)
