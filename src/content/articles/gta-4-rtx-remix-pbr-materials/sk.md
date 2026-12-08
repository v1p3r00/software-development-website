---
title: "Mód GTA 4 RTX Remix dostal automatické PBR materiály"
description: "Doplnok od xoxor4d ich aplikuje na všetky textúry."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, hry, modding]
date: 2026-01-27 15:45
---

Fanúšikovská verzia Grand Theft Auto IV pre RTX Remix, ktorá do hry z roku 2008 pridáva úplný path tracing, má teraz fyzikálne založené materiály pre všetky textúry. DSOGaming 27. januára 2026 informoval, že doplnok vyšiel o deň skôr z dielne xoxor4d, ktorá stojí za celým projektom.

## Čo menia materiály PBR

Materiály fyzikálne založeného vykresľovania (PBR) opisujú, ako povrch reaguje na svetlo: aký je drsný alebo lesklý a ako nerovnosti ovplyvňujú odrazy. Path tracing, ktorý simuluje odrážanie svetla v scéne, vyzerá najpresvedčivejšie, keď povrchy majú takéto údaje. Pôvodné textúry GTA IV vznikli pre vykresľovanie v DirectX 9 z roku 2008 a tieto údaje nemajú, takže cesty, steny a autá môžu pri realistickom osvetlení pôsobiť ploché.

## Ako vznikli

Podľa DSOGaming boli textúry hry počas jej behu vyexportované pomocou špeciálnej zostavy runtime RTX Remix. Kompatibilný mód cez rozhranie remixApi dodal údaje ku každej textúre. Z nich vznikli skupiny textúr a súbor USD, formát scén, ktorý RTX Remix používa, so zmenami. Staré normálové mapy z DirectX 9 boli prevedené pre Remix a mapy odleskov sa pomocou skriptov v Pythone zmenili na mapy drsnosti.

Výsledkom je automatická sada materiálov, ktorá pokrýva každú textúru v hre, a nie ručne robená obnova vybraných prvkov. Na inštaláciu treba priečinok z_gta4rtx_autopbr vložiť do priečinka rtx-remix\mods v inštalácii. Snímky v článku DSOGaming poskytol používateľ fóra ResetEra s prezývkou gabdeg.

## Nedávne aktualizácie

Doplnok PBR nasleduje po aktualizácii módu Title Update 1.1.8 z predchádzajúceho týždňa. Tá zapla v Remixe hmlu založenú na horizonte a zvýšila výšku horizontu podľa hmly kamery. Opravila aj rozmazávanie obrazovky telefónu v hre a znížila vplyv zorného poľa na veľkosť telefónu.

RTX Remix je sada nástrojov od Nvidie na pridávanie path tracingu a nových prvkov do starších hier v DirectX 8 a 9. Vznikli s ňou aj verzie Half-Life 2, Portal a Morrowind.

Zdroj: [DSOGaming](https://www.dsogaming.com/mods/gta-4-rtx-remix-looks-spectacular-with-new-pbr-materials/), 27. januára 2026
