---
title: "Nem hivatalos natív PC-portot kapott a Killzone 2, 4K-val és egérrel"
description: "A K2XPC 1.0 a PS3-as lövöldözős játék kódját natívan futtatja Windowson. A játékot és az 1.28-as, 1.29-es frissítést mindenkinek magának kell biztosítania."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Gamer PC monitorral, billentyűzettel és hangszórókkal"
coverCredit: "Fotó: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-hírek, gaming, modding, killzone]
date: 2026-12-21 07:37
image: /articles/killzone-2-unofficial-pc-port/share-hu.jpg
---

A Guerrilla Games 2009-es PlayStation 3-as lövöldözős játéka, a Killzone 2 mostantól natívan futtatható Windowsos PC-n a K2XPC nevű nem hivatalos rajongói projekttel. A port 1.0-s verziója a GitHubon, a dodoflump nevű fióknál érhető el, a megjelenésről a DSOGaming december 20-án számolt be. A port legfeljebb 4K felbontást, a konzolos 30 fps-nél jóval magasabb képkockasebességet és teljes billentyűzet- és egértámogatást kínál.

## Hogyan működik a K2XPC

A projekt leírása szerint a K2XPC nem emulátor. A PS3-as játék főprocesszoros kódját és SPU-programjait egyszer, előre fordítja le natív x86-64 kódra a játékos saját gépén. A grafikát a projekt saját Vulkan-alapú renderelője kezeli. A DSOGaming szerint a port a PS3-as feladatokat legfeljebb hat munkaszálra osztja szét, más feladatokra pedig további szálakat használ.

Az első indításkor a port felépíti a kampányhoz szükséges összes shadert és pipeline-t, így később nincs shader miatti akadozás. A DSOGaming szerint ez egy gyors gépen körülbelül egy percig tart. A mozgási elmosódást, a mélységélességet, a bloomot, a lencsecsillanást, a vignettát és a filmszemcsét a videokártya számolja.

Az európai (BCES00081) és az amerikai (BCUS98116) kiadás is támogatott, bár a leírás szerint az amerikai változatot kevesebbet tesztelték.

## Funkciók és teljesítmény

A beállítások 720p-től 4K-ig terjedő felbontást kínálnak ablakos, keret nélküli vagy teljes képernyős módban. A képkockasebesség 30 és 120 fps között korlátozható, de igazítható a monitor frissítési frekvenciájához, vagy teljesen korlát nélkül is futhat. Az élsimítás maradhat az eredeti, kikapcsolható, vagy 2x és 8x közötti MSAA-ra állítható. A látószög és az egyes utófeldolgozási effektek külön is szabályozhatók.

A DSOGaming két tesztgépet említ. Egy Intel Core i7-13700KF processzor és Nvidia RTX 3080 videokártya 1440p-ben 120 fps-t ért el, egy AMD Ryzen 7 5800X3D és Radeon RX 6700 XT pedig 4K-ban stabil 60 fps-t tartott. A leírás az RTX 3080-as gépen 720p-ben 245 fps-es átlagot közöl.

Az egértámogatás nyers egérbemenetet és átállítható gombokat jelent. Xbox-, DualShock 4- (mozgásérzékelőkkel együtt) és DualSense-kontrollerek is működnek. Egy külön beállítás a DSOGaming szerint körülbelül 70 ezredmásodpercről nagyjából 19 ezredmásodpercre csökkenti a kontroller késleltetését. A port 16 nyelvet támogat, köztük a francia, olasz, német, spanyol, lengyel és orosz eredeti szinkront. Az F9 billentyű hibajelentést készít képernyőképpel és képkocka-felvétellel.

## Mit kell a játékosnak biztosítania

A K2XPC semmilyen játékadatot nem tartalmaz. A leírás szerint a projekt „semmit sem tartalmaz a játékból”, és „soha nem dekódol semmit”. A játékosnak szüksége van a saját Killzone 2 lemezének másolatára, vagyis a PS3_GAME mappát tartalmazó könyvtárra, az 1.29-es frissítésre, amelynek EBOOT fájlját dekódolva EBOOT.elf néven kell elmenteni, valamint az 1.28-as frissítés adatfájljaira. A leírás a frissítések dekódolásához külső eszközöket nevez meg, például a PyKG-t, a PS3 Binary Decryptert és az RPCS3 emulátort. Egy indítóprogram ellenőrzi a fájlokat, és jelzi, ha valami hiányzik.

A gépigény: 64 bites Windows 10 vagy 11, Vulkan-képes videokártya, AVX2-t támogató processzor (legalább negyedik generációs Intel vagy bármely AMD Ryzen), valamint nagyjából 300 MB szabad hely a játékfájlokon felül.

A leírás rögzíti, hogy a Killzone a Sony Interactive Entertainment védjegye, a K2XPC pedig rajongói projekt, amelyet sem a Sony, sem a Guerrilla Games nem készített és nem támogat. Sem a DSOGaming, sem a projekt oldala nem közöl Sony-nyilatkozatot a portról.

## Mozgalmas év a Killzone-nak PC-n

A K2XPC egyike azoknak a rajongói projekteknek, amelyek emuláció nélkül hoznak PlayStation-exkluzív játékokat PC-re. A Generation Amiga novemberben a Project Pyrrhusról írt, amely a Killzone 2 egy másik, DirectX 12-re készülő statikus újrafordítása, és akkor még csak részben volt játszható. A DSOGaming az első Killzone és a Killzone Shadow Fall nem hivatalos PC-portjáról is beszámolt. Eddig a PC-s játékosok az RPCS3 emulátorral tudták elindítani a Killzone 2-t.

## Mit jelent ez neked

Ha megvan a Killzone 2 lemezes kiadása, és van olyan PS3-ad, amellyel a lemezt és a frissítéseket ki tudod menteni, most modern PC-n, magas képkockasebességgel és egérrel célozva játszhatod végig a kampányt. A beállítás némi munkával jár, mert a frissítési fájlokat külön eszközökkel kell dekódolni. Ha hibát találsz, az F9-es hibajelentéssel segítheted a fejlesztőt.

Forrás: [DSOGaming](https://www.dsogaming.com/news/killzone-2-finally-gets-an-optimized-pc-port-with-4k-uncapped-fps-and-keyboard-mouse-support/), [K2XPC a GitHubon](https://github.com/dodoflump/K2XPC), [Generation Amiga](https://www.generationamiga.com/?p=36911)
