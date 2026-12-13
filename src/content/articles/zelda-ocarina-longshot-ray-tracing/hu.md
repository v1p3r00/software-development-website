---
title: "Sugárkövetett fényeket és tükröződéseket kapott a Zelda: Ocarina of Time remake nem hivatalos PC-s portja"
description: "A Longshot 4.1.0, az Ocarina of Time remake rajongói PC-s újrafordítása sugárkövetett árnyékokat, globális megvilágítást és tükröződéseket hoz."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Gamer monitor tesztábrával"
coverCredit: "Fotó: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-hírek, modding, pc-s játék, sugárkövetés]
date: 2026-12-13 07:16
image: /articles/zelda-ocarina-longshot-ray-tracing/share-hu.jpg
---

A Longshot, a The Legend of Zelda: Ocarina of Time nemrég megjelent remake-jének nem hivatalos PC-s portja mostantól sugárkövetett környezeti takarást, napárnyékokat, globális megvilágítást és tükröződéseket is támogat. A DSOGaming december 11-én, pénteken számolt be arról, hogy a MagicBeanDev által karbantartott projekt 4.1.0-s verziója az új fényeffektusok mellett hosszú stabilitási javításlistát is hoz. A Wccftech szombaton a rendszerkövetelményeket és a port működését is részletezte.

## Hogyan működik a Longshot

A Longshot statikus újrafordító eszköz, nem a játék kész letölthető változata. A Wccftech szerint nem fut azonnal: az indítóprogram a felhasználó gépén építi fel a PC-s változatot a játékos „saját példányából”. A projekt egy korábbi, Hookshot nevű eszköz forkja, amelyet NotRexed készített, és a Wccftech szerint eltávolították. A Longshot a MagicBeanDev saját Git-szerverén érhető el.

Maga a remake négy jelölést kapott a The Game Awards 2026-on, és megnyerte a legjobb látványvilágért járó díjat, jegyzi meg a Wccftech.

## Grafikai beállítások

Az új sugárkövetett effektusok mellett a Wccftech sugárkövetett lámpaárnyékokat és lámpásfényeket, NVIDIA DLSS 5-öt, a NVIDIA Streamline-on keresztüli DLSS képkocka-generálást, választható FSR 4 modelleket, a Snapdragon GSR 2-t és a MAKO skálázót sorolja fel. Van élesítés, állítható volumetrikus köd, élsimítás és teljes képernyős beállítás, valamint 30 és 240 fps közötti képkocka-korlát. A port támogatja az ultraszéles és a 4:3-as felbontást, natívan fut Steam Decken, és modokat is kezel.

A Wccftech által idézett bemutatóvideók 4K-ban, bekapcsolt sugárkövetéssel és kétszeres képkocka-generálással készültek egy GeForce RTX 4090-et, Intel Core i9-13900K processzort és 32 GB DDR5 memóriát tartalmazó gépen.

## Javítások a 4.1.0-ban

A DSOGaming szerint a frissítés megszünteti a felnőtt Link Lost Woods területére belépéskor jelentkező összeomlást. Ez a hiba a 3.0.0-s verzió óta létezett, és a hangrendszerből hiányzó zárolókód okozta. Csökkenti a kékhalálok számát az AMD Radeon RX 400 és 500 kártyákon, és kevesebb videomemóriát használ.

A sugárkövetés tesztmódja már nem omlik össze Hyrule Fielden, a Piacon és a Kokiri-erdőben az opacity micromapet nem támogató GPU-kon, ide tartozik Linuxon az összes AMD-kártya. A hangok és effektek nem némulnak el egy idő után nagyjából 200 fps fölött. Gyorsabb a shaderbetöltés, és javították a V-Syncet Linuxon NVIDIA-kártyákkal.

Xbox módban a kontrollerek már működnek Windowson, az MSI Claw kézikonzolon is, megszűnt a giroszkóp elcsúszása, és a Steam Deck játékmódban teljes képernyőn maradhat. A build folyamat is türelmesebb lett: ha a DLSS, az FSR 4 vagy az XeSS letöltése sikertelen, figyelmeztetéssel folytatódik, a skálázókat pedig később egy ZIP-fájlból lehet hozzáadni.

## Rendszerkövetelmények

A Wccftech a következő követelményeket közli:

- Rendszer: 64 bites Windows 10 vagy 11, illetve 64 bites Linux glibc 2.35 vagy újabb verzióval
- Processzor: legalább 4 mag AVX2-vel (x86-64-v3), például Ryzen 3 3100 vagy Core i3-10100. Ajánlott 6 vagy több mag
- Videokártya: legalább Vulkan 1.3, például GTX 1060 6 GB, GTX 1660 vagy Radeon RX 5500 XT. Ajánlott mesh shadert támogató kártya, például RTX 3060 vagy RX 6600 XT
- Videomemória: legalább 6 GB, ajánlott 8 GB
- Memória: legalább 12 GB, ajánlott 16 GB
- Tárhely: 10 GB szabad hely a játék példányán felül, lehetőleg SSD-n

A Wccftech szerint a modderek többjátékos módot is szeretnének hozzáadni.

## Mit jelent ez neked

A Longshot nem hivatalos rajongói projekt, és csak a saját magad által biztosított játékpéldánnyal működik. Ha ki akarod próbálni a sugárkövetett módot, nézd meg, hogy a GPU-d eléri-e az ajánlott szintet, mert a sugárkövetés és a DLSS 5 az alapkövetelmények fölött további terhelést jelent. A linuxos AMD-felhasználók kapják a legfontosabb javítást, mert náluk a sugárkövetés tesztmódja eddig több helyszínen összeomlott.

Forrás: [DSOGaming](https://www.dsogaming.com/news/the-legend-of-zelda-ocarina-of-time-pc-remake-now-supports-ray-tracing-for-ambient-occlusion-sun-shadows-global-illumination-and-reflections/), [Wccftech](https://wccftech.com/zelda-ocarina-of-time-remake-pc-port-longshot-ray-tracing-dlss-5/)
