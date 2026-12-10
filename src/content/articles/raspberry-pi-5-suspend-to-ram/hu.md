---
title: "Előzetes kiadásban érkezik az alvó mód a Raspberry Pi 5, a CM5 és a Pi 500 gépekre"
description: "Béta kernellel és újraírt bootloaderrel a Pi 5 család nagyjából 230-370 mW-on alszik, és ott folytatja, ahol abbahagyta. USB- és hálózati bootolásnál még nem ajánlott."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Raspberry Pi 4 egylapos számítógép"
coverCredit: "Fotó: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-hírek, maker, linux]
date: 2026-12-10 07:00
---

A Raspberry Pi előzetes kiadásban elérhetővé tette a suspend-to-RAM, vagyis a memóriába történő alvó mód támogatását a Raspberry Pi 5, a Compute Module 5, a Raspberry Pi 500 és a Raspberry Pi 500+ számára. A funkcióval, amelyet Tim Gover jelentett be december 7-én a Raspberry Pi hírportálján, a lapok alacsony fogyasztású alvásba léphetnek, majd pontosan ott folytathatják a futó programokat, ahol abbahagyták, ahogy egy laptop a fedele lecsukásakor. Alvás közben egy Pi 5 nagyjából 230-370 mW-ot fogyaszt. A használatához bétaszoftver és frissen írt bootloader kell, a Raspberry Pi pedig előzetesnek, nem kész funkciónak nevezi.

## Hogyan működik

Alváskor a Linux-kernel minden illesztőprogramot nyugalmi állapotba hoz, és átadja a vezérlést a firmware-nek. A firmware önfrissítő (self-refresh) módba teszi az SDRAM-ot, amely így nagyjából 25 mW-tal megőrzi a tartalmát, és lekapcsolja a CPU-t és a perifériákat. A lapka egy kis, mindig bekapcsolt része megőrzi az állapotot, és ébresztőjelre vár. Ébredéskor a firmware visszaadja a tápellátást és az órajeleket, visszahozza a memóriát, és a CPU-t a RAM-ban végig bent maradt kernelbe lépteti vissza. Az illesztőprogramok újrainicializálódnak, a felhasználói programok pedig folytatják a futást. Az alkalmazásoknak általában nincs szükségük módosításra.

A munka nagy része az illesztőprogramokra ment el. A bejegyzés szerint sokuk elvesztette a beállításait, amikor alvás közben áramtalanították őket. Peter Bailey nyári gyakornok, aki a kernel- és felhasználói oldali munkát végezte, összevetette a regiszterértékeket alvás előtt és után, és mentő-visszaállító függvényeket írt az egyszerűbb illesztőkhöz. A teszteléshez minimális RAM-lemezes képfájlt és soros konzolt használt.

Alvás közben a maradék fogyasztás nagy része az RP1 I/O-vezérlőre, a BCM2712 processzorra és az Ethernet PHY-re jut. A Raspberry Pi USB-C-s tápegységeivel a konnektornál mérve a teljes fogyasztás 600 mW alatt marad, jellemzően 450 mW.

## Mi ébresztheti fel

Jelenleg a következők ébreszthetik fel a lapot:

- a bekapcsológomb, amely egyelőre az egyetlen támogatott GPIO-jellegű ébresztőjel, és külső érzékelőre is köthető
- a valós idejű óra riasztása, amely a /sys/class/rtc/rtc0/wakealarm fájlon keresztül állítható be
- opcionálisan a HDMI CEC vagy egy HDMI-csatlakoztatási esemény

Az RP1 tetszőleges GPIO-lábáról való ébresztés nem érhető el. Gover szerint ez „might come later", vagyis később jöhet, de ehhez „some non-trivial updates to the RP1 firmware", azaz az RP1 firmware nem triviális frissítése kellene. A bejegyzés egy picamera2-t használó Python-példát is tartalmaz, amely fotót készít, 60 másodperccel későbbre állít RTC-riasztást, majd alvásba lép. Ez a minta olyan időszakos feladatokhoz való, amelyeknek a futások között nagyon kevés energiát szabad fogyasztaniuk.

## Hogyan lehet kipróbálni

Az előzetes kiadáshoz a legújabb 64 bites Raspberry Pi OS (Trixie) kell, és a lapnak SD-kártyáról, eMMC-ről vagy NVMe-ről kell bootolnia. Az USB-s és hálózati bootolás még nem ajánlott. A bootloadert teljesen újra kell írni egy Raspberry Pi Imagerrel elkészített helyreállító képfájllal, amelyet egyszer egy tartalék SD-kártyáról kell elindítani. A bejegyzés figyelmeztet, hogy egy normál, A/B módú bootloader-frissítés ezt nem végzi el.

Ezután a raspi-configban (Advanced Options, Beta access) be kell kapcsolni a bétaszoftvereket, teljes rendszerfrissítéssel fel kell telepíteni az előzetes kernelt, és az asztali leállítás menüből vagy a `systemctl suspend` paranccsal lehet alvásba küldeni a gépet. Gover a hozzászólásokban azt írta, hogy a kernelmódosítások „before too long", vagyis hamarosan bekerülnek a stabil kernelbe, dátumot azonban nem adott meg.

Alvás előtt az operációs rendszer lemezre szinkronizálja az adatokat, így egy áramszünet alvás közben elvileg nem rongálja meg a fájlrendszert, a nyitott alkalmazások mentetlen munkája azonban elveszhet. A lemezre mentő hibernálás aktív fejlesztés alatt áll. A régebbi modellek, például a Pi 4, nem tudják ugyanígy lekapcsolni a VPU tápszigetét, ezért nem részei az előzetes kiadásnak.

## Mit jelent ez neked

Akkumulátoros és napelemes projekteknél az alvó mód megváltoztatja, mire képes egy Pi 5. Egy vadkamera, meteorológiai állomás vagy szenzoros adatgyűjtő időzítőre vagy gombnyomásra felébredhet, másodpercek alatt elvégezheti a dolgát a már betöltött szoftverrel, majd egy watt töredékén alhat tovább, ahelyett hogy üresjáratban futna, vagy minden alkalommal teljesen újraindulna. A Pi 500 és 500+ asztali felhasználóinak a megszokott alvás gombot hozza el. Mivel bétaszoftverről van szó, amely a bootloadert is újraírja, előbb egy tartalék lapon vagy SD-kártyán érdemes kipróbálnod.

Forrás: [Raspberry Pi](https://raspberrypi.com/news/suspend-to-ram-comes-to-raspberry-pi-5), [Phoronix](https://www.phoronix.com/news/Raspberry-Pi-5-Suspend-To-RAM)
