---
title: "Arm64-re is megérkezett az Ubuntu Livepatch"
description: "Az Arm64-es Ubuntu 26.04 LTS és Ubuntu Core 26 újraindítás nélkül kaphat kernel-biztonsági javításokat."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, kernel, disztribúciók]
date: 2026-06-25 01:15
---

A Canonical először hozta el Arm64-re a Livepatch szolgáltatást, amellyel újraindítás nélkül lehet telepíteni a kernel biztonsági javításait. Az OMG! Ubuntu 2026. június 24-én arról írt, hogy a szolgáltatás már működik az Arm64 hardveren futó Ubuntu 26.04 LTS-en és Ubuntu Core 26-on.

## Mit csinál a Livepatch

A Livepatch a futó Linux-kernelt a memóriában javítja. Ha egy súlyos kernelhibát kijavítanak, a Livepatch-csel működő rendszerek azonnal megkapják a javítást, nem kell egy karbantartási időablakra várni az újraindítással. Eddig ez csak x86-os gépeken volt elérhető. Az Arm64-es változatot a Canonical Arm-alapú szerverekre, felhőpéldányokra és folyamatosan működő eszközökre szánja.

A Canonical részéről Rajan Patel a bejelentésben azt mondta, hogy a fejlesztés erősíti azoknak a rendszereknek a biztonságát, amelyeket nem tartanak karban naponta vagy hetente. Kézenfekvő célpontok a peremhálózati eszközök és a ritkán felügyelt berendezések.

## Támogatott kernelek

A Livepatch meghatározott kernelváltozatokat támogat. Arm64-en ezek az aws, azure, fips, gcp, generic, gke, ibm, lowlatency és oracle. A lista lefedi a nagy nyilvános felhőket és az általános Ubuntu-kernelt.

Van egy fontos hiány. A Raspberry Pi-re készült Ubuntu 26.04 LTS nem támogatott, mert a `linux-raspi` kernel nincs a Livepatch listáján. A legnépszerűbb Arm-alapú lap tulajdonosainak tehát továbbra is újra kell indítaniuk a gépet a kerneljavításokhoz.

## Hogyan érhető el

A Livepatch Ubuntu Pro fiókot igényel. Az Ubuntu Pro személyes használatra legfeljebb öt gépen ingyenes, nagyobb telepítésekért a cégek fizetnek. Ubuntu 26.04 LTS-en a szolgáltatás asztali gépen a Security Center alkalmazásban kapcsolható be, szervereken, monitor nélküli rendszereken és felhőpéldányokon pedig parancssorból.

## Amit nem vált ki

A Livepatch csak a kernelre vonatkozik. Más szoftvereket, például az OpenSSL-t, továbbra is a szokásos `apt upgrade` paranccsal kell frissíteni, és a frissített könyvtárat használó szolgáltatásokat újra kell indítani. A Canonical azt is javasolja, hogy a rendszereket időnként indítsák újra, mert nem minden kernelváltozás telepíthető élőben, és a javítások idővel felhalmozódnak.

További részletek a Canonical [bejelentésében](https://ubuntu.com/blog/canonical-announces-live-kernel-patching-for-arm64) és a [Livepatch oldalán](https://ubuntu.com/security/livepatch) olvashatók.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/ubuntu-livepatch-arm64), 2026. június 25.
