---
title: "Egy Reddit-felhasználó szerint 817 napig futott rejtett kriptobányász a windowsos gépén"
description: "A program WindowsService.exe néven bújt meg, és állítólag az újratelepítést is túlélte. Egyetlen ember beszámolója, de a jeleket te is ellenőrizheted."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Háttérvilágítású laptop-billentyűzet"
coverCredit: "Fotó: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-hírek, security, windows]
date: 2027-01-02 07:32
image: /articles/windows-11-hidden-miner-817-days/share-hu.jpg
---

Egy Reddit-felhasználó azt állítja, hogy 817 napig futott észrevétlenül egy kriptobányász program a Windows 11-es gépén. A bejegyzésről a Wccftech írt 2027. január 1-jén. A kártevő WindowsService.exe néven álcázta magát, és a felhasználó szerint a Windows újratelepítését is túlélte.

Ez egyetlen ember beszámolója, aki u/-magnanimous néven posztolt. Független vizsgálatot nem találtunk a kártevőről. A leírt jeleket mégis érdemes ismerned, mert sok bányászprogram hasonlóan rejtőzik.

## Hogyan maradt rejtve

A kriptobányász valaki más gépével termel kriptovalutát. A tulajdonos árammal, meleggel, zajjal és lassabb géppel fizet érte.

A beszámoló szerint ez a program 2024. október 5-én került a gépre. A %LocalAppData%\Updates mappában volt, amelyet a Windows magától nem hoz létre. Egy „Windows Service Task” nevű ütemezett feladat minden bejelentkezéskor elindította a WindowsService.exe fájlt. Maga a bányászat egy ablak nélküli cmd.exe folyamatban zajlott. Ez a processzor nagyjából 99,8 százalékát és körülbelül 2,4 GB memóriát foglalt le.

A felhasználó 2024 decemberében újratelepítette a Windowst, de megtartotta a régi felhasználói profilját. A kártevő mappája a profilban volt, így azzal együtt visszatért.

## Miért nem elég a Feladatkezelő

A Wccftech cikkének szerzője a saját gépén is talált ilyen fertőzést. A folyamat mindig eltűnt, amikor megnyitotta a Feladatkezelőt. Csak játék közben vette észre a bajt, mert a RivaTuner Statistics kijelzése szokatlanul magas processzorterhelést mutatott.

A TechRadar 2026. december 14-én egy másik Reddit-felhasználó esetéről írt. Ott egy álcázott XMRig bányászprogram fogta vissza magát, valahányszor megnyílt a Feladatkezelő. Ráadásul a Microsoft Defender kizárási listájára is felvette magát, így a teljes vizsgálat átugrotta volna. A felhasználó szerint legalább 2025 márciusa óta ott volt.

## Így ellenőrizd a saját gépedet

Ezek közül egyik jel sem bizonyít önmagában fertőzést. Ha több is megvan, érdemes alaposabban utánanézni.

1. **Figyelj és mérj.** Hagyd a gépet tíz percig tétlenül. Ha a ventilátor hangos és a ház forró marad, valami dolgozik a háttérben. A terhelést a Feladatkezelőn kívül más figyelőprogrammal is nézd meg.
2. **Nézd meg a mappát.** Nyomd meg a Windows + R billentyűt, írd be, hogy %LocalAppData%, majd nyomj Entert. Ellenőrizd, van-e ott Updates mappa ismeretlen programokkal.
3. **Nézd át az ütemezett feladatokat.** Nyisd meg a Feladatütemezőt, és menj végig a könyvtáron. Olyan feladatot keress, amely bejelentkezéskor a felhasználói mappádból indít fájlt.
4. **Ellenőrizd a Defender kizárásait.** A Windows biztonság appban nyisd meg a Vírus- és veszélyforrás-védelem részt, majd a beállítások kezelésénél a Kizárásokat. Amit nem te vettél fel, töröld.
5. **Futtass offline vizsgálatot.** Ugyanitt a vizsgálati beállításoknál válaszd a Microsoft Defender offline vizsgálatát. A gép újraindul, és az ellenőrzés még azelőtt lefut, hogy a Windows és a legtöbb kártevő elindulna.

Ne törölj egy fájlt csak azért, mert a nevében szerepel a „Windows” vagy a „Service”. Sok valódi rendszerfájl neve is ilyen. Azt nézd, hol van tárolva, és ki írta alá.

## Ha találtál valamit

Kapcsold le a gépet az internetről, és mentsd le a dokumentumaidat, a programokat viszont ne. A legbiztosabb a teljesen tiszta telepítés, a régi felhasználói profil megtartása nélkül. Utána egy másik eszközön cseréld le a fontos jelszavaidat. A Wccftech arra figyelmeztet, hogy aki a bányászprogramot irányítja, veszélyesebb kártevőt is küldhet rajta keresztül.

## Mit jelent ez a vállalkozásodnak

Az az irodai gép, amely másnak bányászik, mindennap pénzbe kerül, és azt is jelzi, hogy egy idegen programot tudott futtatni rajta. Adj a munkatársaknak rendszergazdai jog nélküli fiókot, csak jóváhagyott forrásból engedj szoftvert telepíteni, és a vírusvédelem jelentéseit egy helyen gyűjtsd. Ha egy gép folyton hangos és lassú, új vásárlása előtt nézd meg, nincs-e rajta kártevő.

Forrás: [Wccftech](https://wccftech.com/windows-11-cryptominer-windowless-cmd-fake-service/), [TechRadar](https://techradar.com/ai-platforms-assistants/a-reddit-user-asked-openai-codex-to-speed-up-their-pc-and-it-accidentally-found-a-hidden-crypto-miner-that-was-running-for-over-a-year)
