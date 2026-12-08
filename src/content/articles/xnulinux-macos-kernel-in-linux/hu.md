---
title: "Az XNULinux virtuális gép nélkül futtatja a macOS asztalt Linuxon"
description: "A kísérleti projekt modulként tölti be az Apple XNU kernelét a Linux kernelbe. Egyelőre nehéz kipróbálni."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, visszafejtés, linux]
date: 2026-11-26 05:15
---

Egy új nyílt forrású projekt, az XNULinux az Apple XNU kernelét modulként tölti be a Linux kernelbe, így a macOS asztal natívan futhat Linuxon. A rendkívül kísérleti projektről Joey Sneddon írt az OMG! Ubuntun 2026. november 26-án, miután az OS X Daily felfigyelt rá.

## Hogyan működik

A projektet Heyang Zhou tette közzé a GitHubon. Az Apple nyílt XNU kernelforrását Linux kernelmodullá (xnu.ko) fordítja, és egy módosítatlan ARM64-es Linux kernelbe tölti. Egy második modul, a fki.ko köti össze a kettőt, és memóriát, processzoridőt és hálózatot ad a macOS oldalnak. A cikk szerint ez nem a Wine-hoz hasonló kompatibilitási réteg, és nem használ virtualizációt vagy hipervizort. A macOS folyamatai a linuxosok mellett, ugyanazon a processzoron futnak.

## Mi működik

A Finder és a Safari fut, a hálózat működik. A GPU-támogatás nincs kész, így a grafikát a processzor rajzolja. A macOS oldalról SSH-val lehet csatlakozni a linuxos géphez, de más integráció nincs a két rendszer között, az egyik oldal alkalmazásai nem jelennek meg a másikon.

## Mi kell hozzá

Az XNULinux csak ARM64-es hardveren működik, Intel vagy AMD alapú PC-n nem. Egy NVIDIA DGX Sparkon tesztelték, amelyen Ubuntu 24.04 LTS-alapú rendszer fut. Legalább 16 GB RAM és 4 KB-os memórialapokat használó Linux kernel kell. A felhasználónak saját macOS 27 telepítésre és Xcode-dal felszerelt Mac elérésére is szüksége van. Telepítő vagy egyszerű szkript nincs, így ma még nem lehet csak úgy letölteni és futtatni.

## Fenntartások

A macOS elindításához a projekt egyes biztonsági funkciókat foltoz vagy lazít, ezt a fejlesztő átmeneti megoldásnak nevezi. Az Apple licencfeltételei a macOS-t csak Apple hardveren engedik, ami korlátozza a jogszerű használatot más gépeken. Sneddon kételkedik abban, hogy a projektből használható eszköz lesz, de szerinte új életet adhat a hackintosh-közösségnek, amely azóta hanyatlik, hogy az Apple saját ARM chipekre váltott. Technikai kísérletként megmutatja, mennyi múlik a macOS-ben az XNU-n, és mennyire kevés a hardveren.

Erről írt még az [XNULinux a GitHubon](https://github.com/AFK-surf/xnulinux/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/xnulinux-runs-mac-desktop-on-linux-natively), 2026. november 26.
