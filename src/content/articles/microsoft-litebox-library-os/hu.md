---
title: "Kiadta a LiteBoxot a Microsoft, egy Rustban írt nyílt forrású könyvtár-OS-t"
description: "A vendég kernelek védelmére készült."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, nyílt forráskód, Rust]
date: 2026-02-05 11:15
---

A Microsoft közzétette a LiteBoxot, egy Rust nyelven írt, nyílt forráskódú könyvtár-operációs rendszert, amelynek fő célja a biztonság. A Help Net Security 2026. február 5-én számolt be a kiadásról. A kód MIT-licenccel érhető el a GitHubon.

## Mi a LiteBox

A Microsoft leírása szerint a LiteBox biztonságközpontú könyvtár-operációs rendszer, amely a virtualizációs hardver segítségével biztonságos kernelként védheti a vendégkernelt. A könyvtár-operációs rendszer a program által igényelt rendszerszolgáltatásokat egy, a programmal együtt futó könyvtárba csomagolja, ahelyett hogy egy teljes, általános célú kernelre támaszkodna. A projekt leírása szerint a cél a program és a gazdarendszer közötti felület szűkítése, ami csökkenti a támadási felületet.

A LiteBox a Linux Virtualization Based Security (LVBS) projekttel közösen készült. Ott a biztonsági szempontból kritikus funkciókat egy külön, megerősített környezetben futtatja, amely elszigeteli és védi a normál vendégkernelt. A Microsoft a memóriabiztonsága miatt választotta a Rustot, amely kizárja a C kódban gyakori hibák egész csoportjait, például a puffertúlcsordulást.

## Észak és Dél

A felépítésnek két oldala van. Az „északi” felület a programok felé néz, és a Unix rendszerhívásokat becsomagoló nix és rustix Rust-csomagok mintájára készült. A „déli” oldal egy platformfelület, amely a LiteBoxot ahhoz kapcsolja, amin éppen fut. Bármelyik északi réteg bármelyik déli platformmal kombinálható.

A tároló több felhasználást is felsorol:

- módosítatlan linuxos programok futtatása Windowson
- linuxos alkalmazások homokozóba zárása Linuxon
- programok futtatása AMD SEV-SNP bizalmas virtuális gépekben
- OP-TEE megbízható alkalmazások futtatása Linuxon
- futtatás LVBS alatt

## Korai állapot

A leírás szerint a projekt még gyorsan változik, és a programozási felületek a stabil kiadás előtt módosulhatnak. A Microsoft azt tanácsolja, hogy aki hosszú távú stabilitást igényel, várja meg a stabil kiadást, vagy készüljön fel a változásokhoz való alkalmazkodásra.

Erről írt még: [GitHub: microsoft/litebox](https://github.com/microsoft/litebox)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/02/05/microsoft-litebox-security-focused-open-source-library-os/), 2026. február 5.
