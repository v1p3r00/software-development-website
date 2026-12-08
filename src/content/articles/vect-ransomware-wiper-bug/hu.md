---
title: "Hibás kódja miatt adattörlőként működik a Vect zsarolóvírus"
description: "A kutatók szerint a hiba miatt a váltságdíj kifizetése sem segít."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, zsarolóvírus]
date: 2026-04-29 16:15
---

A Vect zsarolóvírus kódjában olyan hiba van, amely a nagyobb fájlok többségét váltságdíj fejében való visszatartás helyett megsemmisíti a Check Point kutatói szerint. A hiba miatt a 128 KB-nál nagyobb fájlokat senki sem tudja visszafejteni, maguk a támadók sem. A Help Net Security 2026. április 29-én számolt be az eredményekről.

## Hogyan jutottak be a kutatók

A Vect zsarolóvírus-szolgáltatásként (RaaS) működik: a fejlesztők bérbe adják a kártevőt partnereknek, akik a támadásokat végrehajtják. A Vect partnerséget jelentett be a BreachForums kiberbűnözői fórummal, és minden regisztrált felhasználónak partnerkulcsot ajánlott. A Check Point regisztrált a BreachForumsra, és így hozzáfért a Vect kezelőfelületéhez és a zsarolóvírus-készítő eszközéhez.

Az eszközzel a kutatók elkészítették és elemezték a Vect 2.0 Windowsos, Linuxos és VMware ESXi-s változatát. Mindhárom statikusan fordított C++ program, amely beépítve tartalmazza a libsodium kriptográfiai könyvtárat, támogatja a hálózaton belüli oldalirányú mozgást, és ugyanazt a titkosított fájlformátumot írja.

## A hiba

A Vect a 128 KB-nál nagyobb fájlokat négy darabra osztja, és egymás után titkosítja őket, mindegyiket saját véletlenszerű nonce-szal, vagyis a visszafejtéshez szükséges egyszer használatos értékkel. Egy programozási hiba miatt a ciklus minden lépése ugyanabba a memóriaterületbe írja az új nonce-t. A fájlba csak az utolsó darab nonce-a kerül. Az első hármat sehol sem tárolja a program, így az általuk védett adat elvész.

A kutatók szerint a teljes helyreállítás senkinek sem lehetséges, a támadónak sem. A váltságdíj kifizetése tehát nem hozza vissza a nagy fájlokat. A hiba a Vect 2.0 minden platformváltozatában megvan, és egy valós támadásokban látott korábbi verzióban is.

## Még több hanyag kód

A Check Point további hibákat is talált. A zsarolóvírus nyers ChaCha20-IETF titkosítást használ hitelesítési réteg nélkül. A gyors, közepes és biztonságos sebességi módokat beolvassa, de csendben figyelmen kívül hagyja. Az elrejtő rutinok kioltják egymást, az elemzés elleni kód elérhetetlen, és egy szálkezelő lelassítja azt a titkosítást, amelyet gyorsítania kellene.

A kutatók következtetése szerint a művelet kriptográfiai és szoftverfejlesztési érettsége nincs arányban a művelet méretével.

## Mit kell tudniuk az áldozatoknak

A Vect kettős zsarolást hirdet, vagyis adatlopást és azzal való fenyegetést, hogy az adatokat egy kiszivárogtató oldalon közzéteszik. A készítő eszköz azonban nem tud adatlopó eszközt előállítani, ehhez a partnereknek külön eszköz kellene. Egyes partnerek csak a titkosítót vetik be, ami még kevesebb okot ad a fizetésre. A Help Net Security a Vectet a TeamPCP ellátásilánc-kampányhoz is kötötte. A védekezőknek az eset ismét azt mutatja, hogy az offline biztonsági mentés többet ér a támadók bármilyen ígéreténél.

Erről írt még: [The Register](https://www.theregister.com/2026/04/28/dont_pay_vect_a_ransom/)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/04/29/vect-ransomware-bug/), 2026. április 29.
