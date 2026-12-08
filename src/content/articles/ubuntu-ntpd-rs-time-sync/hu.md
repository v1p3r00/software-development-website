---
title: "Rustban írt ntpd-rs lehet az Ubuntu alapértelmezett időszinkronizálója"
description: "A Canonical évi 40 ezer euróval támogatja a Trifecta Tech Foundationt, a cél az Ubuntu 27.04."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, disztribúciók, nyílt forráskód]
date: 2026-07-04 07:15
---

A Canonical azt szeretné, ha az Ubuntu Rust nyelven írt szoftverrel tartaná pontosan az óráját. Az OMG! Ubuntu 2026. július 4-i beszámolója szerint az ntpd-rs lesz az Ubuntu alapértelmezett időszinkronizáló kliense és szervere az Ubuntu 27.04-ben. Tesztelésre már az októberben érkező Ubuntu 26.10-ben elérhető lesz.

## Mire jó az időszinkronizálás

Minden számítógépnek pontos órára van szüksége. A naplók, a biztonsági tanúsítványok, az ütemezett feladatok, a fájlrendszerek és a hálózati protokollok mind erre épülnek. A Linux-rendszerek a Network Time Protocol (NTP) segítségével tartják pontosan az órájukat, amely rendszeresen lekérdezi az internetes időszerverektől a pontos időt, és ehhez igazítja a helyi órát.

Az Ubuntu ebben a ciklusban már egyszer lecserélte időszinkronizáló eszközét. Az Ubuntu 25.10 a systemd-timesyncd helyett a chronyt vezette be, egy széles körben használt, C nyelven írt NTP-megvalósítást.

## Mi változik

A terv szerint a chronyt az ntpd-rs váltja. A Canonicaltől Jon Seager szerint az ntpd-rs idővel a linuxptp-t és a gpsd-t is leváltja időszinkronizálási célokra. Ezek az eszközök az adatközpontokban és távközlési hálózatokban használt Precision Time Protocolt, illetve a GPS-vevőkről érkező időt kezelik. A lépés magát az idődémont cseréli le, ahelyett hogy újabb rétegeket építene a meglévő összetevőkre.

## Miért Rust

A fő érv a memóriabiztonság. A rendszerszoftverek sok biztonsági hibája memóriakezelési tévedésekből ered, például puffertúlcsordulásból, amelyek gyakoriak a C kódban. A Rust ezek többségét már fordításkor megakadályozza. Egy idődémon magas jogosultsággal fut és a hálózattal kommunikál, ezért különösen védendő összetevő.

Az ntpd-rs-t a Trifecta Tech Foundation fejleszti, egy holland nonprofit szervezet, amely Rust nyelvű, nyílt forráskódú infrastruktúra-szoftvereket készít. Ennek támogatására a Canonical a szervezet Gold szponzora lett, évi 40 ezer euró vállalással. Seager szerint a Canonical örömmel mélyíti el a már most is eredményes kapcsolatát a Trifecta Tech Foundationnel. Erik Jonkers, a szervezet elnöke szerint a támogatás segít biztosítani projektjeik, köztük az ntpd-rs hosszú távú biztonságát és megbízhatóságát.

## Egy nagyobb terv része

A lépés a Canonical tágabb törekvésébe illik, hogy az alapvető rendszereszközöket Rust nyelvű változatokra cserélje. A Canonical társszponzora volt a sudo-rs-nek, a sudo parancs Rustban újraírt változatának, amely az Ubuntu 25.10-ben lett alapértelmezett, és átkerült az Ubuntu 26.04 LTS-be is. Az Ubuntu 25.10 a Rust alapú alapvető segédprogramokra is áttért. Nem mindenki meggyőződött. A kritikusok szerint az újraírások új hibákat és kompatibilitási hiányokat hoznak, az OMG! Ubuntu maga is úgy fogalmazott, hogy a Rust memóriabiztonsága híres, egyesek szerint túlértékelt.

Az Ubuntu 26.10 tesztidőszaka mutatja meg, készen áll-e az ntpd-rs arra, hogy asztali gépek és szerverek millióin legyen alapértelmezett.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-ntpd-rs-rust-time-sync), 2026. július 4.
