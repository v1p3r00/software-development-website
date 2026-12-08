---
title: "Blender-jeleneteket importál a 3ds Maxba az R2M"
description: "A Panoptikon bővítménye a 3ds Max 2021–2027 verziókat támogatja, havi 9 vagy örökös licenccel 99 euró."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Mérnök 3D modellen dolgozik a számítógépnél"
coverCredit: "Fotó: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-hírek, kreatív eszközök, 3D-grafika, alkalmazások]
date: 2026-12-04 08:15
---

A Panoptikon R2M nevű jelenetimportálója az Autodesk 3ds Maxhez mostantól közvetlenül olvassa a Blender .blend fájljait. Az eszköz Rhino modellek Maxbe hozására indult, most már Blender jeleneteket is át lehet vele vinni a Maxbe, a procedurális geometriával együtt, kézi exportálás nélkül. A Blender támogatást Bela Beier tesztelte a Digital Productionön 2026. december 4-én.

## Mi kerül át

A hálók Editable Poly vagy Editable Mesh formában érkeznek a Maxbe, normálokkal és UV-kkal. A görbék és szövegek hálóvá alakulnak. A Blender gyűjteményei egymásba ágyazott Max rétegek lesznek, a csatolt másolatok és gyűjteménypéldányok példányként maradhatnak, vagy egy objektummá olvaszthatók. A kamerák megtartják a képkivágást, a méretek a Max rendszeregységeire váltanak. A .blend fájlba ágyazott szkriptek nem futnak le.

A képtextúrás, Principled BSDF alapú Blender anyagok V-Ray, Corona vagy a Max Physical anyagára fordulnak. A több anyagot használó objektumok Multi/Sub-Object anyagot kapnak, a csomagolt képek pedig a jelenet melletti textures mappába kerülnek.

A fényeket nem viszi át. A Digital Production szerint a fények hátramaradnak, ezért időt kell hagyni a jelenet újravilágítására.

## Geometry Nodes és módosítók

Automatikus módban az R2M egy helyi Blender telepítéssel értékeli ki a jelenetet, így a módosítók és a Geometry Nodes eredménye beégetve érkezik. Választható a renderelési vagy a nézetablak-beállítás, vagy ki is kapcsolható a kiértékelés. A beépített olvasó, amely Blender nélkül működik, kihagyja a módosítókat, a Geometry Nodes-ot, a görbéket, a szöveget és a más .blend fájlokból csatolt adatokat.

## Újraszinkronizálás és élő kapcsolat

Az újraszinkronizálás csak a megváltozott geometriát cseréli a meglévő Max objektumokon. A Maxben készült anyagok, módosítók, transzformációk, renderelőbeállítások és hivatkozások, például a Forest Pack szórási felületei megmaradnak. Egy buktató: a Rhino minden objektumnak állandó azonosítót ad, a Blender viszont név alapján azonosít. Egy objektum átnevezése ezért törlésnek és egy új objektumnak látszik.

Az élő kapcsolat révén a Max még mentés előtt követi a Blenderben végzett mozgatásokat, forgatásokat és méretezéseket. A Digital Production kis jelenetekkel végzett tesztjeiben a transzformációk nagyjából egytized másodpercig tartottak, a geometria szerkesztése másodpercekig. A renderelő gépek licenchely felhasználása nélkül nyithatják meg és renderelhetik a kész jelenetet.

## Verziók és ár

Az R2M-et Blender 3.6-tal és 5.2-vel tesztelték, és a 3ds Max 2021-2027 verzióit támogatja Windows 10 és 11 alatt. A Blender 5.2-ben alapértelmezett tömörített .blend fájlokhoz a beépített úton Max 2024 vagy újabb kell. A tesztelt build a 0.5.55 volt.

Egy licenchely havi 9, évi 29 euró, örökös licencként 99 euró, ÁFA nélkül, frissítésekkel. A 14 napos, teljes funkciójú próbaverzióhoz nem kell bankkártya.

Forrás: [Digital Production](https://digitalproduction.com/2026/12/04/r2m-blender-to-3ds-max/), 2026. december 4.
