---
title: "Több soron át egyenlíti ki a sorkizárt szöveget a LibreOffice 26.8"
description: "A Writer új Paragraph Composer funkciója egyszerre több sor térközét igazítja."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt forráskód, alkalmazások]
date: 2026-08-26 19:15
---

A The Document Foundation kiadta a LibreOffice 26.8-at. A Writer legnagyobb újdonsága az új Paragraph Composer, amely a sorkizárt szöveg térközeit egyszerre több sorra kiegyenlítve osztja el. A kiadás változó betűtípusok támogatását, számított mezőket a Calc kimutatásaiban és vegyes oldalméreteket az Impressben és a Draw-ban is hoz. Az OMG! Ubuntu 2026. augusztus 26-án számolt be a kiadásról.

## Szebb sorkizárt szöveg

Sorkizárásnál a szavak közötti szóközök megnyúlnak, hogy minden sor kitöltse a szélességet. A Writer eddig soronként végezte ezt, ami egyes sorokban nagyon széles réseket hagyhatott. Az új Paragraph Composer több sort együtt vizsgál, és egyenletesebben osztja el a térközöket, ahogy a professzionális tördelőprogramok is. Az eredmény egyenletesebb, könnyebben olvasható bekezdések.

A Writer natívan támogatja a változó OpenType betűtípusokat is, állítható tengelyekkel, például a betűk kontrasztjával. Az alapvonal-rácshoz igazítás mostantól a keretekben lévő szövegre is működik, a bekezdés iránya fájl megnyitásakor vagy szöveg beillesztésekor felismerhető, a képeket tartalmazó nagy dokumentumok pedig gyorsabban nyílnak meg. Egy vázlatnézet elrejti az élőfejeket, az élőlábakat és a margókat.

## Calc

A kimutatások számított mezőket kapnak. A cellastílusok relatív betűméretet használhatnak, egy új Shuffle parancs pedig véletlenszerűen összekeveri egy tartomány celláit. Az üres cellába írt jobbról balra haladó szöveg automatikusan beállítja a szövegirányt. A LibreOffice már nem rontja el egyes újabb Excel-diagramtípusokat egy fájl szerkesztésekor, bár ezeket a diagramokat maga még mindig nem tudja megjeleníteni.

## Impress, Draw és a többi

Az Impress és a Draw mostantól több oldalméretet is megenged egy dokumentumon belül, az Impress diái pedig név szerint csoportosíthatók. Sok mellékelt sablon 16:9-es és 4:3-as változatban is elérhető. A gyorskereső oldalsáv a megjegyzésekben is keres, az új dokumentumok alapértelmezése a balra igazítás helyett a kezdőpontra igazítás, a Biztonságos mód neve Hibaelhárítási mód lett, és bekerültek az A0-tól B3-ig terjedő papírméretek. Python-szkripteket mostantól a programcsomagon belül is lehet írni és szerkeszteni. A Gentium Basic betűtípusok már nem részei a csomagnak.

A The Document Foundation szándékosan kihagyta a generatív MI-funkciókat, és szerinte a LibreOffice működéséhez nincs szükség hálózati hozzáférésre.

## Hogyan szerezhető be

A LibreOffice 26.8 a libreoffice.org oldalról tölthető le Windowsra, macOS-re és Linuxra, utóbbihoz Ubuntura szánt DEB csomag is van. Automatikus frissítést a Snap, a Flathub és a LibreOffice Fresh PPA ad. Az Ubuntu nem hozza el az új LibreOffice-verziókat a régebbi LTS kiadásokhoz, de a 26.8 az októberi Ubuntu 26.10-ben benne lesz.

## Miért fontos

A LibreOffice a Microsoft Office fő ingyenes alternatívája, és a legtöbb Linux-disztribúció alapértelmezett irodai csomagja. A jobb tipográfia és az Excel-kompatibilitás két leggyakoribb kritikájára válaszol.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/libreoffice-268-released), 2026. augusztus 26.
