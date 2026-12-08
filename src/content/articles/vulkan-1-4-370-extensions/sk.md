---
title: "Vulkan 1.4.370 pridáva štyri rozšírenia"
description: "Vyšla aktualizácia grafického API od Khronos."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, grafika, open source]
date: 2026-12-04 19:45
---

Khronos Group vydala Vulkan 1.4.370, aktualizáciu špecifikácie, ktorá popri bežných opravách a spresneniach pridáva štyri nové rozšírenia. Phoronix o vydaní informoval 4. decembra 2026 v článku s podpisom Michael Larabel.

## Cooperative vectors pre malé neurónové siete

Najdôležitejšou novinkou je VK_EXT_cooperative_vector, ktoré vyvinuli NVIDIA, AMD, Imagination, Qualcomm a Google. Umožňuje každému volaniu shadera násobiť maticu vektorom a akumulovať vonkajší súčin pomocou bežných vektorových typov SPIR-V. Podľa Khronosu má pomôcť zrýchliť vyhodnocovanie a trénovanie malých neurónových sietí.

To je dôležité, pretože hry a grafické enginy čoraz častejšie používajú malé neurónové siete v shaderoch, napríklad na kompresiu textúr, výpočet materiálov a upscaling. Rozšírenie stavia na staršom VK_NV_cooperative_vector od NVIDIA. Keďže za verziou nezávislou od výrobcu stojí viacero výrobcov GPU, vývojári môžu takýto kód napísať raz namiesto cielenia na hardvér jednej firmy. Najnovší beta ovládač Vulkan od NVIDIA pre Linux ho už podporuje.

## Lepšia synchronizácia s grafikou Linuxu

VK_EXT_external_semaphore_drm_syncobj umožňuje aplikáciám importovať a exportovať časové semafory Vulkan ako synchronizačné objekty DRM, mechanizmus, ktorým grafický subsystém jadra Linuxu koordinuje prácu medzi ovládačmi GPU, kompozitormi a aplikáciami. Podľa špecifikácie to rieši doterajšiu absenciu oficiálneho spôsobu, ako exportovať syncobj z časových semaforov. Hodí sa to kompozitorom Wayland aj prekladovým vrstvám, ktoré spúšťajú hry pre Windows na Linuxe.

## Preskočenie skrytých pixelov

VK_EXT_shader_early_and_late_fragment_tests pridáva nový režim vykonávania SPIR-V EarlyAndLateFragmentTestsEXT. Umožňuje, aby test hĺbky prebehol pred aj po fragment shaderi v prípadoch, kde to predtým nebolo možné, takže zakryté fragmenty možno zahodiť bez tieňovania. Preskočenie práce pre pixely, ktoré nakoniec nebudú vidieť, šetrí čas GPU. Rozšírenie je verziou nezávislou od výrobcu pre staršie VK_AMD_shader_early_and_late_fragment_tests od AMD.

## Obrázky YCbCr s mipmapami

Štvrté rozšírenie, VK_NV_ycbcr_image_mipmaps od NVIDIA, odstraňuje obmedzenie formátov obrázkov, ktoré vyžadujú konverziu YCbCr pri vzorkovaní, bežnú pri videu. Doteraz mohli mať takéto obrázky len jednu úroveň mip. S rozšírením ich môžu mať viac, čo pomáha, keď sa snímky videa používajú ako textúry rôznych veľkostí.

Takéto bodové vydania Vulkanu prichádzajú pravidelne a nové funkcie pridávajú ako voliteľné rozšírenia, takže ich vývojári môžu prevziať, keď ich ovládače dobehnú.

Zdroj: [Phoronix](https://www.phoronix.com/news/Vulkan-1.4.370), 4. decembra 2026
