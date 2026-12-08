---
title: "Négy új kiterjesztést hoz a Vulkan 1.4.370"
description: "Megjelent a Khronos grafikus API-jának frissítése."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, grafika, nyílt forráskód]
date: 2026-12-04 19:45
---

A Khronos Group kiadta a Vulkan 1.4.370-et, egy specifikációfrissítést, amely a szokásos javítások és pontosítások mellett négy új bővítményt hoz. A Phoronix szerzője, Michael Larabel 2026. december 4-én írt a kiadásról.

## Cooperative vectorok kis neurális hálókhoz

A legfontosabb újdonság a VK_EXT_cooperative_vector, amelyet az NVIDIA, az AMD, az Imagination, a Qualcomm és a Google fejlesztett. Lehetővé teszi, hogy minden shaderhívás mátrix-vektor szorzást és külső szorzatos akkumulációt végezzen szokásos SPIR-V vektortípusokkal. A Khronos szerint célja, hogy gyorsítsa a kis neurális hálózatok kiértékelését és tanítását.

Ez azért fontos, mert a játékok és grafikus motorok egyre gyakrabban használnak kis neurális hálókat a shaderekben, például textúratömörítésre, anyagszámításra és felskálázásra. A bővítmény az NVIDIA korábbi VK_NV_cooperative_vector bővítményére épül. Mivel több GPU-gyártó áll a gyártófüggetlen változat mögött, a fejlesztők egyszer írhatják meg az ilyen kódot, nem egy cég hardverére. Az NVIDIA legújabb linuxos Vulkan béta meghajtója már támogatja.

## Jobb szinkronizáció a linuxos grafikai rendszerrel

A VK_EXT_external_semaphore_drm_syncobj lehetővé teszi, hogy az alkalmazások DRM szinkronizációs objektumként importáljanak és exportáljanak Vulkan timeline szemaforokat. A Linux-kernel grafikai alrendszere ezzel a mechanizmussal hangolja össze a GPU-meghajtók, a kompozitorok és az alkalmazások munkáját. A specifikáció szerint ez pótolja azt a hiányt, hogy eddig nem volt hivatalos módja a syncobjok timeline szemaforokból való exportálásának. Ez hasznos a Wayland-kompozitoroknak és a windowsos játékokat Linuxon futtató fordítórétegeknek.

## A rejtett pixelek kihagyása

A VK_EXT_shader_early_and_late_fragment_tests új SPIR-V végrehajtási módot ad, az EarlyAndLateFragmentTestsEXT-et. Ezzel a mélységteszt a fragment shader előtt és után is lefuthat olyan esetekben, ahol ez korábban nem volt lehetséges, így a takarásban lévő fragmentek árnyalás nélkül eldobhatók. A végül nem látható pixelek munkájának kihagyása GPU-időt spórol. A bővítmény az AMD korábbi VK_AMD_shader_early_and_late_fragment_tests bővítményének gyártófüggetlen változata.

## YCbCr képek mipmapekkel

A negyedik bővítmény, az NVIDIA VK_NV_ycbcr_image_mipmaps bővítménye feloldja a YCbCr mintavételi konverziót igénylő képformátumok egyik korlátját. Ilyen formátumokat gyakran használnak videóhoz. Eddig ezeknek a képeknek csak egy mip-szintjük lehetett, a bővítménnyel több is, ami segít, ha a videókockákat különböző méretű textúraként használják.

Az ilyen Vulkan-pontkiadások rendszeresen érkeznek, és az új funkciókat opcionális bővítményként adják hozzá, így a fejlesztők akkor vehetik át őket, amikor a meghajtók utolérik.

Forrás: [Phoronix](https://www.phoronix.com/news/Vulkan-1.4.370), 2026. december 4.
