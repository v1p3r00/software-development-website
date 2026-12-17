---
title: "Vyšlo FreeBSD 15.2 s postkvantovými kľúčmi pre SSH"
description: "FreeBSD 15.2 vytvára hybridné kľúče ML-DSA-44/Ed25519 pre SSH, posilňuje jadro a podporuje 800 Gb/s Ethernet. Podpora potrvá do septembra 2027."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servery v racku"
coverCredit: "Foto: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-správy, open source, freebsd]
date: 2026-12-17 07:23
image: /articles/freebsd-15-2-released/share-sk.jpg
---

Projekt FreeBSD vydal verziu FreeBSD 15.2, tretie vydanie z vetvy stable/15. [Oficiálne oznámenie](https://www.freebsd.org/releases/15.2R/announce/) nesie dátum utorok 15. decembra. Vydanie prišlo približne o týždeň neskôr, než sa plánovalo: finálne zostavenie sa posunulo pre neskorú dávku bezpečnostných opráv, pričom mnohé z nich sa podľa [Phoronixu](https://www.phoronix.com/news/FreeBSD-15.2-RELEASE) našli s pomocou nástrojov AI.

## Postkvantová kryptografia a bezpečnosť

Najvýraznejšia zmena sa týka SSH. FreeBSD 15.2 prináša OpenSSH 10.6p2 a automaticky vytvára hybridné kľúče hostiteľa ML-DSA-44/Ed25519. ML-DSA je podpisová schéma navrhnutá tak, aby odolala útokom budúcich kvantových počítačov, Ed25519 je rozšírený klasický algoritmus. Kombinácia oboch znamená, že spojenie zostane chránené, kým odolá aspoň jeden z nich.

Jadro dostalo ďalšie posilnenie: ochranu zásobníka, ochranné stránky pre exec buffre a pravidlá založené na cestách pre bezpečnostný modul mac_do(4). Vydanie obsahuje aj viacero bezpečnostných opráv z obdobia prípravy vydania.

## Hardvér, cloud a nástroje

V sieťovej oblasti FreeBSD 15.2 pridáva nové ovládače pre sieťové karty s rýchlosťou 2,5 až 10 Gbit/s, podporu SR-IOV pre hardvér Intel a Broadcom, podporu 800 Gb/s Ethernetu a kariet ConnectX-9 v ovládači mlx5 a kTLS offload pre adaptéry Broadcom bnxt. Notebooky dostávajú opravy Wi-Fi pri uspaní a prebudení a novú voľbu backlight_enable v rc.conf, ktorá zachová jas obrazovky aj po reštarte.

Odporúčaným spôsobom inštalácie je teraz balíčkovaný základný systém, pri ktorom sa samotný operačný systém inštaluje a aktualizuje ako balíky. Základné balíky sa dajú experimentálne zostaviť aj na Linuxe a macOS. Clang predvolene používa linker ld.lld z projektu LLVM.

V cloude FreeBSD ponúka hotové desktopové obrazy pre Amazon EC2, ktoré štartujú do prostredia KDE so zapnutým vzdialeným prístupom XRDP.

Medzi aktualizované komponenty patria LLVM 21, OpenSSL 3.5.9, OpenZFS 2.4.4 a XZ 5.8.4. Podporované architektúry sú amd64, aarch64, armv7, powerpc64, powerpc64le a riscv64.

## Doba podpory

FreeBSD 15.2 bude podporované do 30. septembra 2027. Predchádzajúce vydanie 15.1 končí 31. marca 2027 a celá séria 15 má podporu do 31. decembra 2029. Ďalšia hlavná verzia FreeBSD 16.0 sa podľa Phoronixu očakáva v decembri 2027.

## Čo to znamená pre vašu firmu

- Ak prevádzkujete servery s FreeBSD 15.1, naplánujte prechod pred marcom 2027, keď sa bezpečnostné aktualizácie pre 15.1 skončia.
- FreeBSD teraz automaticky vytvára hybridné postkvantové kľúče hostiteľa. Overte, či vaše SSH klienty a automatizácia zvládajú nový typ kľúča, a podľa potreby aktualizujte záznamy v known_hosts.
- Tímy, ktoré v CI zostavujú obrazy FreeBSD, môžu skúsiť zostavovať základné balíky na linuxových runneroch.
- Podpora 800 Gb/s a SR-IOV je dôležitá pre výrobcov sieťových zariadení postavených na FreeBSD.

Zdroj: [FreeBSD Project](https://www.freebsd.org/releases/15.2R/announce/), [Phoronix](https://www.phoronix.com/news/FreeBSD-15.2-RELEASE)
