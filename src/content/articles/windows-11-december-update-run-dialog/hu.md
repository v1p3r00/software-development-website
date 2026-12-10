---
title: "Gyorsabb keresést, megújult Futtatás ablakot és rendszerindítási javítást hoz a Windows 11 decemberi frissítése"
description: "A KB5135566 WinUI 3 alapokra építi újra a keresést, megújítja a Futtatás ablakot, és javítja a régi PxHlpa64.sys illesztő okozta indítási hibát."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Háttérvilágítású laptop-billentyűzet"
coverCredit: "Fotó: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-hírek, windows, microsoft]
date: 2026-12-10 07:33
---

Megjelent a Windows 11 2026-os utolsó nagy frissítése, amely a biztonsági javítások mellett átépített keresést, megújult Futtatás (Run) párbeszédablakot és egy olyan indítási hiba javítását hozza, amely miatt egyes gépek javítási hurokba kerültek. A Wccftech beszámolója szerint a KB5135566 jelű összesítő frissítés december 8-án, a Patch Tuesday keretében jelent meg a Windows 11 25H2, 26H2 és a támogatott 24H2 kiadásaihoz. Tartalmazza a novemberi opcionális KB5132057 frissítés változásait is.

A kiadás biztonsági része nagy: a Microsoft termékeiben e hónapban 1329 sebezhetőséget javítottak, ebből 811-et a Windowsban. Ez a cikk arra összpontosít, mi változik a felhasználók és a rendszergazdák számára.

## Új keresés és új Futtatás ablak

A Windows keresőjét a Microsoft jelenlegi felületi keretrendszerére, a WinUI 3-ra építették újra. A Microsoft gyorsabb keresést és kisebb memóriahasználatot ígér. A keresőmező a találatokból egyszerű műveleteket is végre tud hajtani, például állíthatsz a képernyő fényerején, bekapcsolhatod a Bluetootht vagy sötét módra válthatsz a Gépház megnyitása nélkül. A Fájlkezelőben az "Ez a gép" nézetből indított keresések már a Windows keresési indexét használják, ami gyorsabbá teheti őket.

A Win + R billentyűkombinációval megnyitható, évtizedek óta alig változott Futtatás ablak vizuális és funkcionális átalakítást kap. A Wccftech beszámolója nem részletezi a konkrét változásokat.

További újdonságok:

- Az Xbox módból a gyorsbeállítások a játékfelület elhagyása nélkül is megnyithatók.
- Kisebb az egérkurzor késleltetése, így képernyőfelvétel és játékstreamelés közben gördülékenyebbnek érződhet a mozgás.
- A Windows Hello a kompatibilis eszközökön rövid időre felerősítheti a képernyő fényerejét, hogy gyenge fényben is működjön az arcfelismerés.
- A véletlenül aktivált Ragadós billentyűk gyorsbillentyű közvetlenül az értesítésből kikapcsolható.

A Microsoft több funkciót fokozatosan vezet be, így a frissítés telepítése nem garantálja, hogy azonnal mindegyik megjelenik.

## Javítás a régi lemezíró illesztők okozta indítási hurokra

A frissítés legfontosabb javítása azokat a gépeket érinti, amelyek a legutóbbi Windows 11 frissítések után nem tudtak elindulni. A BleepingComputer szerint a hiba a Windows 11 24H2 vagy újabb verzióját futtató, virtualizációalapú biztonsággal (VBS) működő rendszereket érintette. A VBS áll az olyan funkciók mögött, mint a Memóriaintegritás és a Credential Guard.

"A probléma azokon az eszközökön jelentkezik, amelyeken a PxHlpa64.sys illesztőprogram 3.1.16-os vagy korábbi verziója fut" (This issue occurs on devices with version 3.1.16 or earlier of the PxHlpa64.sys driver), közölte a Microsoft. Ezt az illesztőt az Adobe Photoshop Elements 9 és régebbi verziói, valamint a Roxio, a Corel és a Sonic lemezíró programjainak régebbi kiadásai telepítik. A Microsoft szerint "ha a virtualizációalapú biztonság (VBS) be van kapcsolva, a Windows nem tudja betölteni az érintett illesztőt indításkor" (When virtualization-based security (VBS) is enabled, Windows cannot load the affected driver during startup). Az érintett gépek indítási hurokba, automatikus javításba vagy a Windows helyreállítási környezetébe kerültek, vagy lefagytak a Windows logónál. A 3.1.17-es és újabb illesztőverziók nem érintettek.

A Microsoft megerősítette, hogy a javítás a KB5135566 telepítésével érkezik. A már beragadt gépek a KB5143112 jelű Quick machine recovery frissítéssel állíthatók helyre. Több sikertelen indítás után a Windowsnak a helyreállítási környezetbe kell lépnie, ahol a frissítés automatikusan települ, ha a Quick machine recovery be van kapcsolva és az eszköz online. Ha nincs bekapcsolva, a Hibaelhárítás, Speciális beállítások, Quick machine recovery menüpontból indítható.

A KB5135566 emellett javítja a nyomtatási hibákat, az SQL Server kapcsolódási problémáit és a Copilot billentyű hibás működését, valamint szélesebb körben vezeti be a megújított Secure Boot tanúsítványokat.

## Mit jelent ez a vállalkozásodnak

Ha informatikai csapatot vezetsz, ez a frissítés több olyan problémát zár le, amelyek október óta hibajegyeket generáltak. Az SQL Server kapcsolódási és a nyomtatási javítások azoknak az irodáknak fontosak, amelyek emiatt visszatartották a korábbi frissítéseket. Az indítási hurok javítása minden olyan szervezetet érint, amely régebbi gépeken bekapcsolta a VBS-funkciókat, például a Memóriaintegritást, és ahol még régi lemezíró szoftver lehet telepítve.

Két ügy nyitva maradt. A Microsoft elismerte, hogy az Autodesk Desktop Connector felhasználóinál fájlszinkronizálási probléma van, és egy aktívan kihasznált Exchange Server sebezhetőség továbbra is ideiglenes kerülőmegoldást igényel, mert az e havi kiadás nem javítja.

A megújult kereső és Futtatás ablak fokozatosan érkezik, ezért az ügyfélszolgálatodnak számolnia kell azzal, hogy a felhasználók különböző időpontokban találkoznak velük. A Microsoft 2027 januárjában folytatja a rendszeres opcionális előzetes frissítéseket.

Forrás: [Wccftech](https://wccftech.com/windows-11s-final-major-update-of-2026-brings-faster-search-a-modernized-run-dialog-over-1300-security-vulnerabilities-addressed-across-microsoft-products/), [BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-fixes-boot-issues-caused-by-recent-windows-updates/)
