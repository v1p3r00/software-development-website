---
title: "Javult a snapek futás közbeni engedélykérése az Ubuntun"
description: "A felhasználók akkor adhatnak rendszer- és hardverhozzáférést, amikor az alkalmazás kéri."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, disztribúciók, adatvédelem]
date: 2026-05-07 15:15
---

Az Ubuntu snap-alkalmazásokhoz tartozó engedélykérései ritkábbak és rugalmasabbak lettek, és már a mikrofonra is kiterjednek. A Canonicalnál dolgozó Oliver Calder 2026. május 6-án az Ubuntu Discourse fórumon írta le a változásokat, az OMG! Ubuntu május 7-én számolt be róluk. A funkció, amellyel futás közben lehet hozzáférést adni az alkalmazásoknak fájlokhoz és hardverhez, az Ubuntu 26.04-gyel először kerül LTS-kiadásba, bár még kísérleti.

## Hogyan működik az engedélykérés

A snap-alkalmazások bizonyos interfészekhez általában automatikusan csatlakoznak. A `home` interfész a saját mappa fájljaihoz és mappáihoz ad hozzáférést, a `camera` a webkamerához. Bekapcsolt engedélykéréssel az ilyen hozzáférést a felhasználónak külön jóvá kell hagynia.

Technikailag az AppArmor elfog minden olyan műveletet, amelyre nincs engedélyező szabály, és továbbadja a snapd-nek. A snapd megnézi, van-e már illeszkedő szabály. Ha nincs, megkéri az engedélykérő klienst, hogy mutasson párbeszédablakot, majd a felhasználó válaszából új szabályt készít.

## Mi új az Ubuntu 26.04-ben

Az engedélykérések ritkábban jelennek meg, és nagyobb irányítást adnak. Egy kérés engedélyezhető vagy elutasítható, és megadható, meddig érvényes az engedély. Bizonyos esetekben a hozzáférés adott mappákra szűkíthető, például egy képszerkesztő csak a Képek mappa egyik almappájában lévő PNG-fájlokat olvashatja. A párbeszédablakok új dizájnt kaptak, az AppArmor új funkciói pedig jobb „egyszeri engedélyezés” és „egyszeri elutasítás” válaszokat tesznek lehetővé.

Az alkalmazások mostantól az `audio-record` interfészen keresztül a mikrofonhoz is kérhetnek hozzáférést. Ehhez módosítani kellett a WirePlumbert, a hangmunkamenet-kezelőt, amely közvetlenül a snapd-től kérdez, ha egy alkalmazás hangot akar rögzíteni.

A funkció lépésről lépésre fejlődött. A `home` interfész engedélykérése az Ubuntu 24.10-ben jelent meg. Az Ubuntu 25.04 kevesebb ismétlődő kérést és a snapd újraindítását túlélő szabályokat hozott, az Ubuntu 25.10 pedig a kamerához tartozó kéréseket és a kijelentkezéskor lejáró ideiglenes szabályokat.

## Hogyan lehet kipróbálni

A funkció alapból ki van kapcsolva. Az Ubuntu 26.04 LTS-en a Security Center alkalmazásban kapcsolható be azzal az opcióval, amely előírja, hogy az alkalmazások kérjenek engedélyt a rendszerhez. Az Ubuntu 24.04 LTS-en előbb a Security Center snapet kell telepíteni. Mivel maga az engedélykérő kliens is snap, a fejlesztések az Ubuntu 24.04-re és 25.10-re is eljutnak. A megadott engedélyek később a Security Centerben kezelhetők.

## Korlátok

Az engedélykérés csak a snap-alkalmazásokra vonatkozik. A deb-csomagokat az AppArmor engedélykérés nélkül korlátozza, a Flatpak-alkalmazások pedig XDG portálokat használnak. Az engedélykérés csak azt a hozzáférést szűri, amelyet az alkalmazás interfésze amúgy automatikusan megadna, új jogokat nem ad. A Canonical a következő kiadási ciklusokban további funkciókat tervez, a kernelhez tartozó részeket pedig a fő kernelbe szeretné beküldeni.

Erről írt még: [Ubuntu Discourse](https://discourse.ubuntu.com/t/permissions-prompting-a-deep-dive/81785)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/ubuntu-snap-prompting-client-improved), 2026. május 7.
