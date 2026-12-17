---
title: "Nyolc év után új kiadással jelentkezett a PureDarwin"
description: "Az Apple nyílt forrású Darwin 25.5-ös kódjára épülő közösségi rendszer Wayland asztallal, Linuxból átvett GPU-meghajtókkal és x86_64 és ARM képfájlokkal tér vissza."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Szervizeléshez szétszedett laptop"
coverCredit: "Fotó: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-hírek, nyílt forráskód, operációs rendszerek]
date: 2026-12-17 07:18
image: /articles/puredarwin-2026-12-release/share-hu.jpg
---

A PureDarwin, az Apple macOS rendszerének nyílt forrású részeiből épülő közösségi operációs rendszer, nyolc év után kiadta első új verzióját. Az „A Fresh Start” becenevű 2026.12-es kiadást vasárnap, december 13-án jelentették be a projekt honlapján. Telepíthető képfájlok készültek x86_64 PC-kre, virtuális gépekre és néhány ARM eszközre.

A Darwin az a nyílt forrású alap, amelyet az Apple a macOS alatt közzétesz: az XNU kernel és egy egyszerű felhasználói környezet. Önmagában sosem volt használható asztali rendszer. A PureDarwin célja, hogy azzá tegye.

## Mi van a kiadásban

Az új verzió a Darwin 25.5-ön alapul, ez a macOS 26.5 mögötti kód. A [kiadási megjegyzések](https://puredarwin.org/news/PureDarwin-2026-12-A-Fresh-Start.html) szerint a programok továbbra is macOS 26.5-öt látnak, a projekt viszont saját, év és hónap alapú verziószámot használ, hogy az olyan gyorsjavítások, mint a tervezett 2026.12.1, ne függjenek az Apple forráskiadásaitól.

A projekt által felsorolt főbb változások:

- A rendszer fordításához már nem kell az Apple SDK. A build nyílt forrású fejlécfájlokból állítja össze a saját SDK-ját, így elég hozzá egy Linuxos gép Nix-szel.
- Wayland asztal a neuswc kompozitorra építve, a Finder pedig helyi menüket, háttérben futó másolást és asztali ikonokat kapott.
- Linuxból átvett GPU-meghajtók: amdgpu, Intel i915 és Nouveau. Az NVIDIA R580-as meghajtója Maxwell, Pascal és Volta kártyákon fut.
- Wi-Fi FreeBSD-meghajtókkal. A Phoronix szerint ez a réteg a Haiku FreeBSD hálózati kompatibilitási kódjára épül, a Linux-meghajtók támogatása pedig a FreeBSD LinuxKPI-jára.
- Néhány módosítatlan macOS-program, például a Firefox, elindul.

A pdlinux nevű külön mód Linux kernel fölött futtatja a PureDarwint. A projekt szerint itt a Steam bejelentkezik, a Microsoft Word pedig megnyitja az ablakát és a menüit, bár a Word tartalmának kirajzolása és a Metal grafika még készül.

## Hardvertámogatás és korlátok

A kiadás x86_64 PC-ket, QEMU virtuális gépeket és a Snapdragon 8cx Gen 3-as Lenovo ThinkPad X13s-t célozza. Az NVIDIA Jetson TX1 és az Orange Pi Zero 3 és 4 lapok támogatása kevésbé előrehaladott. Apple Silicon támogatás ebben a kiadásban nincs.

Az első tesztek megmutatják a hiányosságokat. Michael Larabel, a Phoronix szerzője több AMD-s gépen is kipróbálta a képfájlokat a laborjában, de egyiken sem sikerült végigvinni az UEFI-indítást. A projekt maga is azt írja, hogy a hardvermeghajtókat még több gépen rendbe kell tenni, a laptopok alvó módját és akkumulátortámogatását pedig a 2027.1-es kiadásra tervezik.

## Háttér

A PureDarwin évekig szunnyadt. Egy tervezett 20.5-ös kiadás sosem jelent meg, fejlesztői képfájl maradt. Az új bejegyzés egy kis közreműködői csapatot nevez meg a kompatibilitási munka, a Qualcomm-portok és a Nix-csomagolás mögött, valamint a projekt korábbi karbantartóit.

## Mit jelent ez neked

- A legtöbb felhasználónak ez érdekesség és kísérleti terep, nem napi rendszer. Kezeld így, és először virtuális gépen próbáld ki.
- Az XNU belső működése iránt érdeklődő fejlesztők most olyan fordítható Darwin környezetet kapnak, amelyhez nem kell Mac és Apple SDK.
- A Linuxból és FreeBSD-ből átvett meghajtók jelentik a legfontosabb részt. Ezen múlik, hogy a PureDarwin elfut-e átlagos PC-ken.

Forrás: [Phoronix](https://www.phoronix.com/news/PureDarwin-2026.12), [PureDarwin](https://puredarwin.org/news/PureDarwin-2026-12-A-Fresh-Start.html)
