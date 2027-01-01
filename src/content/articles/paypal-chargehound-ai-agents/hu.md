---
title: "AI-ügynökökkel írta újra a Chargehound felületét a PayPal: egy hét a teszt, három hónap az élesítés"
description: "A csapat 18 hónapra becsülte a munkát. Az ügynökök idejének nagy része az ellenőrzésre ment el, a tesztek pedig túl későn kerültek be a CI-ba."
cover: "/images/library/lib-business-meeting/cover.webp"
coverAlt: "Tárgyalófülke egy irodaparkban"
coverCredit: "Fotó: Sludge G / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Meeting_Pod_Chiswick_Business_Park_-_2024-07-21.jpg"
tags: [it-hírek, programming, ai]
date: 2027-01-01 07:03
image: /articles/paypal-chargehound-ai-agents/share-hu.jpg
---

Összehangoltan dolgozó AI-ügynökökkel építette újra a PayPal a Chargehound webes felületét. Ezzel az eszközzel a kereskedők a bankkártyás visszaterheléseket vitathatják. A működő változat nagyjából egy héttel az első módosítás után a tesztszerveren volt, éles környezetbe pedig három hónappal később került. A fejlesztők ügynökök nélkül 18 hónapra becsülték a munkát.

A projektet Padam Sandhu, a PayPal mérnöke írta le a cég fejlesztői blogján 2026. december 7-én, az InfoQ december 31-én számolt be róla. Az adatok a PayPaltól származnak, független ellenőrzésük nincs.

## Februártól júniusig

A régi felület 2016-ból származott, és három UI-keretrendszer keveredett benne. Az új felület első módosítása február 25-én készült el, a tesztváltozat pedig március 3-ra, 185 új fájllal és körülbelül 34 ezer sornyi kóddal. A június 1-jei éles kiadásig 580 fájl változott, és több mint 90 ezer sor került be.

Az ügyfelek ezt nem látták azonnal. Az új oldalakat kereskedőnként lehetett bekapcsolni, és a valódi kereskedőkkel végzett próba június 30-án indult.

A tesztváltozat utáni három hónapot új funkcionális tesztek írása, jogi és üzleti jóváhagyások, valamint kézi tesztelés töltötte ki. A Chargehoundhoz korábban egyáltalán nem volt funkcionális teszt.

## Hogyan osztották be az ügynököket

Az előkészítéssel kezdték. A csapat külön lépésben frissítette a Reactot 16-osról 18-asra, és közös dizájnkönyvtárat épített. Négy kutató ügynök térképezte fel az alkalmazást, a munkát pedig 26 kis tervre bontották.

A feladatokat egy főügynök osztotta ki. Az építő ügynökök külön mappákban dolgoztak, hogy ne ugyanazokat a fájlokat szerkesszék. Mások teszteket írtak, a megjelenést ellenőrizték vagy az adatokat kezelték.

A legfontosabb ellenőrzés a régit és az újat vetette össze. Két böngészős ügynök ugyanazokat a lépéseket végezte el ugyanazokkal az adatokkal, az egyik a régi, a másik az új felületen. Csak akkor léptek tovább, ha mindkettő azonos eredményre jutott. Sandhu becslése szerint az ügynökök idejének 60-70 százaléka ellenőrzéssel telt.

## Mi nem sikerült jól

Egy hiba átcsúszott az egységteszteken és a kódellenőrzésen is. A PayPal dizájnértékei 16 pixeles alapbetűmérettel számolnak, a régi keretrendszer viszont 10-et használt. A szövegek és a térközök ezért túl kicsik lettek, és ezt csak a megjelenített oldal mutatta meg.

A nagyobb tanulság a sorrendről szól. Az ügynökök minden fájl után futtattak teszteket, ezeket azonban nem kötötték be a CI-rendszerbe, amely a kód beolvasztásáról dönt. A minőségellenőrök tesztcsomagja csak augusztusban, a kiadás után került be. Sandhu szerint ez rossz sorrend volt, és az ellenőrzéseket az első oldal megírása előtt kell felépíteni.

A visszaút is korlátozott volt. A kereskedők visszaválthattak a régi oldalakra, de a két változat közös háttérrendszert és adatokat használt, így a visszaváltás nem csinált vissza minden módosítást.

## Mit jelent ez a vállalkozásodnak

A projektből látszik, hová megy az idő, ha AI írja a kódot. Az elkészítése napokig tartott, a helyes működés igazolása hónapokig.

- **Kezdd az ellenőrzéssel.** Először a régi rendszerhez írj automatikus teszteket. Ezek mutatják meg, hogy az új ugyanúgy viselkedik-e.
- **Válaszd külön a frissítéseket.** A könyvtárakat önálló lépésben frissítsd, hogy tudd, mi okozott egy hibát.
- **Tartsd meg a régi változatot.** Egyszerre kevés ügyfelet állíts át, és legyen könnyű a visszaút.
- **Számolj az emberi munkával.** A jóváhagyás, a kézi tesztelés és az ügyfelek visszajelzése nem lesz gyorsabb attól, hogy hamar elkészült a kód.

Ha egy szállító egyhetes újraírást ajánl, kérdezd meg, mi van benne. Egy tesztszerveren futó változat és egy megbízható termék két külön szakasz.

Forrás: [PayPal Developer](https://developer.paypal.com/community/blog/Rebuilding-your-entire-product-in-a-week/), [InfoQ](https://www.infoq.com/news/2026/12/paypal-multi-agent-workflow/)
