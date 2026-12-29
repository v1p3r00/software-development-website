---
title: "Gyorsabb játékok és helyi AI Linuxon: mit hoz az Intel új Jay fordítója"
description: "A Phoronix Battlemage kártyán és Panther Lake laptopon vetette össze a Jayt a régi BRW-vel. A Mesa 26.3 az Xe2 és Xe3 grafikán már alapból ezt használja."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passzív hűtésű videokártya HDMI kimenettel"
coverCredit: "Fotó: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-hírek, linux, graphics, gaming]
date: 2026-12-29 07:10
image: /articles/intel-jay-compiler-linux-gaming/share-hu.jpg
---

Mérhetően gyorsítja a játékokat, a grafikai teszteket és a helyben futó AI-t az Intel új linuxos shaderfordítója, a Jay. Ez derül ki a Phoronix 2026. december 27-én megjelent összehasonlításából. Michael Larabel egy Arc Pro B70 videokártyán és egy Panther Lake grafikájú laptopon mérte össze az elődjével, a BRW-vel. Ha friss Intel grafikád és Mesa 26.3-as rendszered van, már a Jayt használod, mert alapból be van kapcsolva.

## Mit csinál a shaderfordító

A játékok és az AI-programok kis programokat, úgynevezett shadereket küldenek a grafikus chipnek. Ezeket a meghajtónak a chip saját utasításaira kell lefordítania. Ha jobb a fordítás, ugyanaz a hardver hamarabb végez ugyanazzal a munkával.

Linuxon ezt a Mesa, a nyílt forráskódú grafikus meghajtók gyűjteménye intézi. Ebben a BRW az Intel régebbi fordítója. A Jay nagyjából egy éve készül, a fejlesztését Alyssa Rosenzweig vezeti, aki 2025-ben csatlakozott az Intelhez.

Az Intel mindkét mai Mesa-meghajtója használja: a vulkanos ANV és az OpenGL-es Iris is.

## Mit mutatnak a tesztek

Az asztali tesztben a Battlemage generációs Arc Pro B70 dolgozott, CachyOS rendszerrel és Mesa 26.3-mal. A programok között voltak:

- játékok, például a Cyberpunk 2077, a DiRT Rally 2.0 és a HITMAN
- grafikai tesztek, például a 3DMark, a GPUScore és a GravityMark
- a tudományos adatokat megjelenítő ParaView
- a Lemonade nevű AI-szoftver, Vulkanon futó Llama.cpp-vel

A laptop egy Framework Laptop 13 Pro volt Core Ultra X9 388H processzorral és beépített Arc B390 grafikával. Az itt közölt eredményekben, például a GravityMark, a DDraceNetwork, a yquake2 és a GPUScore alatt, mindig a Jay volt a leggyorsabb. Larabel szerint a fordító egész jól fest az Xe2 és az újabb grafikákon.

A pontos értékek diagramokon szerepelnek, amelyeket szövegként nem tudtunk kiolvasni, ezért játékonkénti számokat nem írunk. Támpontnak: a Phoronix szeptemberben arról számolt be, hogy a Jay általános terhelésnél nagyjából 10%-kal gyorsabb a BRW-nél.

## Rövidebb várakozás

Maga a fordítás is gyorsult. A szeptemberi cikk szerint a Fossil tesztben 55%-kal rövidebb volt a fordítási idő, mint a BRW-vel, és 66%-kal rövidebb, mint az Intel windowsos meghajtójával. Ez lerövidítheti a játékok shader-előkészítő képernyőit, bár a hatás játékonként eltér.

## Melyik hardver nyer vele

A Jay az Xe2 és Xe3 grafikán alapértelmezett. Ide tartoznak a Battlemage kártyák, valamint a Lunar Lake és a Panther Lake processzorok beépített grafikái. A jóval régebbi, egészen a Skylake-ig visszanyúló chipek támogatása csak lehetőségként merült fel, most az újabb hardver az első.

## Mit jelent ez neked

Először nézd meg a Mesa verzióját. Legalább 26.3 kell, és érdemes a legfrissebb javítókiadást használni. A [Mesa 26.3.3](/hu/articles/mesa-26-3-3-released/) több intel-es hibát is javított, például a Crimson Desertben és a Dune: Awakeningben.

Ha frissítés után egy játék hibás képet ad, annál a programnál visszatérhetsz a régi fordítóra. Vulkannál állítsd be az `anv_disable_jay=true` környezeti változót, és indítsd újra a játékot. Ha ettől eltűnik a hiba, jelentsd a Mesa projektnek a játék és a grafikus chip nevével.

Források: [Phoronix-teszt](https://www.phoronix.com/review/intel-jay-linux), [Phoronix a Panther Lake-ről](https://www.phoronix.com/review/intel-jay-linux/6), [Phoronix, 2026. szeptember](https://www.phoronix.com/news/Mesa-26.3-Intel-Jay-Compiler)
