---
title: "Új Vulkan-funkciókhoz adott ki 621.73.03-as béta Linux-drivert az Nvidia"
description: "A Vulkan bétacsatornában érhető el, a stabil ág a 620-as."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, linux, grafika, hardver]
date: 2026-12-05 08:15
---

Az NVIDIA új Vulkan béta meghajtót adott ki Linuxra 621.73.03-as verziószámmal, a windowsos 621.51-es meghajtóval együtt. A kiadás 2026. december 4-én jelent meg az NVIDIA Vulkan-meghajtó támogatási oldalán, a Phoronix másnap írt róla. Ezekben a fejlesztői bétákban szállítja az NVIDIA az új Vulkan-funkciókat, mielőtt a szokásos felhasználói meghajtókba kerülnének.

## Új Vulkan-bővítmények

A meghajtó öt bővítményt hoz:

- VK_KHR_maintenance12, a Khronos karbantartási bővítménysorozatának legújabb tagja, amely kisebb hiányosságokat és határeseteket rendez a Vulkan-specifikációban
- VK_EXT_cooperative_vector, amely shaderekben elérhetővé teszi a neurális hálózatokhoz illő vektor- és kis mátrixműveleteket
- VK_EXT_shader_early_and_late_fragment_tests, amellyel a shaderek jobban szabályozhatják, mikor fusson a mélység- és stencilteszt
- VK_EXT_vertex_address_binding_unrestricted, amely lazít a csúcspontadatok memóriacím szerinti kötésének szabályain
- VK_NV_internal_handle, egy NVIDIA-specifikus bővítmény

A cooperative vector támogatás azért érdekes, mert a kisebb gépi tanulási feladatokat, például a neurális textúratömörítést vagy a neurális árnyalást közelebb hozza a gyártóktól független grafikai kódhoz.

## Javítások

Az NVIDIA hosszú javításlistát közöl. Köztük további javítások a Vulkan megfelelőségi tesztcsomag 1.4.7.1-es verziójához, GPU-lefagyások és szinkronizációs hibák barriereknél, eseményeknél és egymást követő számítási feladatoknál, valamint a `vkCmdCopyQueryPoolResults` elavult eredményei, ha nem használják a várakozási bitet.

További javítások érintik a descriptor heap stabilitását, a grafikus pipeline-könyvtárak összekapcsolását és a pipeline binary kulcsokat, valamint a sugárkövetés hibáit pipeline-könyvtáraknál, gyorsítóstruktúrák építésénél és a munkapuffer igazításánál. Javult a cooperative matrix teljesítménye és helyessége. A SPIR-V fordító javításokat kap a memóriamásolásokhoz, változó mutatókhoz, subgroup broadcasthoz és a shader execution reorderinghez. A Vulkan Video dekódolási és kódolási javításai a H.264-et, a H.265-öt és az AV1-et érintik, és a swapchain és a megjelenítés hibáit is javították.

## Kinek szól

A Vulkan béta ág a fejlesztőknek szól, akik korán szeretnék tesztelni az új bővítményeket, köztük a DXVK, a VKD3D-Proton és a Linuxon is megjelenő játékmotorok fejlesztőinek. A legtöbb játékosnak a javítások akkor számítanak, amikor bekerülnek az NVIDIA stabil meghajtósorozatába. A letöltés és a teljes változáslista az NVIDIA [Vulkan-meghajtó oldalán](https://developer.nvidia.com/vulkan-driver) érhető el.

Forrás: [Phoronix](https://www.phoronix.com/news/NVIDIA-621.73.03-Linux-Driver), 2026. december 5.
