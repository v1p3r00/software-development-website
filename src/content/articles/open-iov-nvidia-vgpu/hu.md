---
title: "Az Open-IOV 1.0 előzetes kiadása vGPU-licenc nélkül futtatná a módosítatlan NVIDIA-meghajtókat virtuális gépekben"
description: "Egy új, tisztaszobás nyílt forráskódú projekt a gazdagépen emulálja az NVIDIA GSP-firmware felületét, így a virtuális gépek fizetős vGPU-szoftver nélkül kapnának GPU-gyorsítást."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nvidia]
date: 2026-12-11 07:02
image: /articles/open-iov-nvidia-vgpu/share-hu.jpg
---

Az Open-IOV nevű új nyílt forráskódú projekt közzétette 1.0-s verziójának előzetes kiadását, amely azt ígéri, hogy a módosítatlan NVIDIA Linux- és Windows-meghajtók GPU-gyorsítással futhatnak virtuális gépekben, az NVIDIA vGPU-licencei nélkül és a GeForce kártyákra vonatkozó NVIDIA-korlátozások nélkül. A Phoronix december 9-én, szerdán számolt be a projektről, miután azt december 6-án bejelentették a Level1Techs fórumán.

Egy fizikai GPU több virtuális gép közötti megosztásához általában az NVIDIA saját virtuális GPU-szoftverére van szükség, amelyet külön árulnak és licencelnek, és adatközponti, illetve professzionális kártyákon támogatnak. Az Open-IOV más utat választ: tisztaszobás megvalósítás, vagyis az NVIDIA kódja nélkül írták meg, és azt a felületet utánozza, amelyet az NVIDIA-meghajtók látni szeretnének.

## Hogyan működik

A modern NVIDIA GPU-kban van egy GPU System Processor (GSP) nevű kis processzor, amely a kártya kezelésének nagy részét végző firmware-t futtatja. Az NVIDIA-meghajtók a GSP és GSP-RM firmware-felületen keresztül kommunikálnak vele. A Phoronix szerint az Open-IOV ezeket a felületeket a VFIO mediated device keretrendszerre építve valósítja meg, amely a Linux-kernelben egy eszköz virtuális gépek közötti felosztására szolgál.

A projekt magja a vgsp.ko nevű kernelmodul, amely virtuális GSP-t biztosít. Kezeli a vezérlési állapotot és a címfordítást, a vendég munkáját pedig a fizikai GPU-n futtatja. A projekt saját leírása szerint "gazdaoldali GSP-emuláció módosítatlan NVIDIA vendégmeghajtókhoz" (host-side GSP emulation for unmodified NVIDIA guest drivers), a jelmondata pedig így foglalja össze a megközelítést: "Emuláld a felületet. Engedd át a munkát. Soha senkit ne foltozz" (Emulate the interface. Pass through the work. Never patch anyone).

A projekt szerint nincs szükség a vendég- vagy a gazdameghajtó foltozására, firmware-módosításra vagy hipervizor-forkra. A vendégrendszer Windows vagy Linux lehet, és a projekt állítása szerint működik a CUDA, a PyTorch, a vLLM, az OpenGL 4.6, a Vulkan 1.4 és a DXVK.

## Licenc és állapot

A Level1Techs fórumán vgpu-arthur nevű felhasználó által közzétett bejelentés szerint a projekt "BSD-3-Clause licencű felhasználói térbeli projekt GPL-2.0 licencű Linux-kernelmodulokkal" (a BSD-3-Clause userspace project with GPL-2.0 Linux kernel modules). A kód a GitHubon, az arthurrasmusson fiók alatt érhető el, tükre a git.vgpu.io címen van, az architektúra dokumentációja az open-iov.org wikin, a projekt blogja pedig a vgpu.io oldalon olvasható.

Fontos szem előtt tartani az állapotát. Ez előzetes kiadás, a fent felsorolt képességek a projekt saját állításai. Sem a Phoronix cikke, sem a fórumbejegyzés nem sorol fel konkrét támogatott GPU-modelleket vagy gazdagép-követelményeket, és független teszteredmények sincsenek még. A fórumbejelentés pull requesteket és hardveres visszajelzéseket kér a felhasználóktól, ami arra utal, hogy a kompatibilitás tesztelése korai szakaszban jár. Az NVIDIA reakciójáról nem érkezett hír.

## Mit jelent ez a vállalkozásodnak

A GPU-megosztás virtuális gépek között ma drága NVIDIA-hardveren, mert adatközponti vagy munkaállomás-kártya és folyamatos vGPU-licenc kell hozzá. Ha az Open-IOV úgy működik, ahogy leírják, kisebb laborok, VDI-telepítések és AI-fejlesztő csapatok olcsóbb GPU-kat oszthatnának meg több virtuális gép között CUDA-hoz vagy olyan inferencia-feladatokhoz, mint a vLLM. Ez azonban nagy "ha". Mielőtt kísérletezésen túl bármire használnád, ellenőrizned kell a hardvertámogatást, a stabilitást és a vendégek közötti elkülönítést, és jogi tanácsot is érdemes kérned arról, hogyan viszonyul mindez az NVIDIA meghajtólicencének feltételeihez, mert a projekt bejelentése erre nem tér ki.

Forrás: [Phoronix](https://www.phoronix.com/news/Open-IOV-1.0-Pre-Release), [Level1Techs fórum](https://forum.level1techs.com/t/vgpu-on-nvidia-free-at-last-introducing-open-iov-vgsp/261635)
