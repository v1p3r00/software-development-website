---
title: "D7VK 2.5 sa vie pre staré hry tváriť ako 3dfx Voodoo 4"
description: "Projekt prekladá Direct3D 3 až 7 na Vulkan a teraz pridáva režim kompatibility s Glide."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, hry, open source]
date: 2026-12-06 03:45
---

D7VK, prekladová vrstva, ktorá spúšťa staré hry s Direct3D nad moderným grafickým API Vulkan, dosiahla verziu 2.5. Nové vydanie pridáva režim kompatibility s Glide, v ktorom sa D7VK môže tváriť ako grafická karta 3dfx Voodoo 4, napísal Phoronix 6. decembra.

## Čo D7VK robí

D7VK je fork DXVK, široko používanej vrstvy, ktorá prekladá Direct3D 9, 10 a 11 do Vulkanu pre Wine a Proton od Valve na Linuxe. D7VK pokrýva oveľa staršie verzie Direct3D 3, 5, 6 a 7, ktoré používali hry pre Windows z druhej polovice 90. rokov a začiatku 2000-tych rokov. Takéto hry na moderných ovládačoch často bežia zle alebo vôbec, na Windows aj na Linuxe, takže cesta cez Vulkan ich pomáha udržať hrateľné. Projekt sa vyvíja na GitHube pod účtom WinterSnowfall.

## Prečo Voodoo 4

Koncom 90. rokov ovládali hranie na PC karty Voodoo od 3dfx a ich API Glide a mnohé hry zaobchádzali s hardvérom 3dfx osobitne. Niektoré tituly kontrolujú, aká grafická karta je nainštalovaná, a správanie menia alebo funkcie zapínajú len pre určité karty. Režim, v ktorom sa D7VK hlási ako Voodoo 4, môže pomôcť pri takých hrách, ktoré by sa inak nespustili alebo by prešli na horší spôsob vykresľovania.

## Glide aj na Vulkane

Režim Glide nadväzuje na príbuzný projekt. V októbri sa spolu s D7VK 2.4 objavil samostatný fork DXVK s názvom GXVK. Ten implementuje samotné API 3dfx Glide nad Vulkanom, aby hry podporujúce len Glide bežali cez Wine a Proton. GamingOnLinux označil GXVK za projekt v ranom štádiu prototypu, no Diablo II s ním už beží.

## Vyspelý projekt

D7VK sa vyvíjal rýchlo. Verzia 1.0 bola pre Direct3D 7 označená za pripravenú na produkčné použitie a ďalšie vydania pridali podporu Direct3D 5 a Direct3D 3 a zrýchlenie až dvojnásobné alebo viac. Verziou 2.4 v októbri prešiel projekt do režimu údržby. Toto vydanie postavilo D7VK na najnovší kód DXVK, zachovalo pomer strán pri roztiahnutí obrazu, pridalo starší režim, ktorý hlási len rozlíšenia 4:3 a 5:4 pre hry ako Earth 2150, a opravilo problémy v Re-Volt, 3DMark 2000 a H.E.D.Z.

Projekt a jeho vydania sú na [GitHube](https://github.com/WinterSnowfall/d7vk/releases).

Zdroj: [Phoronix](https://www.phoronix.com/news/D7VK-2.5-Released), 6. decembra 2026
