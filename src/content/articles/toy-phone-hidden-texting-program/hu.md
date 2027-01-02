---
title: "Rejtett SMS-küldő programot talált egy hobbikutató egy Amazonon vett játék telefonban"
description: "A kód egy szervernek jelentené a SIM azonosítóját, és kérésre üzenetet küldene. A játékban nincs SIM-foglalat és antenna, küldésnek nincs nyoma."
cover: "/images/library/lib-maker-solder/cover.webp"
coverAlt: "Elektronikai munkapad forrasztóállomással"
coverCredit: "Fotó: Windell Oskay from Sunnyvale, CA, USA / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg"
tags: [it-hírek, reverse-engineering, gadgets]
date: 2027-01-02 07:31
image: /articles/toy-phone-hidden-texting-program/share-hu.jpg
---

Az Amazonon vásárolt gyerektelefonban olyan rejtett program van, amely egy szerverrel venné fel a kapcsolatot, és annak utasítására SMS-t küldene. Erről Aaddrick Williams írt az aaddrick.com blogon 2026. december 31-én. Magában a játékban nincs SIM-foglalat és antenna, és a szerző nem talált arra utaló jelet, hogy valaha hálózatra csatlakozott vagy bármit elküldött volna.

Egyetlen ember vizsgálatáról van szó, amely a Claude nevű AI-modell segítségével készült. Más labor egyelőre nem erősítette meg, és a szerző azt írja, hogy az érintett cégeket nem kereste meg.

## Mit csinálna a program

A játékot „Kids Toys Smartphone” néven, PH05 típusjellel árulják. 24 játék és alkalmazás, valamint néhány gyerekdal van rajta. Belül egy MediaTek MT2503C dolgozik, amelyet egyszerű mobiltelefonokba szántak. A rajta futó szoftver is a telefonok világából származik.

Williams úgy mentette le a teljes, 16 MB-os firmware-t, hogy az egyik játékot átírta, és az memóriakártyára másolta a tartalmat. A kódban két elrejtett szervernév és egy ilyen lépésekből álló program volt:

- megvárja, amíg a készülék összesen 20 napot bekapcsolva tölt
- ha van SIM-kártya, 10 óránként jelentkezik a szervernél
- elküldi a SIM azonosítószámát, a hálózatot és a szoftver verzióját
- utasításokat fogad, köztük olyan SMS küldését, amelynek a számát és a szövegét a szerver választja ki

A szerző összefoglalása szerint a programot arra írták, hogy „jelentse a SIM-kártya azonosítószámát egy szervernek, és elküldje a szerver által kért üzeneteket”. Ebben a játékban a számláló nagyjából kilenc napnál járt, tehát a várakozás még nem telt le.

## Mennyire erős a bizonyíték

A működést emulátorban, vagyis a telefon számítógépes szimulációjában figyelték meg. A SIM-kártyát és a hálózatot helyettesítő megoldás pótolta. Szimulált SIM nélkül a program 60 szimulált nap alatt egyszer sem próbált csatlakozni.

Az SMS-parancs működött az emulátorban, de a szöveg egy feltételezett hiba miatt üresen érkezett. Szoftver telepítésére vagy a firmware cseréjére nincs parancs.

A szerző nem tudja, ki írta a kódot, és ki tette a készülékbe. Arra sincs bizonyíték, hogy az Amazon, a KOKODI és az UCIDCI márka vagy a telefongyártók tudtak róla. Lehetséges, hogy a játék gyártója kész telefonszoftvert használt fel újra, de ez nem bizonyított.

## Hasonló kód valódi telefonokban

Komolyabb a helyzet azoknál a készülékeknél, amelyekben van SIM-foglalat. Williams egyszerű telefonok nyilvános archívumából 32 firmware-fájlt nézett át, és hatban megtalálta mindkét szervernevet. Ezek öt modellt fednek le: BLU Z213, Symphony B69, GoTech S631, GoTech C3310 és egy hamis „Nokia 2660 Flip”.

A BLU, a Symphony és a GoTech változatai az emulátorban lefuttatták a programot. A hamis Nokiában a küldő funkció üres. Egyes változatokban a bejövő SMS-ek elrejtésére vagy kiolvasására is vannak szabályok, a belépéshez használt rövid kódokat is beleértve.

A fájlok archívumból származnak, a gyártókkal nem egyeztették őket. A mintát kézzel válogatták, ezért a 32-ből hat nem mutatja meg, mennyire elterjedt a kód.

A szerző bejegyezte az egyik domaint, a singcong.com-ot, hogy más ne vehesse át, és nem kötött rá szervert. A Cloudflare becslése szerint az első 17 órában nagyjából 36 500 lekérdezés érkezett a hozzá tartozó szervernévre. Ez arra utal, hogy egyes készülékek még kereshetik, de a számukat nem mutatja meg.

## Mit jelent ez neked

Ha van otthon ilyen játék, a jelentés alapján nincs ok pánikra. SIM-foglalat és antenna nélkül nem tud SMS-t küldeni. Williams is a gyereknél hagyja.

Ha te vagy egy idősebb rokonod a felsorolt telefonok egyikét használja, nézd meg a számlán, van-e rajta emelt díjas SMS. Kérd a szolgáltatótól az emelt díjas üzenetek letiltását, és ne erre a készülékre kérj belépési kódot.

Importőrként vagy boltosként is tanulhatsz az esetből. Az olcsó elektronikán gyakran olyan szoftver fut, amelyet az eladó sosem vizsgált meg. Kérdezd meg a beszállítót, honnan származik a firmware, mielőtt a saját márkádat teszed a dobozra.

Forrás: [aaddrick.com](https://aaddrick.com/blog/a-toy-phone-that-knows-how-to-phone-home)
