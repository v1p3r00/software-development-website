---
title: "Videokártyák Linuxon: az RTX 5090 vezet, az AMD felzárkózik sugárkövetésben, az Intel lemarad"
description: "A Phoronix 11 NVIDIA, AMD és Intel kártyát mért friss meghajtókkal játékban, számításban és AI-feladatokban. Az AMD és az Intel meghajtója sokat javult."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Gamer PC világító alkatrészekkel, üveg oldallap mögött"
coverCredit: "Fotó: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-hírek, linux, hardware]
date: 2026-12-30 07:17
image: /articles/linux-gpu-comparison-end-of-2026/share-hu.jpg
---

A Phoronix 2026. december 29-én közzétette a linuxos videokártyák év végi összehasonlítását. A lap 11 aktuális NVIDIA, AMD és Intel modellt tesztelt játékokban, grafikus tesztekben, számítási feladatokban és helyben futó AI-val. Az általunk megnézett grafikonokon és az összesített átlagban is az NVIDIA GeForce RTX 5090 volt a leggyorsabb, közben az AMD és az Intel meghajtói sokat fejlődtek az év során.

## Mit teszteltek

- **NVIDIA:** GeForce RTX 5060 Ti, RTX 5070, RTX 5080 és RTX 5090
- **AMD:** Radeon RX 9060 XT, RX 9070, RX 9070 GRE és RX 9070 XT
- **Intel:** Arc B570, Arc B580 és Arc Pro B70

Az operációs rendszer CachyOS volt Linux 7.3 kernellel. Az AMD és az Intel kártyái a nyílt forráskódú Mesa 26.3.3 meghajtókat használták, az NVIDIA-kártyák a gyártó saját 620.85.02-es meghajtóját.

A cikk grafikonokon közli a részletes eredményeket, ezért itt a sorrendet és a szerző megállapításait ismertetjük, képkockaszámokat nem idézünk.

## Az NVIDIA egyedül áll az élen

Az RTX 5090 a Cyberpunk 2077 4K-s tesztjeiben minden bemutatott minőségi beállításnál nyert. Első volt a HITMAN 3-ban, a DiRT Rally 2.0-ban, a 3DMarkban és az OpenCL számítási tesztekben is. A sugárkövetés a fényt és a tükröződést számolja élethűen. A szerző szerint itt az RTX 5080 és az RTX 5090 továbbra is nagyrészt külön kategória.

Az eredmény nem meglepő. Az RTX 5090 az NVIDIA csúcskártyája a lakossági kínálatban, és a szerző szerint a mérések nagyjából a várakozásoknak megfelelően alakultak.

## Az AMD előrelépett

Az AMD nyílt forráskódú meghajtóját a Vulkan grafikus felülethez RADV-nek hívják. A sugárkövetését 2026-ban végig fejlesztették. A GravityMark tesztben a Radeon RX 9000-es kártyák jobban tartották a lépést az NVIDIA-val, mint a lap néhány korábbi összehasonlításában.

## Az Intel javult, de két gyenge pontja maradt

Az Intel Arc kártyái szintén jobban szerepeltek a 3DMarkban, mint korábban. A Phoronix ezt az új Jay shaderfordítónak tulajdonítja, vagyis a meghajtó azon részének, amely a grafikus kódot a chip nyelvére fordítja.

Két gond maradt:

- **Sugárkövetés.** A szerző szerint az Intel kártyáinak Linuxon még sokat kell fejlődniük, hogy ebben versenyképesek legyenek.
- **Várakozás AI-feladatoknál.** Helyben futtatott nyelvi modelleknél az Intel kártyáin nagyon sokáig tartott, mire megjelent a válasz első szava. A cikk a késleltetésben egyértelműen az Intelt nevezi lemaradónak. A másodpercenként előállított szöveg mennyiségében viszont versenyképesek voltak egymással a gyártók.

## Mit jelent ez neked

Ritkán a leggyorsabb kártya a legésszerűbb vétel. A cikk szerint például a DiRT Rally 2.0 a legtöbb mai kártyán gond nélkül játszható.

- Ha Linuxon játszol, és nyílt forráskódú meghajtót szeretnél, érdemes először a Radeon RX 9000-es sorozatot megnézned, mérsékelt sugárkövetéshez is.
- Ha a 4K-s sugárkövetés vagy a legnagyobb számítási sebesség a fontos, az NVIDIA vezet, de a saját meghajtójára leszel utalva.
- Egyszerűbb játékigényekhez az Intel kártyája is megfelelhet. Helyi AI-csevegéshez viszont gondold meg kétszer.
- Használj friss disztribúciót. A teszt Linux 7.3-mal és Mesa 26.3-mal futott, egy régebbi rendszerből hiányozhatnak az itt leírt javulások.

Vásárlás előtt keresd meg azoknak a játékoknak és programoknak a grafikonjait, amelyeket használsz, és vesd össze őket a hazai árakkal és a géped tápegységével.

Forrás: [Phoronix](https://www.phoronix.com/review/linux-graphics-eoy2026)
