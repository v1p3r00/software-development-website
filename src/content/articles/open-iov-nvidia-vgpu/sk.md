---
title: "Predbežné vydanie Open-IOV 1.0 chce spúšťať neupravené ovládače NVIDIA vo virtuálnych strojoch bez licencií vGPU"
description: "Nový open source projekt napísaný metódou čistej miestnosti emuluje na hostiteľovi rozhranie firmvéru GSP, aby virtuálne stroje získali GPU akceleráciu bez platenej vGPU."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, nvidia]
date: 2026-12-11 07:02
image: /articles/open-iov-nvidia-vgpu/share-sk.jpg
---

Nový open source projekt Open-IOV zverejnil predbežné vydanie verzie 1.0, ktoré sľubuje, že neupravené ovládače NVIDIA pre Linux aj Windows budú vo virtuálnych strojoch fungovať s GPU akceleráciou bez licencií NVIDIA vGPU a bez obmedzení, ktoré NVIDIA uplatňuje na karty GeForce. Portál Phoronix o projekte informoval v stredu 9. decembra, po tom, čo bol 6. decembra predstavený na fóre Level1Techs.

Zdieľanie jedného fyzického GPU medzi viacerými virtuálnymi strojmi bežne vyžaduje vlastný softvér NVIDIA pre virtuálne GPU, ktorý sa predáva a licencuje samostatne a je podporovaný na dátacentrových a profesionálnych kartách. Open-IOV ide inou cestou: je to implementácia metódou čistej miestnosti (clean-room), teda napísaná bez kódu NVIDIA, ktorá napodobňuje rozhranie, aké ovládače NVIDIA očakávajú.

## Ako to funguje

Moderné GPU od NVIDIA obsahujú GPU System Processor (GSP), malý procesor, na ktorom beží firmvér riadiaci veľkú časť správy karty. Ovládače NVIDIA s ním komunikujú cez firmvérové rozhrania GSP a GSP-RM. Podľa portálu Phoronix Open-IOV implementuje tieto rozhrania nad sprostredkovanými zariadeniami VFIO, teda rámcom linuxového jadra na rozdelenie zariadenia medzi virtuálne stroje.

Jadrom je modul jadra vgsp.ko, ktorý poskytuje virtuálny GSP. Spravuje riadiaci stav a preklad adries a prácu hosťa vykonáva na fyzickom GPU. Vlastný opis projektu hovorí o „emulácii GSP na strane hostiteľa pre neupravené ovládače NVIDIA v hosťoch“ (host-side GSP emulation for unmodified NVIDIA guest drivers) a jeho heslo prístup zhŕňa takto: „Emuluj rozhranie. Prepusti prácu. Nikoho nepatchuj“ (Emulate the interface. Pass through the work. Never patch anyone).

Projekt uvádza, že nepotrebuje úpravy ovládačov hosťa ani hostiteľa, úpravy firmvéru ani fork hypervízora. Hosťom môže byť Windows alebo Linux a projekt deklaruje podporu CUDA, PyTorch, vLLM, OpenGL 4.6, Vulkan 1.4 a DXVK.

## Licencia a stav

V oznámení na fóre Level1Techs, zverejnenom z účtu vgpu-arthur, je projekt opísaný ako „projekt pre používateľský priestor pod licenciou BSD-3-Clause s modulmi linuxového jadra pod GPL-2.0“ (a BSD-3-Clause userspace project with GPL-2.0 Linux kernel modules). Kód je na GitHube pod účtom arthurrasmusson a zrkadlený na git.vgpu.io, dokumentácia architektúry je na wiki open-iov.org a blog projektu na vgpu.io.

Dôležité je mať na pamäti stav projektu. Ide o predbežné vydanie a uvedené schopnosti sú tvrdenia samotného projektu. Článok portálu Phoronix ani príspevok na fóre neuvádzajú konkrétne podporované modely GPU ani požiadavky na hostiteľa a nezávislé výsledky testov zatiaľ neexistujú. Oznámenie na fóre žiada používateľov o pull requesty a hlásenia o hardvéri, čo naznačuje, že testovanie kompatibility je v počiatočnej fáze. O reakcii NVIDIA sa zatiaľ neinformovalo.

## Čo to znamená pre vašu firmu

Zdieľanie GPU medzi virtuálnymi strojmi je dnes na hardvéri NVIDIA drahé, pretože si vyžaduje dátacentrové alebo pracovné karty a priebežné licencie vGPU. Ak bude Open-IOV fungovať podľa opisu, menšie laboratóriá, nasadenia VDI a tímy vyvíjajúce AI by mohli lacnejšie GPU rozdeliť medzi viacero virtuálnych strojov pre CUDA alebo inferenciu, napríklad cez vLLM. To je však veľké „ak“. Pred použitím mimo experimentov treba overiť podporu hardvéru, stabilitu a izoláciu medzi hosťami a vyžiadať si právne posúdenie vzťahu k licenčným podmienkam ovládačov NVIDIA, ktorým sa oznámenie projektu nevenuje.

Zdroj: [Phoronix](https://www.phoronix.com/news/Open-IOV-1.0-Pre-Release), [fórum Level1Techs](https://forum.level1techs.com/t/vgpu-on-nvidia-free-at-last-introducing-open-iov-vgsp/261635)
