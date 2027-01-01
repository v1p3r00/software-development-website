---
title: "Megjelent a Freenet 1.0: szerverek nélküli hálózat Rustban, de anonimitást nem ígér"
description: "Ian Clarke újraírt hálózata a felhasználók gépein futtat csevegőt, fórumot és játékokat. A projekt figyelmeztet, hogy az anonimitás miatt ne bízz benne."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router külső antennákkal"
coverCredit: "Fotó: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-hírek, open-source]
date: 2027-01-01 07:12
image: /articles/freenet-1-0-rust-rewrite/share-hu.jpg
---

2026. december 25-én megjelent a Freenet 1.0, egy olyan hálózat, amely központi szerverek helyett a felhasználók gépein futtatja az alkalmazásokat. Az eredeti Freenetet Ian Clarke 1999-ben indította el. Az új változatot teljesen újraírták Rust nyelven, és éppen azt az ígéretet hagyja el, amelyről a régi ismert volt. Nem garantál anonimitást.

Ezt maga a projekt mondja ki. A gHacks szerint a gyakori kérdések oldalán az áll, hogy a Freenet nem tartja magát anonimitást adó rendszernek, és nem szabad ilyenként számítani rá.

## Hogyan működik

Minden felhasználó egy peer nevű programot futtat, amely a gép sávszélességéből, tárhelyéből és számítási kapacitásából ad át valamennyit. A hálózat összes alkalmazását ezek a gépek szolgálják ki együtt. Ha egy alkalmazás népszerű lesz, több gép tárolja az adatait, így a kapacitás elvileg együtt nő az igénnyel.

A program Windowsra, macOS-re és Linuxra érhető el, mobilalkalmazás még nincs. Böngészős változattal telepítés nélkül is körülnézhetsz. Ez azonban a projekt által üzemeltetett gépen fut, és a kulcsaidat is az őrzi, amíg nem telepítesz saját peert.

## Mi érhető el már most

Több mint 180 alkalmazás és oldal szerepel az Atlas nevű katalógusban, amely szintén a Freeneten fut. Néhány példa:

- **River**, a projekt hivatalos csoportos csevegője
- **Fora**, fórumokhoz és képes üzenőfalakhoz
- **Freebird**, mikroblog
- **FreeHole**, titkosított fájlküldéshez
- **FreeChess**, **FreePlace** és **VoxRedux**, vagyis sakk, közös pixelvászon és közös 3D-s világ

Az 1.0-s verzió visszafelé kompatibilitást vállal az alkalmazásoknak, tehát a fejlesztők arra számíthatnak, hogy a munkájuk a frissítések után is működik. A peerek maguktól frissülnek, a régi verziók idővel leállnak. A telemetria alapból ki van kapcsolva. A projekt továbbra is kísérletinek nevezi a hálózatot, és még fel nem fedezett hibákra is számít.

## Két projekt közös múlttal

Clarke az Edinburghi Egyetemen kezdte az első Freenetet, amely névtelen közzétételre és olvasásra készült, Java nyelven. Ez 2023 márciusában különvált, és Hyphanet néven él tovább, a Freenet nevet pedig az új, Rust alapú projekt vitte tovább. A régi cikkek és útmutatók ezért egy másik programról szólnak.

Az új hálózatban a kérések több gépen haladnak át, és egyik sem látja a teljes útvonalat. A gHacks ezt a Torhoz és az I2P-hez hasonlítja, de hangsúlyozza, hogy ez az útválasztás következménye, nem garancia. Erősebb védelmet az alkalmazások adhatnak hozzá.

## Mit jelent ez neked

Egy decentralizált szolgáltatásnak nincs egyetlen szervere, amelyet le lehetne kapcsolni, vagy amely mindenki adatát őrzi. Ugyanez nehezíti a káros tartalmak eltávolítását és a fiók visszaszerzését, ha elveszik a kulcsod.

Ha kipróbálnád, a böngészős változattal a legegyszerűbb kezdeni. Olyan beszélgetésre használd, amelyből nem lesz baj, ha nyilvánosságra kerül. Ha saját peert telepítesz, ments a kulcsaidról, és figyeld, mennyi sávszélességet és tárhelyet használ.

Akinek a biztonsága múlik a névtelenségen, például egy újságíró forrásának, ne erre a célra válassza a Freenet 1.0-t. Ezt a projekt saját tájékoztatója sem ajánlja.

Forrás: [gHacks](https://www.ghacks.net/2026/12/27/freenet-1-0-decentralized-web-apps-anonymity/)
