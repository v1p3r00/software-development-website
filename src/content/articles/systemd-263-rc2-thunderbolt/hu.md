---
title: "Thunderbolt- és USB4-eszközöket érintő változást hoz a systemd 263-rc2"
description: "A 263-as ciklus az első Rust-programokat, egy pszeudo-TTY közvetítőt és a systemd-manifest eszközt is hozza."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, nyílt forráskód]
date: 2026-12-05 06:15
---

A systemd 263 második kiadásjelöltje, amely 2026. december 4-én jelent meg, olyan változást hoz, amellyel a Thunderbolt- és USB4-eszközök már a rendszerindítás korábbi szakaszában is működnek. A Phoronix szerzője, Michael Larabel ugyanaznap írt a kiadásról. Az első kiadásjelölt november végén jelent meg.

## Thunderbolt-eszközök az initrd-ben

A Thunderbolt- és USB4-eszközök közvetlenül hozzáférhetnek a rendszermemóriához, ezért a Linux régóta megköveteli, hogy használat előtt engedélyezzék őket, védelemként a rosszindulatú perifériákon keresztüli támadások ellen. A legtöbb asztali gépen ezt a boltd démon intézi. A gond az időzítés: a boltd csak a teljes rendszer elindulása után indul el. Az initrd-ben, a kis korai indítási környezetben, egy Thunderbolt-dokkoló mögötti billentyűzet vagy meghajtó nem feltétlenül működik.

A systemd 263-rc2 alapértelmezett szabályt ad, amely automatikusan engedélyezi a Thunderbolt-eszközöket, ha a rendszeren aktív a hardveres IOMMU DMA-védelem. Az IOMMU korlátozza, hogy egy eszköz melyik memóriát érheti el, így ebben az esetben az automatikus engedélyezés biztonságosnak számít. A szabály a boltd saját automatikus engedélyezési viselkedését követi.

A gyakorlatban így egy dokkolón keresztül csatlakozó billentyűzettel be lehet írni a lemeztitkosítási jelszót indításkor, és az USB4-en csatlakozó tárhely már a fő rendszer indulása előtt használható.

## Az rc2 további változásai

A kiadásjelölt hozzáadja az Uapi16Manifestet a közös MIME-adatbázishoz. A systemd-stub több helyet foglal a PE-fejlécében, így egyetlen egyesített kernelkép (UKI) több ARM64-es rendszer eszközfáját hordozhatja a stub újraépítése nélkül. A TPM2-eszköz automatikus felismerése figyelembe veszi a $SYSTEMD_TPM2_DEVICE környezeti változót. A virtuális gépek indítására szolgáló systemd-vmspawn a termékcsaládot systemd-vmspawn értékre állítja, ami a /sys/class/dmi/id/product_family fájlban látszik.

## Mit hoz a systemd 263

Az első kiadásjelölt hozta a ciklus nagyobb változásait: a Rustban írt programok kezdeti támogatását, egy új, kísérleti pszeudoterminál-közvetítőt és az új systemd-manifest eszközt. A Rust bevezetése a Linux alapszoftvereinek tágabb irányát követi, ahol az új kódhoz egyre inkább memóriabiztos nyelveket használnak.

A systemd 263 a kiadásjelölt-szakasz végén jelenik meg. A disztribúciók ezután a saját menetrendjük szerint veszik át, a folyamatosan frissülő kiadások, például az Arch Linux és a Fedora fejlesztői ága általában elsőként. A letöltések és a teljes változásnapló a projekt GitHub-oldalán érhetők el.

Forrás: [Phoronix](https://www.phoronix.com/news/systemd-263-rc2), 2026. december 4.
