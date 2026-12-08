---
title: "Korai Snapdragon X2-támogatást kap az Ubuntu 26.10"
description: "A Canonical előzetes ISO-t adott ki többek között a Lenovo Yoga Slim 7 (11. generáció) géphez."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók, laptopok]
date: 2026-09-30 23:45
---

A Canonical kiadta az Ubuntu 26.10 tesztváltozatát, amely korai támogatást ad a Qualcomm új Snapdragon X2 chipjeivel szerelt laptopokhoz. Az Ubuntu 26.10 Snapdragon Concept nevű előzetes az Ubuntu 26.10 bétájára épül. A Canonicalnál dolgozó Tobias Heider jelentette be az [Ubuntu Discourse fórumán](https://discourse.ubuntu.com/t/ubuntu-concept-26-10-snapdragon-edition/88518), az OMG! Ubuntu 2026. szeptember 30-án számolt be róla.

## Melyik laptopok

A lemezkép ezeket a Snapdragon X2-es laptopokat támogatja:

- Lenovo Yoga Slim 7 (11. generáció)
- HP EliteBook X G2q
- ASUS Zenbook A14 és A16

Több első generációs Snapdragon X eszközt is támogat: a Lenovo IdeaPad Slim 3-at, a HONOR MagicBook Art 14-et és a Lenovo Ideacentre Mini 01q8x10 mini PC-t.

## Miért nehéz Linuxon az Arm laptop

Az Arm laptopok nem úgy indulnak és írják le a hardverüket, mint a tipikus x86-os PC-k. Minden modellnek saját eszközleírás és driverek kellenek a kernelben, egyes alkatrészek pedig olyan firmware-től függenek, amelyet csak a Windowszal szállítanak. Az Ubuntu 26.10 Linux 7.3-at használ az Ubuntu 26.04 LTS 7.0-s kernele helyett, és az OMG! Ubuntu szerint a Snapdragon X Elite fő ági támogatása az utóbbi kernelkiadásokban megérett. Egyes funkciókhoz még mindig egy meglévő Windows-telepítésből kell kinyerni a firmware-t a `qcom-firmware-extract` eszközzel.

## Hibákra számítani kell

Az előzetes célja, hogy korán kiderüljenek a hibák, és visszajelzés érkezzen. Heider arra számít, hogy a munka nagy része bekerül a végleges kiadásba. Az OMG! Ubuntu egyenesen fogalmaz: hibátlan élményre senki ne számítson. A Concept lemezképek kísérletiek, nem fix menetrend szerint jelennek meg, kevesebb tesztet kapnak, mint más lemezképek, és hivatalosan nem támogatottak. A hibákat a Launchpadon az `ubuntu-concept` projektnél kell jelenteni, a laptop típusával együtt.

## Ütemezés

A végleges Ubuntu 26.10 megjelenését 2026. október 15-re tervezték. A Canonical a Qualcommal közösen egy tanúsított Snapdragon X2 lemezképen dolgozik 2027-re, ahogy azt a [Canonical blogján](https://canonical.com/blog/ubuntu-coming-soon-to-qualcomm-snapdragon-x2-series-platforms) bejelentették.

## Miért fontos

A Snapdragon laptopok hosszú üzemidőt kínálnak, és a Windows on Arm gyorsan fejlődött. Linuxon a szélesebb és korábbi hardvertámogatás dönti el, hogy ezek a gépek valódi lehetőséggé válnak-e. Egy nagy disztribúció chipgyártóval közösen készített, tanúsított lemezképe sokkal könnyebben ajánlhatóvá tenné az Arm laptopokat a linuxos felhasználóknak.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-2610-snapdragon-x2), 2026. szeptember 30.
