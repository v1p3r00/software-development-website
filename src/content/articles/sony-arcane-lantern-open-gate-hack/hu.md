---
title: "Nem hivatalos hack hoz open gate videót a Sony a7 IV, FX3, FX30 és FX6 gépekre"
description: "Az Arcane Lantern közösségi projekt a Sony USB-s szervizmódján át csak a RAM-ba írt javításokkal oldja fel a 3:2-es, teljes szenzoros felvételt."
cover: "/images/library/lib-creative-cinema-camera/cover.webp"
coverAlt: "Digitális filmkamera objektívvel"
coverCredit: "Fotó: MMuzammils / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Blackmagic_Cinema_Camera_with_lens.JPG"
tags: [it-hírek, videókészítés, visszafejtés]
date: 2026-12-10 07:06
---

Az Arcane Lantern nevű közösségi projekt több olyan Sony fényképezőgépen is elérhetővé teszi a 3:2-es open gate videófelvételt, amely gyárilag csak 16:9-es képet rögzít, írta a héten a CineD. Az a7 IV-en a hack a teljes szenzort 3840 x 2560-as és 5,7K-s (5760 x 3840) felbontásban rögzíti, a tesztelők pedig az FX3, FX30 és FX6 filmes kamerákon is működő open gate-ről számolnak be. A projekt nem hivatalos, nem a Sony terméke, és a fejlesztője minden kiadást tesztcsomagnak nevez.

## Hogyan működik

Az open gate azt jelenti, hogy a kamera a szenzor teljes magasságát rögzíti, ahelyett hogy 16:9-es szélesvásznú képkivágást készítene. A filmesek ezt az utólagos újrakomponáláshoz, egy felvételből fekvő és álló változat készítéséhez vagy anamorf objektívekhez használják. A CineD szerint az a7 IV firmware-e már tartalmaz teljes magasságú 3:2-es szenzormódot, ebből azonban nem vezet út a videókódolóig. Az Arcane Lantern ezt az utat építi meg.

Mindezt módosított firmware feltöltése nélkül teszi. Minden csomag a Sony USB-s szervizmódjába kapcsolja a gépet a nyílt forráskódú Sony-PMCA-RE projekt kódjával, majd ideiglenes beállításokat ír a kamera memóriájába. A javítások csak a RAM-ban élnek. Hidegindítás, vagyis az akkumulátor nagyjából tíz másodpercre való kivétele után a gép visszaáll gyári állapotba. A projekt README-je arra is figyelmeztet, hogy a kamera akkor is visszaállhat, ha néhány másodpercnél tovább kikapcsolva marad, így teljes áramtalanítás után újra kell alkalmazni a javítást.

A telepítés platformonként eltér. Windowson Pythont és Zadiggal libusb-illesztőt kell telepíteni. Macen egy telepítőszkript mindent felrak, illesztőprogram nélkül. Androidon egy alkalmazás USB-C-n keresztül alkalmazza a javítást OTG-t támogató telefonról. November 29. óta minden lépés egyetlen USB-munkamenetben fut, így ritkábban jelenik meg a kamerán az „Image Transfer (MSC)" megerősítés.

A fejlesztő mások korábbi munkáját is elismeri: Erlla kutatását, amely kimutatta, hogy egy sima USB-kábellel kód futtatható az a7 IV-en, valamint leogenot ugyanerre a gépre vonatkozó funkciókutatását. A név a Canon gépekhez készült Magic Lantern és a Wonder Lantern hagyományát követi.

## Hol tart az egyes gépeken

Az a7 IV a legelőrehaladottabb. A 3840 x 2560-as, teljes képkockás open gate 2026. november 18. óta működik, 24p-ben, 10 bites 4:2:2 log felvétellel tesztelték XAVC S és XAVC HS formátumban is. Az 5,7K-s open gate-et a fejlesztő két nappal később erősítette meg. Az a7 IV-es csomaghoz 6.02-es firmware kell.

Az FX3, FX30 és FX6 esetében a CineD szerint a tesztelőknél működik az open gate, felbontást és részletes eredményt azonban nem közöl. Ugyanez igaz az FX2-re, az a7S III-ra és a ZV-E1-re. A Sony Alpha Rumors szerint a projekt GitHub-oldalán további gépekhez is van külön tesztrepó, köztük az a7 III-hoz, az a7C-hez, az a7C II-höz, az a1 II-höz és az a6700-hoz, „különböző előrehaladottsággal". Összesen már több mint egy tucat Sony vázat fed le a projekt.

A csapatnak van egy még el nem ért célja is. A Sony harmadik féltől származó objektívekkel 15 képkocka/másodpercre korlátozza a folyamatos autofókuszt, a projekt pedig a Sony Alpha Rumors szerint dolgozik az objektív-autofókusz algoritmusainak visszafejtésén, hogy feloldja ezt a korlátot.

## Kockázatok

Mindkét lap egyértelműen beszél a hátrányokról. A szervizmód használata és a kamera módosítása a tulajdonos saját felelősségére történik, és a garancia elvesztésével járhat. A Sony Alpha Rumors hozzáteszi, hogy a hackek akár használhatatlanná is tehetik a gépet, az intenzív 5,7K-s felvétel a hardver által nem kezelt túlmelegedést okozhat, a jövőbeli Sony firmware-frissítések pedig eltávolíthatják a funkciókat. A CineD azt tanácsolja, hogy fizetős munkához használt gépen ne próbálják ki, és érdemes megvárni a további tesztjelentéseket vagy a Sony hivatalos 3:2-es felvételi módját.

A Sony az általunk áttekintett beszámolókban nem nyilatkozott a projektről.

## Mit jelent ez neked

Ha ezek közül valamelyik géppel forgatsz, és open gate-re vágysz, az Arcane Lantern az első lehetőség arra, hogy új kamera vásárlása nélkül kipróbáld. A csak RAM-ba író megoldás kisebb kockázatot jelent, mint egy egyedi firmware feltöltése, hiszen az akkumulátor kivétele visszacsinálja a módosítást. Ettől még szervizmódra és tesztcsomagokra épül, ezért érdemes tartalék vázon kísérletezni, figyelni a hőt a hosszú 5,7K-s felvételeknél, és a munkagépet gyári firmware-en hagyni, amíg a projekt beérik.

Forrás: [CineD](https://www.cined.com/sony-open-gate-hack-arcane-lantern-comes-to-a7-iv-fx3-fx30-and-fx6-32-full-sensor-5-7k-and-ram-only-patches/), [Sony Alpha Rumors](https://www.sonyalpharumors.com/arcane-lantern-aims-to-extend-open-gate-on-all-sony-alpha-and-fx-camera-and-to-remove-the-15fps-limit-on-third-party-lenses/), [Arcane Lantern a GitHubon](https://github.com/ArcaneLantern)
