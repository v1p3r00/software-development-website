---
title: "Kísérleti jelleggel fut az Ubuntu az Nvidia RTX Spark Arm-laptopokon"
description: "A Canonical Ubuntu 26.04-alapú koncepciós képfájlt adott ki, amely még nem éles használatra való, és például az alvó mód sem megbízható."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, linux, disztribúciók, hardver]
date: 2026-12-01 23:45
---

A Canonical kísérleti Ubuntu képfájlt adott ki az Nvidia RTX Spark platformra épülő laptopokhoz. Ezek új, Arm alapú gépek, amelyek Windows 11 on Arm rendszerrel kerülnek forgalomba. A kiadásról Joey Sneddon írt az OMG! Ubuntun 2026. december 1-jén.

## Mi az RTX Spark

Az RTX Spark laptopokat az ASUS, a Dell és a HP gyártja. A chip legfeljebb 20 Arm processzormagot és egy legfeljebb 6144 CUDA magos, integrált Nvidia Blackwell GPU-t egyesít. A CPU és a GPU legfeljebb 128 GB LPDDR5X memórián osztozik, legfeljebb 300 GB/s sávszélességgel. Összehasonlításképp az OMG! Ubuntu megjegyzi, hogy egy asztali RTX 5070 672 GB/s-ot tud. A nagy közös memóriában nagyobb MI-modellek futhatnak helyben, mint amennyi egy átlagos laptop GPU-ba beférne.

## Az Ubuntu képfájl

A képfájl az Ubuntu 26.04-re épül, és koncepciónak számít. A Canonical egyértelműen közli, hogy nem éles használatra kész. Az ismert hibák között szerepel a megbízhatatlan alvó mód. A felhasználóknak az Ubuntu telepítése előtt a gyárilag telepített rendszerből kell frissíteniük az RTX Spark firmware-t.

Alapértelmezés szerint a rendszermemória felét a GPU kapja. A Canonical egy carve out szkriptet ad, amellyel ez a felosztás módosítható, hogy a közös memória a lehető legjobban kihasználható legyen. A telepítés lépései a Canonical [RTX Spark telepítési útmutatójában](https://ubuntu.com/docs/nvidia-workstation/how-to/rtx-spark/) vannak, az [ismert hibák listája](https://ubuntu.com/docs/nvidia-workstation/reference/rtx-spark-known-issues/) pedig azt követi, mi nem működik még.

## MI-modell snapként

A Canonical az Nvidia Nemotron Bolt modelljét is snap csomagba tette. Ez egy nyílt, mixture-of-experts felépítésű modell eszközön futó MI-ügynökökhöz. RTX Sparkra hangolták, de más hardveren is fut. A `sudo snap install nemotron-3-5-bolt` paranccsal telepíthető, 22 GB a letöltés, és az Nvidia szerint úgy tervezték, hogy 24 GB memóriába beférjen.

## Miért az Ubuntu

Az OMG! Ubuntu szerint az Ubuntu támogatás várható volt. Sok fejlesztő Ubuntut használ CUDA munkához, a Canonical és az Nvidia régóta partnerek, az Nvidia DGX Spark asztali gépe pedig már most Ubuntu alapú DGX OS-t futtat. Azoknak a fejlesztőknek, akik hordozható gépet szeretnének sok GPU memóriával MI-munkához, a Linux RTX Sparkon vonzóbb lehet a Windowsnál, ha a támogatás beérik.

Erről írt még a [Canonical](https://ubuntu.com//blog/ubuntu-on-nvidia-rtx-spark).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/12/ubuntu-nvidia-rtx-spark-laptops), 2026. december 1.
