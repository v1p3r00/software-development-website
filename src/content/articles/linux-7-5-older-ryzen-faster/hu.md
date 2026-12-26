---
title: "67 kódsor törlésével gyorsít a Linux 7.5 a régebbi AMD Ryzen processzorokon"
description: "Fölösleges ellenőrzések kerültek ki a kernelből, így Zen 4-en, virtuális gépben 5-8 százalékkal gyorsabb néhány memóriaművelet. A Zen 5 ebből nem profitál."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Régi processzorok gyűjteménye"
coverCredit: "Fotó: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-hírek, linux, amd]
date: 2026-12-26 07:27
image: /articles/linux-7-5-older-ryzen-faster/share-hu.jpg
---

Egy olyan módosítás gyorsít fel néhány memóriaműveletet a régebbi AMD processzorokon a Linux 7.5-ben, amely csak töröl a kódból. Kiryl Shutsemau, a Meta mérnöke 67 sort vett ki, újat pedig nem írt hozzá. A változás már bekerült a kernel fejlesztői változatába, írta december 24-én a Phoronix.

A Zen 1-től a Zen 4-ig terjedő generációknak segíthet, vagyis az AM4-es foglalatba való Ryzenek többségének, néhány AM5-ös modellnek és az EPYC szerverprocesszoroknak.

## Mi került ki a kernelből

Amikor egy program visszaad egy memóriaterületet a rendszernek, a kernel törli az adott memórialapokat leíró bejegyzéseket. Eddig ezeken a törölt bejegyzéseken lefuttatott egy külön ellenőrzést is. Ennek az árnyékvermekhez, egy bizonyos támadások elleni védelemhez kapcsolódó hibás bejegyzésekre kellett figyelmeztetnie.

A Wccftech szerint a memóriakezelő kód más részei eleve megakadályozzák az ilyen bejegyzéseket, az ellenőrzés tehát fölösleges volt. Az ára viszont megmaradt. A módosítás leírása szerint a függvényt a bejegyzések minden kötegénél meghívták, ez pedig kis méretű memóriaegységeknél minden egyes lapot jelentett.

## Miért az AMD nyer vele

A Zen 1-Zen 4 processzoroknak védelemre van szükségük az SRSO, más néven Inception nevű biztonsági hiba ellen. Ezt a védelmet a Linuxban Safe RET-nek hívják, és alapból be van kapcsolva. Miatta minden függvényből való visszatérés drágább, így egy nagyon gyakran meghívott, haszontalan függvény ezeken a chipeken többe kerül.

A Zen 5 és a készülő Zen 6 nem igényli ezt a védelmet, ezért ott nincs érdemi nyereség. Ugyanez igaz azokra a rendszerekre, ahol a védelmeket kikapcsolták.

## A számok

A módosításhoz mellékelt méréseket Zen 4 processzoron, KVM virtuális gépben, bekapcsolt Safe RET mellett végezték:

- 1 GiB hagyományos (névtelen) memória felszabadítása `MADV_DONTNEED` hívással: 6 százalékkal gyorsabb
- ugyanez megosztott memóriával: 8 százalékkal gyorsabb
- a `munmap()` hívás: 5 százalékkal gyorsabb
- nagy memórialapok (THP): nincs változás

Safe RET nélkül a különbség a mérési hibahatáron belül maradt.

Ezek egyes műveletek tesztjei. Nem azt jelentik, hogy a játékok vagy az alkalmazások 5-8 százalékkal gyorsabban futnak. Leginkább azoknál a programoknál lehet észrevehető a hatás, amelyek nagyon sűrűn kérnek és adnak vissza memóriát. Teljes alkalmazásokkal végzett mérést a források nem közölnek.

## Mikor érkezik

A változás a Linux 7.5-be befogadott memóriakezelési frissítések része. Ugyanez a csomag Rik van Rielt is felveszi a terület kódellenőrei közé. A 7.5-ös verzió még fejlesztés alatt áll, a disztribúciók később, a saját menetrendjük szerint adják ki.

## Mit jelent ez neked

Semmit sem kell tenned. Ha régebbi Ryzen géped vagy EPYC szervered van, a változás a 7.5-ös kernellel érkezik meg.

Néhány százalékért ne kapcsold ki a biztonsági védelmeket. Ez a módosítás jobb utat mutat: a védelem marad, a körülötte lévő fölösleges munka tűnik el. Ha sok virtuális gépet futtatsz Zen 4-es vagy régebbi szervereken, mérd meg a saját terhelésedet a frissítés előtt és után is.

Források: [Phoronix](https://www.phoronix.com/news/Linux-7.5-x86-mm), [Wccftech](https://wccftech.com/amd-ryzen-receive-performance-boost-on-linux-with-removal-of-67-lines-of-redundant-code/)
