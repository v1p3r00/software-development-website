---
title: "Számításban tartja a lépést az NVIDIA meghajtójával az MI-vel írt NVDRIVER, képet viszont nem ad"
description: "A Phoronix RTX 4080-on mérte a visszafejtéssel készült Rust meghajtót. A sebesség az NVIDIA R620-as szintjén van, de egy monitor sem működött vele."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passzív hűtésű videokártya HDMI kimenettel"
coverCredit: "Fotó: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-hírek, linux, reverse-engineering, nvidia]
date: 2026-12-22 07:30
image: /articles/nvdriver-ai-nvidia-kernel-driver/share-hu.jpg
---

Sok számítási feladatban tartja a lépést az NVIDIA saját meghajtójával az NVDRIVER, egy nagyrészt mesterséges intelligenciával írt linuxos kernelmeghajtó. Ez derül ki a Phoronix december 21-én közölt méréseiből. Ugyanez a teszt azt is megmutatja, mennyire félkész a projekt: a kártyára kötött monitorok egyikén sem jelent meg kép.

## Mi az az NVDRIVER

A nyílt forráskódú meghajtó a múlt hónapban bukkant fel. Rustban íródott, visszafejtésre épül, és az a célja, hogy a rendszer többi részének módosítása nélkül váltsa ki az NVIDIA kernelmeghajtóját. Az NVIDIA zárt összetevői, például az OpenGL, a Vulkan és a CUDA könyvtárai vagy az nvidia-smi eszköz, változtatás nélkül futnak rajta.

A projekt azt ígéri, hogy nem alkalmaz mesterséges szoftveres korlátokat. Ide sorolja a GPU virtuális gépek közötti megosztását (SR-IOV és vGPU), valamint a GeForce kártyák tágabb órajel-állítási határait. A saját támogatási táblázatában viszont még sok a hiányos tétel, főleg a Blackwell és az újabb generációk esetében.

## Számol, de nem ad képet

Michael Larabel, a Phoronix alapítója egy GeForce RTX 4080-nal tesztelt. Az összehasonlításban az NVIDIA 620.73.04-es meghajtója és a nyílt Nouveau szerepelt, utóbbi a friss Linux 7.4-es kódból, Mesa 26.3.2-vel.

- **Darktable OpenCL-lel:** mind a négy tesztben az NVDRIVER volt a leggyorsabb, a Nouveau lemaradt.
- **Blender CUDA-val:** négy jelenetben az NVDRIVER, a Junkshop jelenetben az NVIDIA meghajtója végzett az élen.
- **Blender OptiX-szel:** mind az öt jelenetben az NVIDIA meghajtója vezetett.
- **V-RAY és NeatBench:** az NVDRIVER lett az első.

Larabel a két meghajtó CUDA- és OptiX-eredményeit hasonlónak írja le, a sorrendből tehát nem érdemes nagy előnyre következtetni.

Több 4K-s és 6K-s monitor is sötét maradt, HDMI-n és DisplayPorton egyaránt. A gép távolról használható volt, ezért a teszt csak számítási feladatokra terjed ki, játékokra nem. Egy GeForce RTX 5080 szintén nem adott képet, ráadásul a firmware-éhez köthető kernelhibákat is produkált, amelyek más firmware-verzióval is megmaradtak. Ez a kártya kimaradt az eredményekből.

## Egyelőre szűk felhasználási kör

Larabel szerint a meghajtó haszna „meglehetősen korlátozott”. Az NVIDIA már ad ki nyílt forráskódú kernelmodulokat, amelyek a Turing és az újabb kártyákon alapértelmezettek, a Blackwellen pedig csak ezek használhatók. A fő kernelbe közben egy új meghajtó, a Nova is készül. Larabel főleg olyan kártyákon lát szerepet az NVDRIVER-nek, amelyeken valaki a szoftveres korlátozásokat akarja megkerülni.

Teljesen nyílt rendszerhez a cikk a Nouveau-t, később a Novát ajánlja, az NVK és a Zink meghajtóval együtt.

## Mit jelent ez neked

Asztali gépen nincs miért váltanod, hiszen a tesztelt kártya képet sem adott. Monitor nélküli számítógépen érdekes kísérlet, de egyetlen kártya méréseiből nem derül ki, mennyire stabil vagy biztonságos. Amire támaszkodsz, azon hagyd meg az NVIDIA hivatalos meghajtóját, az NVDRIVER-t pedig csak tartalék gépen próbáld ki.

Forrás: [Phoronix](https://www.phoronix.com/review/nvdriver-benchmarks), [Phoronix, p. 5](https://www.phoronix.com/review/nvdriver-benchmarks/5)
