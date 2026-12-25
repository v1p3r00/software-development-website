---
title: "Megjelent a Duke Nukem 3D path tracing modjának 0.7.0-s verziója, új fényekkel"
description: "A Duke-RT 0.7.0 a negyedik epizód minden pályáját újravilágítja, igazít az ötödiken, és lerövidíti a mentés közbeni megakadást. Saját játékpéldány kell hozzá."
cover: "/images/library/lib-gaming-arcade/cover.webp"
coverAlt: "Játéktermi gépek sora egy árkádteremben"
coverCredit: "Fotó: Arcade Perfect / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Retrovolt_Arcade_2017_-_Arcade_Machines_1.jpg"
tags: [it-hírek, modding, gaming]
date: 2026-12-25 07:07
image: /articles/duke-nukem-3d-rtx-remix-0-7/share-hu.jpg
---

Megjelent a Duke-RT 0.7.0, annak a rajongói projektnek az új kiadása, amely path tracinget ad a Duke Nukem 3D-hez. A postmemetic néven ismert fejlesztő a negyedik epizód minden pályáját újravilágította, és elkezdte ugyanezt az ötödikkel is, írta december 24-én a DSOGaming. A mod ingyenes, és a GitHubon érhető el.

A path tracing szimulált fénysugarak követésével számolja ki a fényeket, az árnyékokat és a tükröződéseket. Egy régi, neonfényekkel, sötét utcákkal és robbanásokkal teli lövöldözős játékban ez jobban átalakítja a pályák hangulatát, mint az élesebb textúrák.

## Mi változott a 0.7.0-ban

A munka java a világításra ment el.

- **Negyedik epizód:** minden pálya új felületi fényeket és jobb napfényt kapott, a lámpák pedig reagálnak, ha a játékos átkapcsol egy kapcsolót
- **Ötödik epizód:** módosult a napfény, elkészült az összes kapcsolóval vezérelt lámpa új változata, és a sötét részek is átestek egy első körön

Több látványelemet is kijavítottak. Visszatért az Expander fegyver becsapódási animációja és villanása, a Shrinker lövedékei pedig egyenletesen világítanak. A voxelekből álló gombok fénye már csak a gomb közepén látszik.

A mentés is gördülékenyebb. A mentések és gyorsmentések előnézeti képe az utolsó játékbeli képkockát használja fel, így rövidebb a megakadás.

Két pálya javítást kapott. A Rabid Transitben már nem villódznak és nem tűnnek el a lábnyomok, a Mirage Barrage piramisába pedig visszakerült két hiányzó falrepedés. A mod verziószáma mostantól látszik a főmenüben és a szünetmenüben.

## Saját megjelenítőt használ

A DSOGaming RTX Remix modként írja le a projektet, az NVIDIA régi játékok felújítására szánt eszköze után. A projekt saját oldala mást mond. Eszerint a Duke-RT a Raze-ből ágazott le, amely a Build motoros játékok modern portja, és saját sugárkövető megjelenítője van, az NVIDIA NRI könyvtárára építve. Az RTX Remixet az oldal nem említi.

Az első, 0.1.0-s verzió 2026 áprilisában jelent meg. A TechSpot akkor azt írta, hogy csak az első epizód kapott új világítást. A projektoldal ma már az első három epizódot sorolja a felújítottak közé, új anyagokkal és fényekkel, a 0.7.0 pedig az utolsó kettőn halad tovább.

## Követelmények és ismert hibák

Szükséged van a Duke Nukem 3D megvásárolt példányára, például a 20th Anniversary World Tour kiadásra. Az elsődleges platform a Windows, és a Direct3D 12 az ajánlott. Létezik egy korai linuxos változat is, de azt kevesebbet tesztelték.

NVIDIA kártyán használhatod a DLSS Super Resolutiont és a Ray Reconstructiont. Az AMD támogatása még kezdeti: a füst ki van kapcsolva, és a fények villódzhatnak. A projektoldal általunk látott, novemberi változata arra is figyelmeztetett, hogy hosszú pályákon visszaeshet a teljesítmény.

## Mi következik

A DSOGaming szerint a fejlesztő azzal kísérletezik, hogy a mod beolvassa a World Tour kiadás pontszerű fényeit, és a folyadékok látványát is tervezi átdolgozni. Egyikhez sem adott meg időpontot.

A régi lövöldözős és autós játékok továbbra is népszerűek az ilyen projektekben. Idén egy modder a [Carmageddont is bemutatta path tracinggel](/hu/articles/carmageddon-rtx-remix/).

Források: [DSOGaming](https://www.dsogaming.com/news/duke-nukem-3d-path-tracing-rtx-remix-mod-v0-7-0-released/), [TechSpot](https://www.techspot.com/news/112151-duke-rt-adds-ray-traced-rendering-duke-nukem.html), [GitHub](https://github.com/postmemetic/Duke-RT)
