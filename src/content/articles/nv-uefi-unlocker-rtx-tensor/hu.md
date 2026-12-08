---
title: "Nyílt forrású eszköz növeli a GeForce RTX kártyák AI-teljesítményét"
description: "A physicsdolphin nevű GitHub-felhasználó NV UEFI Unlocker programja VBIOS-írás nélkül oldja fel a Tensor magokat az RTX 20, 30 és 40 sorozaton."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, hardver, grafika, visszafejtés]
date: 2026-10-31 17:15
---

Egy új, nyílt forrású eszköz, az NV UEFI Unlocker azt ígéri, hogy akár 75%-kal növeli az Nvidia GeForce RTX 20-as, 30-as és 40-es sorozatú videokártyák MI-számítási teljesítményét, mert feloldja a Tensor magok átviteli sebességét, amelyet az Nvidia a fogyasztói kártyákon korlátoz. Az eszköz a physicsdolphin nevű GitHub-felhasználótól származik, a Wccftechen Sebastian Castellanos írt róla 2026. október 31-én.

## Hogyan működik

Az eszköz UEFI-alkalmazásként fut, még az operációs rendszer indulása előtt. Megváltoztatja a GPU viselkedését, mielőtt az Nvidia illesztőprogramja elindulna, majd visszaadja a vezérlést a rendszernek. Nem írja át a kártya VBIOS-át, és nem módosítja az Nvidia illesztőprogramjait. A Wccftech szerint a feloldás ideiglenes, és teljes áramtalanítás után megszűnik.

Mivel az operációs rendszer alatt dolgozik, ugyanez a módszer Windowszal, Linuxszal és más, UEFI-n keresztül induló rendszerekkel is használható. A projekt Zagitta GitHub-felhasználó korábbi GPU-feloldó projektjére épül, amelyről a Wccftech már korábban is írt.

## A számok

A Wccftech által közölt korai eredmények felhasználóktól származnak:

- Egy RTX 2070 körülbelül 36 TFLOPS-ról nagyjából 60-63 TFLOPS-ra gyorsult FP32 akkumulációs mátrixszorzásban, ez 67-75%-os növekedés.
- Egy RTX 4060 Laptop GPU 29,89-ről 49,33 TFLOPS-ra gyorsult FP16 számításban, ez 65%-os növekedés.

Ezek szintetikus átviteli adatok. A valódi MI-alkalmazásokban elérhető gyorsulás a feladattól, a memória-sávszélességtől és a teljesítménykorláttól függ, és jóval kisebb lehet. A Wccftech hozzáteszi, hogy nincs meggyőző bizonyíték arra, hogy a módosítás a játékteljesítményt vagy a DLSS-t javítaná.

## Mely kártyákkal működik

A projekt kompatibilitási listája szerint az RTX 20-as, 30-as és 40-es sorozat támogatott, bár egyes modelleknél még vannak gondok. A GTX 16-os sorozat kísérleti, az RTX 50-es sorozat nem támogatott. A Pascal és a régebbi generációk sem támogatottak.

## Mi kell hozzá

A felhasználók egy indítható USB-meghajtót készítenek az UEFI-alkalmazással és a szükséges firmware-fájlokkal, majd erről indítják a gépet. A Secure Bootot ki kell kapcsolni, vagy be kell állítani, hogy megbízzon az EFI-alkalmazásban. Az RTX 20-as sorozat tulajdonosainak előbb be kell kapcsolniuk a szükséges GSP firmware-módot.

## A kockázatok

A projekt kísérleti, és nem garantált, hogy minden kártyán és rendszeren működik. Az operációs rendszer betöltése előtt futó, alacsony szintű, aláíratlan kód miatt a Secure Bootot ki kell kapcsolni vagy át kell állítani, ami gyengíti a rendszerindításkor támadó kártevők elleni védelem egyik rétegét. A GPU működését módosító eszközök a garanciát és a stabilitást is érinthetik.

Akik régebbi GeForce kártyán futtatnak helyi MI-modelleket, azoknak nagy lehet a nyereség, és a változás teljes áramtalanítás után eltűnik. A számok azonban korai adatok, kevés felhasználótól, ezért aki kipróbálja, kísérletként kezelje, ne fejlesztésként.

Erről írt még az [NV UEFI Unlocker a GitHubon](https://github.com/physicsdolphin/nv-uefi-unlocker).

Forrás: [Wccftech](https://wccftech.com/new-nvidia-uefi-gpu-unlocker-brings-up-to-75-higher-ai-compute-performance-to-rtx-20-30-40-series-gpus-on-windows/), 2026. október 31.
