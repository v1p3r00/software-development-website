---
title: "Kerülőmegoldást kapnak a Micron 2100 és UMIS SSD-k a Linux 7.4-rc6-ban"
description: "A kiadásjelöltben sok NVMe-javítás van, köztük a Micron 2100 és az UMIS AM6B0 meghajtókhoz."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, kernel, hardver]
date: 2026-12-06 14:45
---

A Linux 7.4-rc6 egy sor NVMe-tárolójavítást hoz, köztük kerülőmegoldást két rosszul viselkedő SSD-hez, a Micron 2100AI/AT-hez és a UMIS AM6B0-hoz. A javítások Keith Busch karbantartó december 3-án küldött NVMe pull requestjével érkeztek, és bekerültek a hatodik kiadásjelöltbe, írta a Phoronix december 6-án.

## Meghajtó, amely lefagyasztja a rendszert

A súlyosabb eset a UMIS AM6B0. Luke Macken javítása szerint a meghajtó egy olyan PRP-lista vége utáni memóriát is olvas, amely teljesen kitölt egy 256 bájtos blokkot. A PRP-listák memóriában lévő táblázatok, amelyek megmondják a meghajtónak, hová írjon vagy honnan olvasson. Ha egy ilyen blokk az utolsó a memórialapján, a meghajtó kósza hozzáférése a következő lapra esik. Ha az a lap nincs leképezve, az IOMMU nem naplóz hibát, és a rendszer egyszerűen lefagy. A hibát egy ThinkPad T14s Gen 7-en jelentették, ahol a fagyás RCU stall figyelmeztetésekként jelent meg a kernelnaplóban.

A javítás új kivételt vezet be NVME_QUIRK_DMAPOOL_ALIGN_512 néven, amelyet a kernel csak erre a meghajtóra alkalmaz. Az ilyen kivételekkel a Linux megkerülheti egyes eszközök firmware-hibáit anélkül, hogy mindenki másnál megváltozna a működés.

## A Micron meghajtói

A második kivételt, az NVME_QUIRK_APST_BUF_512-t Bean Huo küldte a Micron 2100AI és 2100AT meghajtókhoz. A neve az APST-re utal, vagyis arra az automatikus energiaállapot-váltásra, amellyel az NVMe meghajtók tétlenül energiát takarítanak meg. A pull request mindkét változást PCIe-kivételként foglalja össze a Micron 2100AI/AT és a UMIS AM6B0 számára.

## Nem csak kivételek

Az NVMe pull request 23 fájlt érintett. Martin George négy fabrics-javítást küldött, amelyek az újracsatlakozási és időtúllépési beállításokat védik a túlcsordulás ellen. A legnagyobb csoportot Guixin Liu adta, tizenegy commitot az NVMe target kódhoz, az FC target driverhez és a multipathhoz. Qiliang Yuan a multipath útvonalak aktiválását és a késleltetett eltávolítás beállítását javította.

Jens Axboe, a blokkréteg karbantartója szerint rc6-os javításai kicsit nagyobbak lettek, mint szerette volna, és hozzátette, hogy a 7.4-es kernel lezárásáig már csak apróságok várhatók. A végleges Linux 7.4 karácsony előtt várható. Az ilyen javításokat általában a stabil kernelekbe is visszaportolják, így az érintett meghajtók tulajdonosai a disztribúciójuk kernelfrissítéseivel is megkaphatják.

A pull request a [linux-nvme levelezőlistán](https://lists.infradead.org/pipermail/linux-nvme/2026-December/069002.html) olvasható, a UMIS-javítás pedig [itt](https://lists.infradead.org/pipermail/linux-nvme/2026-December/068919.html).

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-7.4-rc6-NVMe-Fixes), 2026. december 6.
