---
title: "Megjelent a dav1d 1.6, 64 szálon nagyjából 40%-kal gyorsabban dekódolja az AV1-videót"
description: "Az ingyenes AV1-dekóder új verziójában kevesebbet várnak egymásra a szálak, és akár 17%-kal kisebb a memóriaigény. A sokmagos processzorok nyernek a legtöbbet."
cover: "/images/library/lib-creative-cinema-camera-2/cover.webp"
coverAlt: "Forgatásra felszerelt zsebméretű filmkamera"
coverCredit: "Fotó: Dennis Dudda / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Blackmagic_Design_Pocket_Cinema_Camera_4K_(49140283266).jpg"
tags: [it-hírek, open-source, video]
date: 2026-12-28 07:06
image: /articles/dav1d-1-6-released/share-hu.jpg
---

A VideoLAN kiadta a dav1d 1.6.0-t, annak az ingyenes programkönyvtárnak az új verzióját, amely a processzoron dekódolja az AV1-videókat. Jean-Baptiste Kempf vezető fejlesztő a blogján jelentette be, a Phoronix december 27-én írt róla. Egy 1080p felbontású tesztvideó 64 szálon most másodpercenként körülbelül 2120 képkockával fut le, korábban nagyjából 1500 volt ez az érték.

Az AV1 jogdíjmentes videóformátum, amely a régebbieknél kevesebb adatforgalmat igényel. Sok újabb grafikus chip hardveresen is kezeli. Ahol nincs ilyen támogatás, ott szoftvernek kell elvégeznie a munkát, és erre való a dav1d.

## Kevesebb várakozás a szálak között

A kiadás a „Concorde” nevet kapta. Nyolc közreműködő 137 módosítását tartalmazza, ezek közül több mint 100 Henrik Gramneré. A munka nagy része abban a C-kódban történt, amely elosztja a dekódolást a processzorszálak között.

A feladatokat kiosztó ütemező mostantól nagyrészt zárolás nélkül működik. A szálaknak ritkábban kell közös zárra várniuk, és csak akkor ébrednek fel, ha van dolguk. Kempf szerint 64 szálnál körülbelül huszadára csökkent a környezetváltások száma.

A nyereség a szálak számától függ:

- 64 szál: nagyjából 40%-kal gyorsabb.
- 32 szál: nagyjából 12%-kal gyorsabb.
- 4 vagy 8 szál: 2-3%-kal gyorsabb.

A Phoronix szerint a változás az AMD EPYC és Threadripper chipeken, illetve más sokmagos processzorokon számít igazán, ha a videót nem a grafikus kártya dekódolja.

## Kisebb memóriaigény, gyorsabb ARM chipek

A memóriahasználat is csökkent, mert az egyik belső puffer negyedakkora lett. A csúcsérték 1080p-nél 6-17%-kal, 4K-nál 4-13%-kal, 8K-nál 2,5-11%-kal alacsonyabb.

A kis ARM processzorok többet nyernek, mint a hasonló szálszámmal dolgozó asztali gépek. Négy szálon, 10 bites videónál a megtakarítás esettől függően a Cortex-A53-on 11-24%, a Cortex-A55-ön 20-31%. Ezek takarékos magok, olcsó telefonokban, táblagépekben és tévéokosítókban találkozhatsz velük. A javulás főként abból jön, hogy az adatok korábban kerülnek a gyorsítótárba.

Az x86-os processzorokon a filmszemcsét hozzáadó AVX2-kódot írták át. Ezek a függvények kétszer-háromszor gyorsabbak. A szám erre az egy lépésre vonatkozik, a teljes videó dekódolása nem lesz háromszor gyorsabb.

## Hibajavítások

Az 1.6.0 kijavít egy összeomlást a 32 bites x86-os rendszereken, több, a megengedett területen kívüli memóriaelérést, a túl nagy képkockák kezelését és a rétegzett videó kimenetét is. Egy dekóderben a memóriahibák komolyak, hiszen idegenektől érkező fájlokat dolgoz fel. Már ezért is érdemes frissíteni.

## Mi következik

Kempf azt írja, hogy a munka java most a dav2d-re megy, amely az újabb AV2 formátum dekódere. A dav1d karbantartása folytatódik, tehát AV1-hez továbbra is nyugodtan építhetsz rá.

## Mit jelent ez a vállalkozásodnak

Ha csak nézed a videókat, nincs teendőd. A könyvtárat használó programok a saját frissítéseikkel hozzák az új verziót, és egy átlagos laptopon kicsi lesz a különbség.

Ha viszont a szervered a processzoron alakít át vagy elemez AV1-videókat, megéri kipróbálni. A saját fájljaiddal és a saját szálszámoddal mérj. Ahol sok kis feladat fut négy-négy szálon, ott 2-3%-ra számíthatsz, ahol egyetlen videót 64 szál dolgoz fel, ott nagyjából 40%-ra. Nézd meg azt is, melyik verzió van a médiaeszközeidben és a konténereidben, mert a rendszerfrissítés nem cseréli le a más programba beépített példányt.

Források: [Jean-Baptiste Kempf](https://jbkempf.com/blog/2026/dav1d-1.6.0/), [Phoronix](https://www.phoronix.com/news/dav1d-1.6-Released)
