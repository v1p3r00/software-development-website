---
title: "DLSS 5-öt és kísérleti Minecraft Java-támogatást kapott az RTX Remix 1.6"
description: "Az Nvidia moddereszköze legfeljebb hatszoros képkocka-generálást és Windows on Arm támogatást is kapott."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, játékok, modding, grafika]
date: 2026-10-24 01:45
---

Az Nvidia kiadta az RTX Remix 1.6-ot, a klasszikus PC-s játékok path tracinges felújítására szolgáló eszközkészlet új változatát. A frissítés DLSS 5 neurális renderelést, legfeljebb hatszoros többképkockás generálást és kísérleti Minecraft: Java Edition támogatást hoz. A Wccftech 2026. október 23-án számolt be a kiadásról. A [GitHubon](https://github.com/NVIDIAGameWorks/rtx-remix/releases/tag/remix-1.6.1) és az Nvidia App-on keresztül érhető el.

## Mi az RTX Remix

Az RTX Remix elfogja a régebbi DirectX 8 és 9 alapú játékok grafikus hívásait, és modern path tracingre cseréli a megjelenítést. A modderek új textúrákat, modelleket és fényeket is beépíthetnek. Ezzel készült a Portal with RTX és a készülő Half-Life 2 RTX.

## DLSS 5 moddereknek

A 3D-Guided Neural Renderinggel működő DLSS 5 AI-jal javítja a fényeket és az anyagokat a játék geometriája, textúrái és fényadatai alapján. A Remix Toolkitben a modderek három modell, A, B és C közül választhatnak, állíthatják a csúcsfényeket és a térfogati hatásokat, és anyagonkénti maszkokkal szabályozhatják, hol érvényesüljön a hatás. Az Nvidia a Fallout 4 RTX-ben jobb tükröződéssel és anyagmélységgel, a Mirror's Edge RTX-ben jobb kontaktárnyékokkal és környezeti takarással mutatta be az eredményt.

## Több képkockagenerálás

A frissítés DLSS Frame Generation Preset C-t hoz, ez egy könnyebb mód, amely némi képminőséget sebességre vált, valamint ötszörös és hatszoros többképkockás generálást a GeForce RTX 50-es kártyákon. Ahogy a Wccftech megjegyzi, a generált képkockák nem teszik reszponzívabbá a játékot úgy, mint a renderelt képkockák. A Sparse Rendering csökkenti a fényminták számát, mielőtt a DLSS Ray Reconstruction megtisztítja a képet.

## Minecraft, Arm és AI-eszközök

Az RTX Remix for Minecraft egy Fabric-alapú mod, csak a Java Edition 1.21.1-hez. A grafikus hívások elfogása helyett új, API-alapú folyamatot használ a jobb teljesítményért, path tracinges fényekkel, tükröződéssel, árnyékokkal és globális megvilágítással. Az Nvidia textúracsomagot készített, és a BlockWorks építőivel közösen demópályát. Az Nvidia korai bétának nevezi a modot, más modokkal korlátozottan kompatibilis.

A futtatókörnyezet most natív Arm64-es változatban is elkészül Windows on Armra, ezt a Portal with RTX, a Half-Life 2 RTX demó és a Minecraft béta esetén megerősítették. A ComfyUI Integration 2.0 a korábbi AI-eszközök helyett testre szabható munkafolyamatokat ad textúrákhoz és modellekhez. A továbbfejlesztett Model Context Protocol támogatással AI-ügynökök is használhatják az eszközkészletet, és automatizálhatják a munka egyes részeit.

## Egyéb változások

Az eszközkészlet gyorsabban indul, és kevesebb processzor- és grafikus memóriát használ. AMD-s videokártyákon Windowson most a TraceRay megvalósítás az alapértelmezett, az Nvidia közösségi beszámolókra hivatkozva nagyjából 20%-kal magasabb képkockasebességet említ. A minimális Nvidia-driver most a 616.92-es. A teljes lista a [kiadási jegyzékben](https://docs.omniverse.nvidia.com/kit/docs/rtx_remix/latest/docs/changelog/remix-releasenotes.html) olvasható.

Forrás: [Wccftech](https://wccftech.com/nvidia-rtx-remix-1-6-launches-with-dlss-5-6x-multi-frame-generation-minecraft-java-edition-support-and-more/), 2026. október 24.
