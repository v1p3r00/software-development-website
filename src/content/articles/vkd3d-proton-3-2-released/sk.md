---
title: "VKD3D-Proton 3.2 prerába preklad DXIL na SPIR-V, viac nových hier pôjde hneď"
description: "Vrstva Direct3D 12 pod Protonom od Valve dostala veľkú úpravu prekladu shaderov."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, hry, open source]
date: 2026-12-05 01:15
---

Vyšiel VKD3D-Proton 3.2 a jeho hlavnou zmenou je prestavaná vrstva prekladu shaderov, ktorá má zabezpečiť, aby nové hry pre Windows fungovali na Linuxe už v deň vydania. VKD3D-Proton prekladá Direct3D 12 na Vulkan a je časťou Protonu od Valve, ktorá spúšťa hry s DirectX 12 na Steam Decku a ďalších linuxových systémoch. Phoronix o vydaní informoval 4. decembra 2026.

## Prepísaný štrukturalizátor

Hry pre D3D12 dodávajú shadery v DXIL, prechodnom jazyku shaderov od Microsoftu. Ovládače Vulkan očakávajú SPIR-V. VKD3D-Proton medzi nimi prekladá komponentom dxil-spirv. Jeden krok tohto procesu, štrukturalizátor toku riadenia, prestavuje slučky a vetvenia shadera do prísnejšej podoby, ktorú vyžaduje SPIR-V.

Poznámky k vydaniu priamo uvádzajú, prečo bol prepísaný: hlavným zdrojom chýb v nových hrách bol štrukturalizátor toku riadenia v dxil-spirv. Nový štrukturalizátor voľne vychádza z implementácie v Mese, prešiel fuzz testami a úplne nahrádza starý. Podľa poznámok bol kompletne prepísaný a je oveľa robustnejší, takže nové hry budú pri vydaní oveľa pravdepodobnejšie fungovať hneď.

Vývojári uvádzajú, že táto verzia prináša veľké zmeny v jadre a málo nových funkcií či zmien výkonu.

## Descriptor heaps predvolene

Druhou veľkou zmenou je, že VKD3D-Proton teraz na všetkých platformách predvolene používa descriptor heaps vo Vulkane. Predvolene je zapnutá aj robustnosť descriptor heap, čo by malo znížiť zamrznutia GPU spôsobené chybným kódom hier. Staršia cesta cez descriptor buffer ostáva dostupná cez nastavenie `VKD3D_CONFIG=no_descriptor_heap`.

## Opravy a funkcie

Podľa GamingOnLinux vydanie mení spracovanie presného FMA na obídenie problémov s invariantnosťou, prepisuje spracovanie ClearUAV a opravuje regresiu v dávkovaní kopírovacích bariér. Opravuje problémy s viacerými výrezmi v Assetto Corsa a správne zapína tieňovanie po vzorkách, čo v niektorých hraničných prípadoch prináša veľké zrýchlenie na Turnip, otvorenom ovládači pre GPU Qualcomm Adreno. Zmena alokácie pamäte WRITE_BACK môže spomaliť staršie integrované GPU bez cache-koherentnej pamäte.

Z funkcií pribudla podpora ďalších funkcií NVIDIA NvAPI vrátane Linear Swept Spheres a position fetch pre ray tracing. Kde je to možné, kód teraz používa rozšírenie VK_EXT_cooperative_matrix_maintenance1 nezávislé od výrobcu namiesto rozšírenia len pre NVIDIA. Úpravy pre konkrétne hry a enginy sú teraz definované ako dáta namiesto pevne zakódovaných tabuliek.

## Ako ho získať

Hráči nemusia nič robiť. Valve preberá aktualizácie VKD3D-Proton do vydaní Protonu. Kto ho chce skôr, môže si ho do Protonu alebo GE-Protonu nainštalovať ručne. Úplný zoznam zmien je na [GitHube](https://github.com/HansKristian-Work/vkd3d-proton/releases/tag/v3.2).

Písali o tom aj [GamingOnLinux](https://www.gamingonlinux.com/2026/12/vkd3d-proton-version-3-2-out-now-should-enable-more-new-games-to-just-work/).

Zdroj: [Phoronix](https://www.phoronix.com/news/VKD3D-Proton-3.2), 4. decembra 2026
