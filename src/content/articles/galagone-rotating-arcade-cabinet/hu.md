---
title: "Elforgatja a képernyőt a függőleges lövöldözős játékokhoz a Galagone asztali játéktermi gép"
description: "Két hobbifejlesztő 3D-nyomtatott mini árkádgépet épített, amelynek 7 hüvelykes kijelzőjét egy olcsó léptetőmotor fordítja el 90 fokkal. ESP32 hajtja."
cover: "/images/library/lib-gaming-arcade/cover.webp"
coverAlt: "Játéktermi gépek sora egy árkádteremben"
coverCredit: "Fotó: Arcade Perfect / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Retrovolt_Arcade_2017_-_Arcade_Machines_1.jpg"
tags: [it-hírek, maker, gaming, esp32]
date: 2026-12-08 07:01
---

Két hobbifejlesztő olyan asztali játéktermi gépet épített, amely fizikailag elforgatja a képernyőjét, ha egy játéknak álló kijelzőre van szüksége. A Galagone nevű projektet Davide Gatti és Marco Prunca, a Survival Hacking alkotói készítették, a Hackaday december 7-én mutatta be. A gép egy kereskedelmi forgalomban kapható, ESP32-P4 mikrokontrollerrel szerelt 7 hüvelykes kijelzőmodulon fut, és nyílt projektként elérhető a GitHubon.

Sok klasszikus árkádjáték, köztük a legtöbb függőleges lövöldözős (shoot'em up) játék, álló helyzetű monitorra készült. Az otthoni utánzatok ezt rendszerint a kép zsugorításával vagy fekete sávokkal oldják meg. A Galagone ehelyett az egész képernyőt elforgatja.

## Hogyan forog a képernyő

A kijelző egy motoros panelen ül, amely 90 fokot fordul. A fekvő játékok fekvő helyzetben maradnak, de ha egy függőleges lövöldözős játék indul, a motor álló helyzetbe forgatja a képernyőt. A projekt GitHub-oldala szerint ehhez egy 28BYJ-48-as léptetőmotort használnak ULN2003-as meghajtóval, ezt a Hackaday egyszerűen „olcsó léptetőmotornak" nevezte. Két mikrokapcsoló szolgál végállásként, a pontos fekvő és álló pozíciót pedig egy kalibrációs menüben lehet finomhangolni.

Az alap és a képernyő közötti összes vezeték a forgó fogaskerék középső furatán fut át, hajlékony szilikonkábellel.

## A hardver

A gép lelke egy Guition JC1060P470C panel, amelyen egy ESP32-P4, egy ESP32-C6 és egy 1024x600 pixeles, 7 hüvelykes kijelző kapott helyet. Az ESP32-C6 felel a Bluetoothért és a wifiért, így opcionálisan Bluetooth-os kontroller is csatlakoztatható.

A kezelőszervek között van egy joystick, 24 milliméteres Sanwa gombok, érmebedobó- és startgomb, valamint egy EC11-es forgó jeladó, amely tárcsás vezérlőként (spinner) működik például az Arkanoidhoz. A tápellátás a hátoldali USB-C aljzaton keresztül érkezik.

A ház nagy része PLA-ból nyomtatható. A fogaskerekek és a mechanikailag terhelt alkatrészek ABS-ből, a gumilábak TPU-ból készülnek. A Hackaday összefoglalása szerint az építés annyiból áll, hogy beszerezzük az alkatrészeket, kinyomtatjuk a műanyag részeket, és összerakjuk az egészet.

## Mit lehet rajta játszani

A szoftver jóval többet tud egyetlen játéknál. A GitHub-oldal szerint a Galagone támogatja a PC Engine és TurboGrafx-16 játékokat, az olyan Neo Geo címeket, mint a Metal Slug, a NES-játékokat a nofrendo motorral, a klasszikus fekvő és álló árkádjátékokat, a spinneres játékokat, sőt a lézerlemezes játékokat is, például a Dragon's Lairt és a Space Ace-t. A ROM-okat és egyéb adatokat microSD-kártyáról tölti be.

A Windowsra, Macre és Linuxra is elérhető Galagone Maker nevű asztali program alakítja át a játékfájlokat a firmware számára szükséges formátumba. A gépnek van egy úgynevezett „fair mode" üzemmódja is, amely 30 másodperc tétlenség után véletlenszerűen elindít egy játékot.

A Hackaday megjegyezte, hogy a kód Arduinóra készült, és részben olasz nyelvű. A szoftver 1.0-s verziója 2026. november 17-i dátumot visel.

## Korábbi projektekre épül

A Galagone a Survival Hacking két korábbi gépének, a Galaginónak és a Spinnerinónak az utódja. A projekt Creative Commons BY-NC 4.0 licenc alatt jelent meg, amely a forrás megjelölésével engedi a megosztást és a módosítást, kereskedelmi felhasználást azonban nem.

Az alkotók hosszú, olasz nyelvű videót is közzétettek az építésről:

[A Galagone projektvideója](https://www.youtube.com/watch?v=mdvo5AykCnc)

A Hackaday-cikk alatti hozzászólásokban egy olvasó felhívta a figyelmet, hogy a kijelzőmodul az ESP32-P4 chip egy korai változatát használja. A készítő azt válaszolta, hogy nehéz 4:3-as kijelzőt találni, ezért egyes játékoknál a fekete sávok kompromisszumot jelentenek.

## Mit jelent ez neked

Aki kis retró árkádgépet szeretne az asztalára, annak a Galagone megmutatja, mennyire megerősödtek az olcsó mikrokontrolleres panelek: az ESP32-P4 már több konzol és árkádrendszer emulátorát is futtatja. Az építéshez 3D-nyomtató, némi forrasztás és türelem kell a dokumentáció követéséhez, a licenc pedig kizárja a kész gépek eladását.

Forrás: [Hackaday](https://hackaday.com/2026/12/07/tabletop-arcade-flips-for-vertical-shooters/), [GitHub: Galagone](https://github.com/SurvivalHacking/Galagone)
