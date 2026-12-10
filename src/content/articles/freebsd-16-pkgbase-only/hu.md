---
title: "A FreeBSD 16.0 már csak csomagokként telepíti az alaprendszert, megszűnnek a disztribúciós készletek"
description: "A FreeBSD Foundation megerősítette: a 16.0-tól a pkgbase lesz az alaprendszer egyetlen támogatott telepítési módja. A FreeBSD 15 az utolsó verzió nélküle."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, nyílt forráskód, freebsd]
date: 2026-12-10 07:15
---

A FreeBSD a 16.0-s verziótól elhagyja a hagyományos disztribúciós készleteket, és az alap operációs rendszert kizárólag csomagokként szállítja. A döntést a FreeBSD Foundation december 7-i blogbejegyzésében jelentette be, a Phoronix másnap számolt be róla. A pkgbase néven ismert megoldás a FreeBSD 15.0 óta technológiai előzetesként már elérhető. A Phoronix szerint a FreeBSD 16.0 2027 decemberében várható.

## Mit vált le a pkgbase

A FreeBSD telepítése sokáig disztribúciós készletekből állt: nagy archívumokból, például a base, a kernel és a lib32 nevűből, amelyeket a telepítő kicsomagol a lemezre. A külső szoftverek ezzel szemben csomagként érkeznek, és a Ports Collection pkg eszközével kezelhetők. A pkgbase ugyanezt a modellt alkalmazza magára az operációs rendszerre. A Foundation megfogalmazásában "a packaged base system means that the base system is provided as a group of packages", vagyis a csomagolt alaprendszer csomagok csoportjaként érkezik.

A Foundation bejegyzése szerint a váltást a Release Engineering csapat vezeti, a Core, a Source Manager és a Security csapat támogatásával. A fő érv a rugalmasság: "Installing FreeBSD with distribution sets is inflexible as the users must take all possible components", azaz a disztribúciós készletekkel a felhasználónak minden lehetséges komponenst telepítenie kell. Csomagokkal kihagyhatók a felesleges részek, például a 32 bites kompatibilitás opcionálissá válik. A Foundation hozzáteszi, hogy a gyakori felhasználásokra előre összeállított csomagkészletek csökkenthetik az alaprendszer méretét, és praktikusabbá tehetik például az OCI-konténerekbe történő telepítést.

A frissítés is megváltozik. A kisebb és biztonsági frissítéseket eddig a freebsd-update bináris különbségfájlokként telepítette, ezeket a Release Engineering és a Security csapatnak külön kellett előállítania. A pkgbase-zel teljes csomagok cserélődnek, ami a Foundation szerint jelentősen gyorsabb. A FreeBSD-re épülő termékeket készítő projektek és gyártók saját, testreszabott alapcsomagokat is építhetnek.

## Mi változik a felhasználóknak, és mikor

A FreeBSD 15.0 telepítője a csomagos lehetőség mellett még felkínálja a disztribúciós készleteket. A 16.0 már csak csomagalapú telepítést kínál. A FreeBSD 15 a Foundation szerint "the last supported non-packaged base version", vagyis az utolsó támogatott, nem csomagolt alaprendszerű verzió, támogatása 2029 decemberében ér véget. Aki a 16.0-t vagy későbbi verziót akar futtatni, annak a csomagolt alaprendszert kell használnia.

A meglévő rendszereket egyszer át kell állítani a pkgbasify nevű eszközzel, amelyet a projekt még fejleszt. A freebsd-update parancs valószínűleg megmarad, de a 16.0-tól a háttérben a pkg-t fogja használni. Ez a munka még nem kész, és a Foundation figyelmeztet, hogy a felhasználók eltéréseket tapasztalhatnak. A forrásból való építés, beleértve a make installworld parancsot, továbbra is támogatott, és aki maga építi a rendszerét, annak a pkgbase opcionális.

A hiányosságokat a projekt nyíltan vállalja. A pkg-alapú folyamat még nem kezeli a konfigurációs fájlok összefésülési konfliktusait, és még készülnek azok a védelmek, amelyek megakadályozzák, hogy szokatlan frissítési rutinok, például az összes port törlése frissítés előtt, véletlenül az alaprendszer részeit is eltávolítsák. A nyitott feladatok között szerepel egy pkg-re épülő, freebsd-update-szerű eszköz és a saját kernelek jobb támogatása is. A munka nagy részét a Sovereign Tech Agency befektetése finanszírozza, és a Foundation végzi.

## Mit jelent ez a vállalkozásodnak

Ha a céged FreeBSD-t futtat szervereken, tűzfalakon vagy célgépeken, nagyjából egy éved van a 16.0-ig, és három a FreeBSD 15 támogatásának végéig. Ez elég arra, hogy a pkgbase-t kipróbáld a már támogató 15.x ágon, és hozzáigazítsd a telepítőszkripteket, a mintaképeket és a frissítési rutinokat. Ha egyedi frissítési eljárásaid vannak, nézd meg, hogyan bánik a pkg az alapcsomagokkal, és ha a konfigurációs fájlok helyi módosításaira támaszkodsz, kövesd az összefésülés kezelésének fejlődését. A FreeBSD-alapú termékeket szállító gyártók tisztább módot kapnak a karcsúsított, testreszabott rendszerek kiadására, de a kiadási eszközeiket át kell építeniük a csomagok köré. Visszajelzést a projekt pkgbase levelezőlistáján lehet küldeni.

Forrás: [Phoronix](https://www.phoronix.com/news/FreeBSD-16-pkgbase), [FreeBSD Foundation](https://freebsdfoundation.org/blog/pkgbase-a-new-way-to-install-update-and-manage-freebsd/)
