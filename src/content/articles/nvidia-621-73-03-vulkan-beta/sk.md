---
title: "Nvidia vydala beta ovládač 621.73.03 pre Linux s novými funkciami Vulkan"
description: "Je v beta kanáli pre Vulkan, stabilná vetva je 620."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, linux, grafika, hardvér]
date: 2026-12-05 08:15
---

NVIDIA vydala nový beta ovládač Vulkan pre Linux vo verzii 621.73.03 spolu s ovládačom 621.51 pre Windows. Vydanie sa objavilo na stránke podpory ovládačov Vulkan od NVIDIA 4. decembra 2026 a Phoronix o ňom písal na druhý deň. V týchto vývojárskych betách NVIDIA dodáva nové funkcie Vulkan skôr, než sa dostanú do bežných ovládačov.

## Nové rozšírenia Vulkan

Ovládač pridáva päť rozšírení:

- VK_KHR_maintenance12, najnovšie zo série údržbových rozšírení Khronos, ktoré riešia drobné medzery a hraničné prípady v špecifikácii Vulkan
- VK_EXT_cooperative_vector, ktoré v shaderoch sprístupňuje vektorové a malé maticové operácie vhodné pre neurónové siete
- VK_EXT_shader_early_and_late_fragment_tests, ktoré dáva shaderom väčšiu kontrolu nad tým, kedy prebehnú testy hĺbky a stencilu
- VK_EXT_vertex_address_binding_unrestricted, ktoré uvoľňuje pravidlá pre viazanie údajov vrcholov podľa adresy v pamäti
- VK_NV_internal_handle, rozšírenie špecifické pre NVIDIA

Podpora cooperative vector je dôležitá, pretože približuje menšie úlohy strojového učenia, napríklad neurónovú kompresiu textúr alebo neurónové tieňovanie, k štandardnému grafickému kódu nezávislému od výrobcu.

## Opravy

NVIDIA uvádza dlhý zoznam opráv. Patria k nim ďalšie opravy pre testovaciu sadu zhody Vulkan 1.4.7.1, zamrznutia GPU a problémy so synchronizáciou pri bariérach, udalostiach a výpočtoch spúšťaných hneď po sebe a zastarané výsledky `vkCmdCopyQueryPoolResults`, keď sa nepoužije bit čakania.

Ďalšie opravy sa týkajú stability descriptor heap, prepájania grafických pipeline knižníc a kľúčov pipeline binary a problémov ray tracingu s pipeline knižnicami, budovaním akceleračných štruktúr a zarovnaním pomocného buffera. Zlepšil sa výkon a správnosť cooperative matrix. Kompilátor SPIR-V dostal opravy pre kopírovanie pamäte, premenné ukazovatele, subgroup broadcast a shader execution reordering. Opravy Vulkan Video pre dekódovanie a kódovanie sa týkajú H.264, H.265 a AV1 a opravené sú aj problémy so swapchainom a zobrazovaním.

## Pre koho je určený

Beta vetva Vulkan je určená vývojárom, ktorí chcú nové rozšírenia testovať skoro, vrátane tých, ktorí pracujú na DXVK, VKD3D-Proton a herných enginoch pre Linux. Pre väčšinu hráčov budú opravy dôležité, keď sa dostanú do stabilnej série ovládačov NVIDIA. Stiahnutie a úplný zoznam zmien sú na [stránke ovládačov Vulkan](https://developer.nvidia.com/vulkan-driver) od NVIDIA.

Zdroj: [Phoronix](https://www.phoronix.com/news/NVIDIA-621.73.03-Linux-Driver), 5. decembra 2026
