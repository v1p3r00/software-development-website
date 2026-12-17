---
title: "Megjelent a FreeBSD 15.2, posztkvantumos SSH-gazdakulcsokkal"
description: "A FreeBSD 15.2 hibrid ML-DSA-44/Ed25519 SSH-kulcsokat hoz létre, megerősíti a kernelt és támogatja a 800 Gb/s-os Ethernetet. 2027 szeptemberéig kap támogatást."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade szerverek egy rackben"
coverCredit: "Fotó: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-hírek, nyílt forráskód, freebsd]
date: 2026-12-17 07:23
image: /articles/freebsd-15-2-released/share-hu.jpg
---

Megjelent a FreeBSD 15.2, a stable/15 ág harmadik kiadása. A [hivatalos bejelentés](https://www.freebsd.org/releases/15.2R/announce/) keddi, december 15-i dátumot visel. A kiadás nagyjából egy héttel később érkezett a tervezettnél: a végső változatot egy késői biztonsági javításcsomag miatt halasztották el, és a [Phoronix](https://www.phoronix.com/news/FreeBSD-15.2-RELEASE) szerint a javítások jelentős részét MI-eszközök segítségével találták meg.

## Posztkvantumos titkosítás és biztonság

A legfontosabb változás az SSH-t érinti. A FreeBSD 15.2 az OpenSSH 10.6p2-es verzióját hozza, és mostantól automatikusan hibrid ML-DSA-44/Ed25519 gazdakulcsokat hoz létre. Az ML-DSA olyan aláírási eljárás, amelyet a jövőbeli kvantumszámítógépek támadásainak kivédésére terveztek, az Ed25519 pedig a széles körben használt klasszikus algoritmus. A kettő együtt azt jelenti, hogy a kapcsolat addig védett marad, amíg bármelyik eljárás kitart.

A kernel is erősebb védelmet kapott: veremvédelmet, őrlapokat az exec pufferekhez és útvonalalapú szabályokat a mac_do(4) biztonsági modulhoz. A kiadás több biztonsági javítást is tartalmaz, amelyek a kiadási ciklus alatt kerültek be.

## Hardver, felhő és eszközök

Hálózati téren a FreeBSD 15.2 új meghajtókat hoz a 2,5-10 Gbit/s-os hálózati kártyákhoz, SR-IOV-támogatást Intel és Broadcom hardverekhez, 800 Gb/s-os Ethernet- és ConnectX-9-támogatást az mlx5 meghajtóban, valamint kTLS-gyorsítást a Broadcom bnxt adapterekhez. A laptopok wifijénél javították az alvó állapotból való visszatérést, és az rc.conf új backlight_enable beállítása újraindítás után is megőrzi a kijelző fényerejét.

Mostantól a csomagolt alaprendszer az ajánlott telepítési mód, amelyben maga az operációs rendszer is csomagokként települ és frissül. Az alapcsomagok Linuxon és macOS-en is lefordíthatók, ez még kísérleti funkció. A Clang alapértelmezésben már az LLVM saját linkerét, az ld.lld-t használja.

A felhőben a FreeBSD kész asztali képfájlokat kínál az Amazon EC2-n, amelyek KDE asztallal és bekapcsolt XRDP távoli eléréssel indulnak.

A frissített komponensek között van az LLVM 21, az OpenSSL 3.5.9, az OpenZFS 2.4.4 és az XZ 5.8.4. A támogatott architektúrák: amd64, aarch64, armv7, powerpc64, powerpc64le és riscv64.

## Támogatási idő

A FreeBSD 15.2 2027. szeptember 30-ig kap támogatást. Az előző pontkiadás, a 15.1 támogatása 2027. március 31-én ér véget, a teljes 15-ös sorozat pedig 2029. december 31-ig támogatott. A Phoronix szerint a következő főverzió, a FreeBSD 16.0 2027 decemberében várható.

## Mit jelent ez a vállalkozásodnak

- Ha FreeBSD 15.1-es szervereket üzemeltetsz, 2027 márciusa előtt tervezd be a frissítést, mert akkor megszűnnek a 15.1 biztonsági frissítései.
- A FreeBSD mostantól automatikusan hibrid posztkvantumos gazdakulcsokat hoz létre. Ellenőrizd, hogy az SSH-klienseid és automatizációid kezelik-e az új kulcstípust, és szükség esetén frissítsd a known_hosts bejegyzéseket.
- Ha a csapatod CI-ban épít FreeBSD-képfájlokat, már kísérletezhet az alapcsomagok Linuxos fordításával.
- A 800 Gb/s-os és SR-IOV-fejlesztések a FreeBSD-re épülő hálózati eszközök és appliance-ek gyártóinak fontosak.

Forrás: [FreeBSD Project](https://www.freebsd.org/releases/15.2R/announce/), [Phoronix](https://www.phoronix.com/news/FreeBSD-15.2-RELEASE)
