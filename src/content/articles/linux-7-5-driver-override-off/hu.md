---
title: "A Linux 7.5 alapból letiltja a meghajtók kényszerített hozzárendelését a hibajelentési zaj miatt"
description: "A Linux 7.5-be szánt változás a legtöbb meghajtónál kikapcsolja a driver_override funkciót, és új taint jelzést vezet be a fölösleges hibajelentések ellen."
cover: "/images/library/lib-hw-motherboard/cover.webp"
coverAlt: "Számítógép-alaplap közelről"
coverCredit: "Fotó: Lenharth Systems / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_Motherboard_Closeup.jpg"
tags: [it-hírek, linux, kernel]
date: 2026-12-13 07:10
image: /articles/linux-7-5-driver-override-off/share-hu.jpg
---

A Linux kernel 7.5-ös verziójában alapértelmezés szerint kikapcsolják a meghajtók kényszerített hozzárendelését (driver override). A Phoronix szerdai beszámolója szerint a módosítás már bekerült a driver-core-next ágba a 7.5-ös beolvasztási időszak előtt, és ha az utolsó pillanatban nem érkezik kifogás, a hónap végén elfogadják a kiadáshoz. A cél a hibajelentésekben jelentkező zaj csökkentése, amelyet a nem támogatott eszköz- és meghajtópárosítások okoznak, köztük a mesterséges intelligenciára és nagy nyelvi modellekre épülő tesztelésből származó jelentések.

## Mire jó a driver override

A driver_override mechanizmussal a felhasználói térből rá lehet kényszeríteni egy eszközt, hogy egy meghatározott meghajtóhoz kapcsolódjon, megkerülve a szokásos, PCI-azonosító, eszközfa-bejegyzés vagy más eszközazonosító alapján történő párosítást. Bizonyos esetekben ez hasznos eszköz. Gyakori példa, amikor egy PCI-eszközt a VFIO meghajtóhoz rendelnek, hogy virtuális gépnek lehessen átadni.

A gond az, hogy ugyanezzel a módszerrel olyan hardverhez is hozzá lehet rendelni meghajtót, amelyhez azt soha nem írták. A Phoronix szerint ez sok meghajtónál root által kiváltott kernelhibákat (oops) okozhat. Ezek technikailag valódi összeomlások, de normálisan beállított rendszeren nem fordulnak elő. Ha automatizált eszközök, köztük MI-vel támogatott fuzzolás és tesztelés, hibaként jelentik őket, a karbantartóknak olyan problémákkal kell foglalkozniuk, amelyekkel a hétköznapi felhasználók sosem találkoznak.

## Mi változik a Linux 7.5-ben

Az új szabályok szerint a kényszerített hozzárendelés alapból ki van kapcsolva, kivéve, ha be van állítva az allow_driver_override paraméter, vagy ha az eszköz olyan meghajtót használ, amelynek működéséhez ez rendesen hozzátartozik. Ezek a meghajtók továbbra is jelölés nélkül működnek:

- VFIO
- PCI stub meghajtók
- s390 CIO
- SPI
- remoteproc
- UIO
- i.MX SCU
- Slimbus
- Samsung i2s

Akinek szüksége van rá, egy kernelparaméterrel visszaállíthatja a mostani viselkedést.

A módosítás új kernel taint jelzést is bevezet. Ha a rendszeren kényszerített meghajtó-hozzárendelést használtak, a kernel ezt rögzíti, így a fejlesztők egy hibajelentésből azonnal látják, hogy a gép ilyen beállítással futott. A Phoronix megjegyzi, hogy ez egy korábbi, hasonló próbálkozást követ, amely szintén taint jelzéssel jelölte volna a kényszerített hozzárendeléseket.

## Mit jelent ez a vállalkozásodnak

A legtöbb cégnél észre sem fogják venni a változást, mert a szokásos rendszerek nem használnak kényszerített meghajtó-hozzárendelést. Azoknak a csapatoknak viszont számít, amelyek igen.

- Ha VFIO-n keresztül PCI-eszközöket adsz át virtuális gépeknek, várhatóan semmi sem változik, mert a VFIO a kivételek között van.
- Ha szkriptjeid vagy telepítőeszközeid a driver_override segítségével más meghajtókat rendelnek hozzá eszközökhöz, frissítés előtt teszteld őket Linux 7.5-ön, és készülj fel a funkciót visszakapcsoló paraméter beállítására.
- Ha kernelhibát jelentesz, számíts arra, hogy a fejlesztők megnézik az új taint jelzést, ezért a jelentésben említsd meg a kényszerített hozzárendeléseket.
- Ha automatizált vagy MI-alapú kerneltesztelést futtatsz, a driver override-tól függő eredményeket szűrd ki, mielőtt beküldöd őket a fejlesztőknek.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-Disable-Driver-Override)
