---
title: "Akár 40%-kal gyorsítja a régi AMD GPU-kat a Linux 6.19"
description: "A régebbi Radeonok natív Vulkanja és a gyorsabb ext4 a kiadás fő újdonsága."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, kernel, AMD]
date: 2026-02-08 05:45
---

Linus Torvalds kiadta a Linux 6.19-et, az utolsó kernelt a 7.0-s verzióra való ugrás előtt. Az OMG! Ubuntu 2026. február 8-án számolt be a kiadásról. A fejlesztési ciklus egyhetes csúszás után nyolc hétre nyúlt. Sok asztali felhasználónak a legfontosabb változás a régebbi AMD videokártyák jobb támogatása.

## Új élet a régi AMD-kártyáknak

Az AMD Southern Islands (GCN 1.0) és Sea Islands (GCN 1.1) videokártyái alapértelmezés szerint a régi radeon meghajtóról a modern amdgpu meghajtóra kerülnek. Ez olyan kártyáknak, mint a HD 7970, az R9 280 és az R9 290X, natív támogatást ad a RADV nyílt forráskódú Vulkan-meghajtóban. Egyes OpenGL- és Vulkan-terhelések a hírek szerint akár 40 százalékkal gyorsabbak, bár az OMG! Ubuntu ezt a legjobb esetnek tartja. A DXVK-val és a Protonnal való jobb kompatibilitás segíthet a régebbi windowsos játékok futtatásában ezeken a kártyákon.

## Kijelző, tárolás és hálózat

Az új DRM színfeldolgozási API lehetővé teszi, hogy a HDR-színátalakítások a GPU-árnyalók helyett a kijelzővezérlő dedikált hardverén fussanak, ami kompatibilis hardverrel és kompozitorral energiát takaríthat meg laptopokon és kézi eszközökön. Az ext4-ben a blokkméret mostantól nagyobb lehet a rendszer lapméreténél, ideális teszteken akár 50 százalékos pufferelt írási gyorsulással. Az ACL-gyorsítótár és a lemezkérések processzoronkénti gyorsítótára csökkenti a többletterhelést. A hálózati részben egy zármentes lista váltja a forgalomirányító réteg foglalt zárját, ami nagy küldési terhelésnél, főleg AI- és gépi tanulási klasztereknél, a hírek szerint négyszeres gyorsulást hoz.

A Google Live Update Orchestrator a Kexec Handover segítségével meleg kernelváltást tesz lehetővé, ami a szervereken percekről ezredmásodpercekre csökkentheti a frissítés miatti leállást.

## Hardvertámogatás

Az ASUS ROG Ally asus-armoury meghajtót kap a VRAM, a TDP és az energiaprofilok beállításához. A Steam Deck APU-ja hőmérséklet-figyelést kap. További újdonságok érintik az Alienware, a TUXEDO és a Lenovo IdeaPad laptopokat, az ASUS alaplapokat és a Zenbook 14-et, az Apple Silicon Macek hőmérséklet- és ventilátorfigyelését, az Adreno X2-85 grafikát, a kezdeti Intel Xe3P grafikát és a Realtek RTL8922DE Wi-Fi-t. A Rust-támogatás modulparaméterekkel és az első I2C-meghajtó-absztrakciókkal bővül.

## Ubuntu-felhasználóknak

Az Ubuntu nem frissít automatikusan Linux 6.19-re. Az áprilisra várt Ubuntu 26.04 LTS a tervek szerint Linux 7.0-val érkezik. Aki most szeretné a 6.19-et, nem hivatalos úton, például mainline csomagokkal telepítheti, amit az OMG! Ubuntu a legtöbb esetben nem javasol, mert hiányoznak belőlük bizonyos Ubuntu-specifikus kernelfunkciók.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/linux-6-19-kernel-features-amd-performance), 2026. február 8.
