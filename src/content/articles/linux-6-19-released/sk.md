---
title: "Linux 6.19 zrýchľuje staré GPU od AMD až o 40 %"
description: "Hlavnými novinkami sú natívny Vulkan pre staršie Radeony a rýchlejší ext4."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, jadro, AMD]
date: 2026-02-08 05:45
---

Linus Torvalds vydal Linux 6.19, posledné jadro pred skokom na verziu 7.0. OMG! Ubuntu o vydaní informoval 8. februára 2026. Vývojový cyklus sa po týždennom oneskorení predĺžil na osem týždňov. Hlavnou zmenou pre mnohých používateľov desktopu je lepšia podpora starších grafických kariet AMD.

## Nový život pre staré karty AMD

Grafické karty AMD Southern Islands (GCN 1.0) a Sea Islands (GCN 1.1) predvolene prechádzajú zo starého ovládača radeon na moderný ovládač amdgpu. Karty ako HD 7970, R9 280 a R9 290X tak získavajú natívnu podporu v open source ovládači Vulkan RADV. Niektoré úlohy v OpenGL a Vulkane sú podľa správ až o 40 percent rýchlejšie, hoci OMG! Ubuntu to považuje za najlepší prípad. Lepšia kompatibilita s DXVK a Protonom môže pomôcť spúšťať na týchto kartách staršie hry pre Windows.

## Displej, úložisko a sieť

Nové API farebného spracovania DRM umožňuje vykonávať HDR farebné transformácie na vyhradenom hardvéri displeja namiesto shaderov GPU, čo môže pri kompatibilnom hardvéri a kompozitore ušetriť energiu na notebookoch a prenosných zariadeniach. V ext4 môže byť veľkosť bloku väčšia ako veľkosť stránky systému, s nárastom výkonu bufferovaného zápisu až o 50 percent v ideálnych testoch. Ukladanie ACL do cache a cache diskových požiadaviek pre každý procesor znižujú réžiu. V sieťovej časti nahrádza zaneprázdnený zámok vo vrstve radenia odchádzajúcich paketov bezzámkový zoznam, čo pri veľkej záťaži odosielania, najmä v AI a ML klastroch, podľa správ prináša štvornásobné zrýchlenie.

Live Update Orchestrator od Googlu umožňuje teplé prepnutie jadra cez Kexec Handover, čo môže skrátiť výpadok serverov pri aktualizácii z minút na milisekundy.

## Podpora hardvéru

ASUS ROG Ally dostáva ovládač asus-armoury na nastavenie VRAM, TDP a profilov napájania. APU v Steam Decku získava sledovanie teploty. Ďalšie novinky sa týkajú notebookov Alienware, TUXEDO a Lenovo IdeaPad, základných dosiek ASUS a Zenbooku 14, sledovania teploty a ventilátorov na Macoch s Apple Silicon, grafiky Adreno X2-85, počiatočnej podpory grafiky Intel Xe3P a Wi-Fi Realtek RTL8922DE. Podpora Rustu sa rozširuje o parametre modulov a prvé abstrakcie ovládačov I2C.

## Pre používateľov Ubuntu

Ubuntu sa na Linux 6.19 automaticky neaktualizuje. Ubuntu 26.04 LTS, ktoré má vyjsť v apríli, má obsahovať Linux 7.0. Kto chce 6.19 už teraz, musí ho nainštalovať neoficiálne, napríklad z mainline balíkov, čo OMG! Ubuntu vo väčšine prípadov neodporúča, pretože im chýbajú niektoré funkcie jadra špecifické pre Ubuntu.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/linux-6-19-kernel-features-amd-performance), 8. februára 2026
