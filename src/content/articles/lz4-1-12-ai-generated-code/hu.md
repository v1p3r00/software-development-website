---
title: "Sokat gyorsult az LZ4 1.12, a fejlesztők közben az AI-beküldések áradatára panaszkodnak"
description: "Hat hét alatt több mint 300 módosítás került a tömörítőprogram új verziójába. A projekt szerint ez a tempó, amelyet részben az AI váltott ki, nem tartható."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, open-source, ai]
date: 2026-12-26 07:32
image: /articles/lz4-1-12-ai-generated-code/share-hu.jpg
---

Amerikai idő szerint december 24-én este megjelent az LZ4 tömörítőszoftver 1.12.0-s verziója, nem egészen két hónappal az 1.11 után. Az 1.11.1 óta eltelt nagyjából hat hétben több mint 300 módosítás készült el, és a program sok feladatban jóval gyorsabb lett. A kiadási jegyzetben figyelmeztetés is szerepel: az AI-jal készült kérések és beküldések sok időt vesznek el a projekttől.

Az LZ4 nyílt forráskódú tömörítési formátum, programkönyvtár és parancssori eszköz, amelynél a sebesség fontosabb a lehető legkisebb fájlméretnél.

## Mit mond a projekt az AI-ról

A kiadási jegyzet szerint az iparág többi részéhez hasonlóan az LZ4-et is elárasztották a változó minőségű, AI-jal készített kérések és hozzájárulások. Az átnézésük rengeteg időt vitt el.

A projekt egyszeri reakciónak nevezi az 1.12 mögötti munkát. Rövid idő alatt sok javítás született, de a jegyzet szerint ekkora erőfeszítés hosszú távon nem tartható fenn.

A források nem írják, hogy a 300 módosításból mennyi készült AI-jal, ezért pontatlan volna a kiadást AI által írt kódnak nevezni. A projekt a beérkező anyag mennyiségéről és egyenetlen minőségéről beszél, meg arról, hogy ezt embereknek kell ellenőrizniük.

## A mért gyorsulás

A parancssori eszközt AMD Zen 4 processzoros gépen, hat szálon, a silesia.tar tesztfájllal mérték. A számok a projekttől származnak, és az 1.11.1-et vetik össze az 1.12.0-val:

- az első kimeneti bájt 1-es szinten: 21,0 helyett 4,1 ezredmásodperc
- az első kimeneti bájt 9-es szinten: 242 helyett 33 ezredmásodperc
- memóriahasználat csővezetékben: 62 helyett 9 MB
- 50 darab 4 MB-os fájl 1-es szinten: 451 helyett 119 ezredmásodperc
- 200 darab 1 MB-os fájl 1-es szinten: 453 helyett 232 ezredmásodperc

A tömörített fájlok is kisebbek egy hajszállal: 1-es szinten 0,07, 9-es szinten 0,14 százalékkal. A több vagy kis méretű keretből (az LZ4 tárolási egységéből) álló adatok kicsomagolása és ellenőrzése akár ötször gyorsabb lehet.

## Mire figyelj frissítés előtt

A parancssori eszköz alapértelmezésben már 256 KB-os, egymáshoz kapcsolt blokkokat ír, és megváltozott a szálak alapértelmezett száma is. Óvatosabban bánik a szimbolikus hivatkozásokkal és a meglévő fájlok felülírásával.

Egy változás közvetlenül érinti a fejlesztőket. Az olyan programokat, amelyek helyben, ugyanazon a memóriaterületen csomagolnak ki adatot, újra kell fordítani, mert a projekt megnövelte az ehhez szükséges biztonsági ráhagyást. Szigorúbb lett a keretformátum bemenetének ellenőrzése is. A CMake-kel való fordításhoz legalább 3.10-es verzió kell.

Új függvények segítik a fokozatos kicsomagolást és az ellenőrző összegek kihagyását. Az ARM64-es Windowst már automatikus tesztek is lefedik, és saját csomagokat kap.

## Mit jelent ez a vállalkozásodnak

A tömörítő könyvtárak sokszor adatbázisok, mentőprogramok és más szoftverek mélyén dolgoznak, így akkor is használhatod az LZ4-et, ha sosem telepítetted. Ha a saját kódod épül rá, olvasd el a kiadási jegyzetet, helyben történő kicsomagolásnál fordítsd újra a programot, és mérj a saját adataiddal, mert a közölt számok egyetlen gépről származnak.

A figyelmeztetést is érdemes komolyan venni. A rendszereid olyan kis nyílt forráskódú projektektől is függhetnek, ahol néhány ember néz át minden módosítást. Ha a csapatod AI segítségével készült javítást küld be ilyen helyre, előtte teszteljétek, legyen kicsi, és írjátok le érthetően, mit csinál. Ha pedig erősen támaszkodsz egy projektre, gondold át, hogy pénzzel vagy munkaidővel támogatod-e.

Források: [LZ4 1.12.0 kiadási jegyzet](https://github.com/lz4/lz4/releases/tag/v1.12.0), [Phoronix](https://www.phoronix.com/news/LZ4-1.12-Released)
