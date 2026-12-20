---
title: "A CMYKForge 1.0 színes FDM-nyomatot készít képekből, az OpticalShift nézőpont szerint váltja a színeket"
description: "Grayson Carpenter CMYKForge programja CMYK és fehér filament rétegezésével nyomtat színesen. A fejlesztés alatt álló OpticalShift szögfüggő bordázatot ad hozzá."
cover: "/images/library/lib-3dp-printer-2/cover.webp"
coverAlt: "Asztali 3D nyomtató egy könyvtári alkotóműhelyben"
coverCredit: "Fotó: John Abella / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Delaware_Libraries_Ultimaker_3D_Printer_Build-02.jpg"
tags: [it-hírek, maker, 3d-nyomtatás, fdm]
date: 2026-12-20 07:07
image: /articles/cmykforge-opticalshift/share-hu.jpg
---

Grayson Carpenter fejlesztő kiadta a CMYKForge 1.0-t, amely fotókat és illusztrációkat alakít teljes színű nyomatokká hagyományos, több anyaggal dolgozó FDM-nyomtatókon. A program cián, bíbor, sárga, fekete és opcionálisan fehér filament vékony rétegeit rakja egymásra. A VoxelMatters december 19-én számolt be a megjelenésről, és bemutatta az OpticalShiftet is, egy fejlesztés alatt álló kiegészítőt, amellyel a nyomat színe a nézési szögtől függően változik. A CMYKForge Windows, macOS és Linux alatt fut.

## Hogyan működik a CMYKForge

Az FDM-nyomtatók nem tudnak a fúvókában színt keverni úgy, ahogy a tintasugaras nyomtató keveri a tintát. A CMYKForge ezt áttetsző filamenttel kerüli meg. Az egyes színek vékony rétegei úgy kerülnek egymásra, hogy a rajtuk áthaladó fény adja ki a kívánt árnyalatot, így sokféle szín érhető el anélkül, hogy a gépben rengeteg nyomtatófej lenne.

A felhasználó betölt egy képet, és minden tekercset megad a hexadecimális színkódjával és a TD-értékével. A TD, vagyis transmission distance azt írja le, mennyi fényt enged át a filament. A tekercsek a beépített készletből vagy importált filamentkönyvtárból választhatók. A program ezután megtervezi a rétegezést, kalibrációs nyomat nélkül is el lehet kezdeni. A színmotor nyomtatott kalibrációs lapok fotóira illesztett modellen alapul, néhány Protopasta filamentnél pedig nyomtatott mintadarabok mérését használja.

Az Expected Print előnézet megmutatja a várható eredményt, mielőtt a projekt 3MF-fájlként a szeletelőprogramba kerül. A kész nyomatot arról az oldalról kell nézni, amelyik a tárgyasztalon feküdt.

## Újdonságok az 1.0-ban

Az 1.0 kilép a béta állapotból. Valós méretű tárgyasztal-modellt, vágást és forgatást, vágólapról beillesztést, mentett filamentkészleteket és CMYKW módban egy lapos hátoldal opciót kapott. Az exportált 3MF-fájlok miniatűrt és tárolóhelyenkénti filamenttömeget is tartalmaznak, és a legmagasabb, Ultra/2048 exportbeállításnál jobban megmaradnak a finom vonalak. A nyomtatóprofilok sok többszínű gépet lefednek, köztük a teszteléshez használt Anycubic Kobra X-et, az Export & Open funkció pedig öt népszerű szeletelő által várt fájlszerkezetet ír ki. A 0.6.8-as verzió projektjei és beállításai átvihetők.

Vannak korlátok is. A CMYKForge nem kezeli a selyemfényű és a kétszínű filamenteket, sem a 0,05 és 20 közötti tartományon kívüli TD-értékű anyagokat, és a színek nem mindig pontosan olyanok, mint a képernyőn. A Personal licenc 35 dollárba kerül, a korábbi vásárlók külön díj nélkül kapják meg az 1.0-t.

## OpticalShift: mozduló színek

Az OpticalShift a CMYK színmotorra építve finom bordázatot ad a nyomat felületéhez. A bordák szabályozzák, hogyan verődik vissza a fény, így a színek és a képek a néző mozgásával változnak. Egy tesztnyomat döntéskor két teljes színű kép között váltott. Egy darabban, szabványos FDM-nyomtatón készült, lentikuláris lencse nélkül.

A program az elölnézetet, a bal és jobb oldali, valamint a belső nézeteket is ellenőrzi, hogy a geometria nyomtatható legyen, és a színek minden szögből megmaradjanak. Carpenter a 3DPrint.com-nak elmondta, hogy a bordák részletessége a fúvókamérettől, a rétegvastagságtól és az anyagtól függ, ezért gépenként eltérő lesz az eredmény. Optikai effektusnak nevezi, nem hologramnak, és szerinte nem minden forma alkalmas rá.

## Mi várható

Az OpticalShift fejlesztése egyelőre zártkörű. A terv szerint belső tesztelés jön, majd meghívásos béta várólistával, végül nyilvános kiadás, amelynek nincs dátuma. A VoxelMatters szerint a béta néhány héten vagy hónapon belül várható. A funkció a Standard csomag része lesz, és bekerül a CMYKForge 2.0-ba, amelynek árát még nem jelentették be. Előtte az 1.5-ös verzió átdolgozza a színmotort. A 3DPrint.com által említett partnerek között van a Protopasta, a BIQU és a HueForge.

## Mit jelent ez neked

Ha több anyaggal dolgozó FDM-nyomtatód van, a CMYKForge olcsó módja annak, hogy fotókat és grafikákat színesben nyomtass, különleges hardver nélkül. Az eredmény a filamentektől függ, ezért némi kísérletezésre számíts. Az OpticalShiftet táblákhoz, ajándékokhoz és dísztárgyakhoz érdemes figyelni, de még nem elérhető.

Forrás: [VoxelMatters](https://www.voxelmatters.com/3d-prints-that-change-color-at-different-angles-cmykforge-develops-opticalshift/), [3DPrint.com](https://3dprint.com/336600/opticalshift-to-give-color-shift-effects-to-3d-printed-parts/)
