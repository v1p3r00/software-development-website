---
title: "A G-Sync képütemezési javítását tartalmazza a GeForce 610.62"
description: "A javítás korábban gyorsjavító meghajtóban jelent meg."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, hardver, grafika]
date: 2026-06-19 16:15
---

Az NVIDIA kiadta a GeForce 610.62 WHQL drivert, egy Game Ready illesztőprogramot, amely hosszú hibalistát javít, köztük egyes G-SYNC monitorok képkocka-ütemezési gondjait. A DSOGaming 2026. június 19-én arról írt, hogy a driver letölthető. A TechPowerUp június 16-án jelentette a kiadást.

## Game Ready az Empulse-hoz

A driver Game Ready kiadás, vagyis az NVIDIA új játékokra tesztelte és hangolta. A kiadási jegyzék szerint a legjobb játékélményt nyújtja a legújabb, DLSS és RTX technológiákat támogató játékokhoz, köztük az Empulse-hoz.

## Javítások játékokhoz

A kiadás nagy része hibajavítás. A javított játékhibák:

- Stabilitásjavítás a World of Warcraftban
- Alkalmankénti képhibák az Apex Legendsben hosszabb játék után
- Egyes játékokban kiszürkült DLSS-beállítások a 615.47-es driverre frissítés után
- Stabilitási gondok több monitoros rendszereken, ahol a V-SYNC a DLSS Frame Generationnel együtt fut
- Remegés vagy szellemkép egyes DirectX 11-es játékokban bekapcsolt Smooth Motion mellett
- Összeomlások egyes Smooth Motionnel indított játékokban

A Smooth Motion az NVIDIA driverszintű képkocka-generálása, amely olyan játékokban is működik, amelyek maguk nem támogatják a DLSS Frame Generationt. Több javítás is erre irányul, ami arra utal, hogy a funkció még csiszolás alatt áll.

## Általános javítások

A driver játékokon kívüli hibákat is javít:

- Képkocka-ütemezési gondok bizonyos G-SYNC monitorokon Ada Lovelace (GeForce RTX 40 sorozatú) GPU-kkal
- Olyan monitorok, amelyek EDID-jét nem olvasta be helyesen, így „NVIDIA NV-Failsafe” néven jelentek meg
- Bizonyos monitorok, amelyek nem ébredtek fel alvó módból
- Stabilitás, amikor a rendszer nem tud új memóriafoglalást létrehozni

Az EDID-hiba különösen bosszantó volt, mert az „NV-Failsafe” néven felismert monitor alapmódra vált, és elveszíti a megfelelő felbontását és képfrissítését.

## Érdemes frissíteni?

Az RTX 40-es kártyával és G-SYNC monitorral játszóknak, illetve azoknak, akik az előző driver után kiszürkült DLSS-beállításokat láttak, érdemes telepíteni a 610.62-t. Az NVIDIA kiadási jegyzéke minden javítást belső hibaszámmal sorol fel.

Erről írt még: [TechPowerUp](https://www.techpowerup.com/350025/nvidia-releases-geforce-610-62-whql-game-ready-drivers).

Forrás: [DSOGaming](https://www.dsogaming.com/news/nvidia-geforce-610-62-whql-driver-available-for-download/), 2026. június 19.
