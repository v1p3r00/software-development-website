---
title: "NVIDIA Reflex 2 po takmer dvoch rokoch od ohlásenia vychádza v THE FINALS, s generovaním snímok zatiaľ nefunguje"
description: "THE FINALS je prvá hra s NVIDIA Reflex 2 a technikou Frame Warp. Latencia klesá z 26 na 13 ms, s DLSS Frame Generation však zatiaľ nie je kompatibilná."
cover: "/images/library/lib-gaming-esports/cover.webp"
coverAlt: "Hráči pretekárskeho e-športu pri simulátoroch počas podujatia"
coverCredit: "Foto: Matti Blume / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DTM_esports,_EMS_2024,_Essen_(P1031995).jpg"
tags: [it-správy, hry, nvidia]
date: 2026-12-11 07:27
image: /articles/nvidia-reflex-2-the-finals/share-sk.jpg
---

NVIDIA vo štvrtok 10. decembra vydala Reflex 2, druhú generáciu svojej technológie na znižovanie latencie. Prvou podporovanou hrou je bezplatná strieľačka THE FINALS od štúdia Embark Studios. Vydanie prichádza takmer dva roky po tom, čo NVIDIA funkciu prvýkrát ukázala na veľtrhu CES v januári 2025. Reflex 2 funguje na všetkých grafických kartách GeForce RTX a systémoch RTX Spark, zatiaľ ho však nemožno používať spolu s generovaním snímok DLSS Frame Generation.

Pri ohlásení v januári 2025 NVIDIA uviedla THE FINALS a VALORANT ako prvé hry, ktoré Reflex 2 dostanú. Potom nasledovalo dlhé ticho a hráči na dátum vydania čakali márne. THE FINALS, ktorá vyšla 8. decembra 2023, tak funkciu dostáva takmer presne na svoje tretie výročie.

## Ako funguje Frame Warp

Jadrom Reflex 2 je technika Frame Warp. Pôvodný Reflex znižuje latenciu tým, že synchronizuje procesor a grafickú kartu, takže snímky nečakajú vo fronte na vykreslenie. Frame Warp ide ďalej. Kým GPU ešte vykresľuje snímku, CPU z najnovšieho vstupu myši alebo ovládača vypočíta, kde má byť kamera pri ďalšej snímke. Tesne pred odoslaním hotovej snímky na monitor ju Frame Warp posunie do tejto novšej polohy kamery.

Po posunutí obrazu zostanú na okrajoch malé medzery v miestach, ktoré na pôvodnej snímke neboli vidieť. NVIDIA ich vypĺňa prediktívnym vykresľovacím algoritmom, ktorý využíva údaje o kamere, farbách a hĺbke z predchádzajúcich snímok. Podľa NVIDIA hráči „vidia vykreslenú snímku s aktualizovanou perspektívou kamery a bez dier“ (Players see the rendered frame with an updated camera perspective and without holes), čo má podľa firmy pomáhať presnejšie mieriť a sledovať nepriateľov.

Portál Wccftech upozorňuje na dôležité obmedzenie: Frame Warp „znižuje latenciu otáčania kamery, nie latenciu kliknutia“ (reduces camera rotation latency, not click latency). Pohľad teda reaguje na pohyb myši rýchlejšie, čas medzi stlačením tlačidla streľby a výstrelom sa však neskracuje rovnako.

Technika vychádza z práce esportového výskumného tímu NVIDIA. Podľa GamingOnLinux štúdia zistila, že aktualizácia snímok novším vstupom myši odstránila 80 ms dodatočnej latencie a hráči zvládli mieriaci test o 30 percent rýchlejšie.

## Čísla

Údaje NVIDIA pre THE FINALS, ktoré zverejnil Wccftech, ukazujú jasný pokles. Bez Reflexu bola latencia systému 50 ms, s pôvodným Reflexom 26 ms a s Reflex 2 a technikou Frame Warp klesla na 13 ms. NVIDIA uvádza, že Reflex 2 znižuje latenciu oproti Reflex 1 na polovicu.

Firma urobila aj test obmedzený procesorom na karte GeForce RTX 5090 v rozlíšení 1080p, pri priemerných 246 snímkach za sekundu. Reflex 1 tu zostal na 17 ms a nižšie sa nedostal, kým Reflex 2 znížil latenciu na 13 ms. Efekt si hráči môžu zmerať aplikáciou NVIDIA FrameView.

NVIDIA odporúča zapínať Reflex 2 len vtedy, keď hra beží nad 70 snímok za sekundu s neobmedzenou snímkovou frekvenciou. Pri nižšom počte snímok sú medzery, ktoré musí Frame Warp vyplniť, väčšie, a to môže zhoršiť kvalitu obrazu.

## Chýba Frame Generation

Reflex 2 momentálne nefunguje s DLSS Frame Generation. Wccftech poznamenáva, že mnohí súťažní hráči THE FINALS generovanie snímok aj tak vypínajú, pretože pridáva latenciu. Zároveň podľa portálu formulácia NVIDIA naznačuje, že sa na podpore pracuje. Termín nezaznel.

NVIDIA chystá aj Reflex 2 SDK, aby funkciu mohol do hier zapracovať ktorýkoľvek vývojár aj modderi. Firma iba uviedla, že to bude čoskoro.

Na Linuxe je situácia zatiaľ otvorená. GamingOnLinux píše, že „zatiaľ nie je jasné, ako dobre bude NVIDIA Reflex 2 fungovať s Protonom“ (It's not currently clear how well NVIDIA Reflex 2 will work with Proton just yet).

## Čo to znamená pre vás

Ak hráte THE FINALS na karte GeForce RTX a máte pohodlne nad 70 snímok za sekundu, oplatí sa Reflex 2 zapnúť. Najväčší prínos má pri mierení myšou v rýchlych strieľačkách. Ak potrebujete Frame Generation, aby bola hra plynulá, zatiaľ si musíte medzi oboma funkciami vybrať. Rozšírenie do ďalších hier závisí od SDK, takže kým ho NVIDIA nevydá, nečakajte rýchlu vlnu podpory.

Zdroj: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/nvidia-reflex-2-released-with-the-finals-as-the-first-supported-game/), [Wccftech](https://wccftech.com/nvidia-reflex-2-arrives-the-finals-dlss-frame-generation/), [TechPowerUp](https://www.techpowerup.com/330822/nvidia-reflex-2-with-new-frame-warp-technology-reduces-latency-in-games-by-up-to-75-coming-to-the-finals-and-valorant)
