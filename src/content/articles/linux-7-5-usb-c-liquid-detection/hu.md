---
title: "Egységesen jelezheti a Linux 7.5, ha folyadék kerül az USB-C portba"
description: "A kernel tápellátást kezelő része már a nedvességet is jelenteni tudja. Egyelőre egyetlen Texas Instruments töltőchip használja, később mások is követhetik."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, hardware]
date: 2026-12-26 07:14
image: /articles/linux-7-5-usb-c-liquid-detection/share-hu.jpg
---

Egységes módot kap a Linux kernel arra, hogy egy eszköz jelezze, ha folyadékot talált az USB-C portjában vagy a port körül. A kód a tápellátási frissítések részeként került be a 7.5-ös verzióba, írta december 24-én a Phoronix.

Egyelőre csak egy meghajtó használja. A felület viszont általános, így később más töltőchipek meghajtói is támogathatják.

## Mi változik a kernelben

A Linux közös tulajdonságokkal írja le az akkumulátorokat és a töltőket. A programok ezekből olvassák ki például, hogy túl meleg az akkumulátor, túl nagy a feszültség, vagy az áram átlépte a határértéket. Ebbe a listába került be most a „folyadék észlelve” állapot.

A másik újdonság egy vezérlőfájl azokhoz az eszközökhöz, amelyekbe be van építve a folyadékérzékelés:

`/sys/class/power_supply/[supply_name]/liquid_detection_control`

Ezzel lehet be- és kikapcsolni az érzékelést, és innen olvasható ki az aktuális állapota. A közös felület előnye, hogy egy asztali környezetnek vagy felügyeleti programnak nem kell gyártónként külön kódot írni.

## A chip, amely miatt elkészült

A fejlesztést a Texas Instruments BQ25630 jelű chipje indította el. Ez vezérli az akkumulátor töltését és az áram elosztását a készüléken belül. Felismeri az USB Type-C csatlakozást, és a port körüli folyadékot vagy nedvességet is észleli.

A chip alapvető linuxos meghajtója korábban, külön javítássorozatban készült el, Waqar Hameed fejlesztő küldte be. A sorozat bevezetője már akkor jelezte, hogy a fejlettebb funkciók, köztük a folyadékérzékelés, külön javításokban jönnek majd, miután a kernel keretrendszerében elvégezték a szükséges módosításokat. Most ez a lépés történt meg.

## Amit még nem tud

A kernel csak továbbadja az információt. Az asztali környezeten vagy más szoftveren múlik, hogy látsz-e figyelmeztetést a képernyőn, és a források nem említenek olyan programot, amely ezt már tudná.

A meglévő gépekbe sem kerül ettől érzékelő. Ha a laptopod töltőáramköre nem ismeri fel a nedvességet, az új kernel ezen nem változtat. Arról sincs adat a forrásokban, hogy mely készülékekben van BQ25630.

A Linux 7.5 még fejlesztés alatt áll. A megjelenése után a disztribúciók a saját menetrendjük szerint veszik át.

## Mit jelent ez a vállalkozásodnak

Akkor érdekes igazán a hír, ha olyan linuxos eszközt gyártasz vagy vásárolsz, amely USB-C-n töltődik, például kézi terminált, kamerát, terepi műszert vagy ipari táblagépet. A közös tulajdonság révén könnyebb naplózni, ha nedvesség került a portba, és figyelmeztetést küldeni a kezelőnek. Ha új termékhez választasz töltőchipet, kérdezd meg, érzékeli-e a folyadékot, és a linuxos meghajtója támogatja-e az új felületet.

A mindennapokban marad a régi tanács. Ha vizes lett az USB-C port, húzd ki a kábelt, hagyd teljesen megszáradni, és csak utána tölts újra. Szoftveres figyelmeztetésre ne számíts, mert a legtöbb gép ilyet még nem mutat.

Források: [Phoronix](https://www.phoronix.com/news/Linux-Power-Liquid-Detection), [A BQ25630 meghajtó javításai a Patchew oldalán](https://patchew.org/linux/cover.1782683551.git.waqar.hameed@axis.com/)
