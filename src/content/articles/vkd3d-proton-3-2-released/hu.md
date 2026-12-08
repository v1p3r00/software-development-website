---
title: "A VKD3D-Proton 3.2 átírja a DXIL-ből SPIR-V-be történő fordítást, így több új játék fut"
description: "A Valve Protonja mögötti Direct3D 12 réteg shaderfordítója jelentős átalakításon esett át."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, játékok, nyílt forráskód]
date: 2026-12-05 01:15
---

Megjelent a VKD3D-Proton 3.2, amelynek fő változása egy újraépített shaderfordító réteg, hogy az új windowsos játékok már a megjelenés napján működjenek Linuxon. A VKD3D-Proton a Direct3D 12-t fordítja Vulkanra, és ez az a része a Valve Protonjának, amely a DirectX 12-es játékokat futtatja a Steam Decken és más linuxos rendszereken. A Phoronix 2026. december 4-én írt a kiadásról.

## Újraírt strukturáló

A D3D12-es játékok shaderei DXIL-ben, a Microsoft köztes shadernyelvében érkeznek. A Vulkan-meghajtók SPIR-V-t várnak. A VKD3D-Proton a dxil-spirv nevű komponenssel fordít a kettő között. Ennek egyik lépése, a vezérlésifolyam-strukturáló, a shader ciklusait és elágazásait a SPIR-V által megkövetelt szigorúbb formára építi át.

A kiadási jegyzet egyenesen megmondja, miért írták újra: az új játékok hibáinak egyik fő forrása a dxil-spirv vezérlésifolyam-strukturálója volt. Az új strukturáló lazán a Mesa megvalósítására épül, fuzz-teszteken ment át, és teljesen kiváltja a régit. A jegyzet szerint teljesen újraírták, és sokkal robusztusabb, így az új játékok sokkal nagyobb eséllyel működnek azonnal a megjelenéskor.

A fejlesztők szerint ez a verzió komoly háttérváltozásokat hoz, kevés új funkcióval és teljesítményváltozással.

## Alapból descriptor heapek

A második nagy változás, hogy a VKD3D-Proton minden platformon alapból Vulkan descriptor heapeket használ. A descriptor heap robusztussági mód is alapból be van kapcsolva, ami csökkentheti a hibás játékkód okozta GPU-lefagyásokat. A régebbi descriptor buffer út a `VKD3D_CONFIG=no_descriptor_heap` beállítással továbbra is elérhető.

## Javítások és funkciók

A GamingOnLinux szerint a kiadás módosítja a precíz FMA kezelését az invariancia-problémák megkerülésére, újraírja a ClearUAV kezelését, és javít egy visszalépést a másolási barrierek kötegelésében. Javítja a több nézetablakkal kapcsolatos hibákat az Assetto Corsában, és helyesbíti a mintánkénti árnyalást, ami egyes határesetekben nagy gyorsulást hoz a Turnipon, a Qualcomm Adreno GPU-k nyílt forráskódú meghajtóján. A WRITE_BACK memória lefoglalásának változása lassíthatja a cache-koherens memória nélküli régebbi integrált GPU-kat.

Funkciók terén több NVIDIA NvAPI-függvény támogatott, köztük a sugárkövetéshez használt Linear Swept Spheres és a position fetch. Ahol elérhető, a kód most a gyártófüggetlen VK_EXT_cooperative_matrix_maintenance1 bővítményt használja egy csak NVIDIA-s helyett. Az egyes játékokra és motorokra vonatkozó kerülőmegoldásokat most adatként adják meg, nem beégetett táblázatokban.

## Hogyan szerezhető be

A játékosoknak semmit sem kell tenniük. A Valve a VKD3D-Proton frissítéseit beépíti a Proton kiadásaiba. Aki hamarabb szeretné, kézzel is telepítheti Protonba vagy GE-Protonba. A teljes változáslista a [GitHubon](https://github.com/HansKristian-Work/vkd3d-proton/releases/tag/v3.2) olvasható.

Erről írt még a [GamingOnLinux](https://www.gamingonlinux.com/2026/12/vkd3d-proton-version-3-2-out-now-should-enable-more-new-games-to-just-work/).

Forrás: [Phoronix](https://www.phoronix.com/news/VKD3D-Proton-3.2), 2026. december 4.
