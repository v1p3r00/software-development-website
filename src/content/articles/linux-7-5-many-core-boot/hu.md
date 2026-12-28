---
title: "Gyorsabban indul a Linux 7.5 a több száz processzoros gépeken egy Microsoft-javítás miatt"
description: "Saurabh Sengar, a Microsoft fejlesztője 175 ezredmásodpercet farag le a processzorok indításából egy 640 vCPU-s Hyper-V gépen. A módosítás a Linux 7.5 része."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Szuperszámítógép-sorok egy NASA-létesítményben"
coverCredit: "Fotó: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-hírek, linux, cloud]
date: 2026-12-28 07:07
image: /articles/linux-7-5-many-core-boot/share-hu.jpg
---

A Linux 7.5 gyorsabban indul majd azokon a szervereken és virtuális gépeken, amelyekben nagyon sok processzor van. A Phoronix december 26-án írta meg, hogy az új kernelbe bekerült Saurabh Sengar, a Microsoft fejlesztőjének javítása. Egy 640 virtuális processzoros Hyper-V gépen a processzorok bekapcsolásának szakasza 1005-ről 830 ezredmásodpercre rövidült.

## Mi volt lassú

A módosítás a workqueue nevű alrendszert érinti. Ez futtatja a kernelben a meghajtók és más részek apró háttérfeladatait. A munkát szálak csoportjai, úgynevezett poolok végzik, és ezek többsége egy-egy processzorhoz tartozik.

Induláskor, ahányszor egy új processzor bekapcsolt, a `workqueue_online_cpu()` függvény végigment a rendszer összes poolján, a többi processzorhoz tartozókon is. Ha több a processzor, több a pool, és több az átnézés is. A költség így a processzorszám négyzetével nő, vagyis kétszer annyi CPU nagyjából négyszer annyi munkát jelent.

Egy 16 szálas laptopon ezt senki sem veszi észre. A 640 vCPU-s tesztgépen viszont egyetlen átnézés 277 mikroszekundumig tartott, és ez összesen körülbelül 177 ezredmásodpercet tett ki.

## Mit csinál másképp a javítás

Az új kód csak az éppen bekapcsoló processzor pooljait nézi meg, valamint azokat, amelyek egyik processzorhoz sem kötődnek. A Hyper-V gépen mért eredmények:

- Egy processzorra 277 helyett 7,5 mikroszekundum jut.
- A poolok bejárása 639 processzornál 177,1-ről 4,8 ezredmásodpercre csökkent.
- A teljes indítási szakasz, az `smp_init()`, 1005 helyett 830 ezredmásodperc, ami körülbelül 17 százalékos megtakarítás.

Mivel a régi megoldás költsége négyzetesen nőtt, a haszon a nagyobb gépeken nagyobb, a kicsiken pedig szinte nulla. A számok a javítás leírásából származnak, és egyféle virtuális gépre vonatkoznak, más hardveren tehát eltérhetnek.

## A telefonoknak is jut belőle

Ugyanebben a csomagban van egy másik javítás is, a Google fejlesztőjétől, Samuel Wutól. Amikor egy eszköz alvó módba lép, a kernel lefagyasztja bizonyos háttérfeladatait, ébredéskor pedig feloldja őket. Ezentúl kihagyja azokat a sorokat, amelyeket amúgy sem lehet lefagyasztani. Egy Google Pixel 9-en ettől 4-5 százalékkal javult az alvó módba lépés késleltetése.

## Miért számít itt néhány ezredmásodperc

Egy fizikai szerver sokkal több időt tölt a firmware ellenőrzéseivel, mint ezzel a lépéssel. A virtuális gépek ezek nagy részét kihagyják, és gyakran indítják újra őket, ezért náluk minden szakasz jobban látszik. A felhőszolgáltatók évek óta dolgoznak ezen. A nagy, sokmagos rendszerek gyorsabb kernelindítása már a 2024. szeptemberi Linux Plumbers konferencián is téma volt.

A javítás egy a Linux 7.5 sok teljesítményjavítása közül. Korábban írtunk már az új verzió gyorsabb könyvtárlistázásáról és a pendrive-ok gyorsabb írásáról is.

## Mit jelent ez a vállalkozásodnak

Ha átlagos, 2-64 processzoros webszervereket futtatsz, nem fogsz különbséget érezni, és emiatt nem kell sietned a frissítéssel. Azoknak a cégeknek hasznos, amelyek nagyon nagy virtuális gépeket bérelnek adatbázishoz, szimulációhoz vagy AI-feladatokhoz, főleg ha ezeket igény szerint indítják.

Beállítani nem kell semmit. A gyorsulás a kernellel érkezik, tehát akkor kapod meg, amikor a disztribúciód a 7.5-ös vagy újabb verzióra vált. A hosszú támogatású kiadások általában régebbi kernelen maradnak, és a gyártójuk dönti el, hogy átveszi-e a javítást.

Források: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Workqueue), [Linux Plumbers Conference 2024](https://lpc.events/event/18/contributions/1817/)
