---
title: "Teljesen Rustban íródott a Bcachefs 1.40, az első mérések szerint gyorsabban olvas, de lassabban ír"
description: "A Phoronix összevetette a Bcachefs 1.40.1-et az 1.39.7-tel: javult a véletlenszerű olvasás, erősen visszaesett a véletlenszerű írás."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, nyílt-forráskód, fájlrendszer, rust]
date: 2026-12-18 07:03
image: /articles/bcachefs-1-40-rust-benchmarks/share-hu.jpg
---

A 2026. december közepén megjelent Bcachefs 1.40 az első olyan változata a copy-on-write elvű Linux-fájlrendszernek, amely teljes egészében Rustban készült. A Phoronix szerint a projekt úgy fogalmaz, hogy „no C remains in the codebase", vagyis nem maradt C-kód a forrásban. A lap december 16-án közölt mérésében a Bcachefs 1.40.1-et az előző, 1.39.7-es kiadással hasonlította össze, és vegyes képet kapott: a véletlenszerű olvasás gyorsult, a véletlenszerű írás és több más terhelés lassult.

## C-ből Rustba

A Bcachefs eredetileg C nyelvű fájlrendszer volt. A fejlesztők fokozatosan írták át Rustra, az 1.40-nel ez az átállás befejeződött. A Rust legfőbb előnye a rendszerprogramozásban a memóriabiztonság: a fordító eleve kizár olyan hibatípusokat, mint a felszabadított memória használata vagy a puffertúlcsordulás, amelyek C-ben gyakoriak. Egy fájlrendszernél, ahol egy hiba adatvesztést jelenthet, ez komoly érv. Egy ekkora átírásnál az a kérdés, hogy a teljesítmény megmarad-e, ezt vizsgálta a Phoronix.

A Bcachefs jelenleg a fő Linux-kernelfán kívül, külön frissítésként érhető el. A teszthez a Phoronix a bcachefs.org Debian-csomagjait használta.

## Hogyan mértek

Mindkét kiadással frissen formázták a meghajtót a hozzá tartozó bcachefs-tools verzióval, és alapértelmezett beállításokkal csatolták. A tesztgép egy Framework Desktop volt AMD Ryzen AI Max+ 395 (Strix Halo) processzorral és 2 TB-os WD_BLACK SN7100 NVMe SSD-vel. A Phoronix a szövegben nem közölt százalékos eltéréseket, ezért az alábbiak azt írják le, melyik verzió bizonyult gyorsabbnak.

## Ahol az 1.40 gyorsabb

A legegyértelműbb javulás a 4K-s véletlenszerű olvasásban látszik IO_uringgal, direkt I/O nélkül, ahol az 1.40.1 egy és tizenhat szálon is vezetett. Kódfordításban szintén az 1.40.1 volt elöl a Godot, a Linux-kernel (defconfig és allmodconfig) és az LLVM fordításánál. A Phoronix összegzése szerint azonban a fordítási sebességben összességében nincs érdemi különbség.

## Ahol az 1.40 lassabb

A gyenge pont a véletlenszerű írás. Mind a négy FIO 4K-s véletlenszerű írási tesztben, direkt I/O-val és anélkül, egy és tizenhat szálon is az 1.39.7 volt gyorsabb. A Phoronix szerint az 1.40-ben a 4K-s véletlenszerű írás teljesítménye „falling off a cliff", azaz zuhanórepülésbe kezdett. Az SQLite adatbázistesztben két, nyolc és tizenhat szálon az új kiadás kissé lemaradt. Direkt I/O-val az egyszálas véletlenszerű olvasást is az 1.39.7 nyerte.

A szekvenciális olvasás nagyjából stabil maradt, bár mind a négy grafikonon az 1.39.7 végzett elöl. A szekvenciális írás vegyes: direkt I/O nélkül mindkét tesztet az 1.40.1 nyerte, direkt I/O-val egy szálon az 1.39.7. A Gem5 fordításánál az 1.39.7 körülbelül tíz másodperccel volt gyorsabb, ez az egyetlen számszerű különbség, amelyet a Phoronix kiírt.

## Mit jelent ez a vállalkozásodnak

- Ahol Bcachefs fut írásigényes szervereken, például adatbázis vagy naplózás alatt, ott frissítés előtt érdemes tesztelni az 1.40-et. A véletlenszerű írás visszaesése elég nagy ahhoz, hogy számítson.
- Olvasásigényes és fordítási terhelésnél az eredmények alapján a frissítés kockázata kicsi.
- A teljesen Rust alapú kód hosszabb távon kevesebb memóriakezelési hibát hozhat, ezért érdemes követni a projektet, még ha nem is ezt a kiadást telepíted azonnal.
- A Bcachefs továbbra sincs a fő kernelben, így több karbantartási munkával jár, mint az ext4, az XFS vagy a Btrfs.

## Mi következik

A Phoronix külön cikkben hasonlítja össze a Bcachefs 1.40-et más Linux-fájlrendszerekkel. A következő 1.40.x kiadásokból kiderül, gyorsan javítható-e a véletlenszerű írás visszaesése most, hogy a kód már teljesen Rustban van.

Forrás: [Phoronix](https://www.phoronix.com/review/bcachefs-140)
