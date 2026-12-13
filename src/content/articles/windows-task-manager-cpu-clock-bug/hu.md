---
title: "A Microsoft elismerte, hogy a Windows 11 Feladatkezelője hibás CPU-órajelet mutat"
description: "A novemberi KB5132057 frissítés után a Feladatkezelő befagyott vagy alacsony processzorsebességet mutathat. A Microsoft szerint csak kijelzési hiba."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Processzormodul hőelosztóval"
coverCredit: "Fotó: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-hírek, szoftver, windows]
date: 2026-12-13 07:39
image: /articles/windows-task-manager-cpu-clock-bug/share-hu.jpg
---
A Microsoft megerősítette, hogy a Windows 11 Feladatkezelője a legutóbbi frissítések után hibás processzor-órajelet mutathat. A cég szombaton, december 12-én vette fel a problémát a Windows 11 ismert hibáinak listájára, és hangsúlyozza, hogy csak megjelenítési hibáról van szó. A processzorok továbbra is normálisan emelik az órajelüket, a valós teljesítmény nem csökken.

A Pureinfotech szerint a hibát először a KB5132057 jelű, opcionális novemberi előzetes frissítéssel hozták összefüggésbe, amely a 26300.10075 (26H2) és a 26200.10075 (25H2) buildre emelte a Windows 11-et. A felhasználók szerint a probléma a későbbi frissítések, köztük a decemberi KB5135566 biztonsági frissítés után is megmaradt.

## Mit lát a felhasználó

Az érintett gépeken a Feladatkezelő processzor lapján a „Sebesség” érték az alapórajelen vagy egy alacsony értéken ragad, még akkor is, ha a chip teljes terhelés alatt dolgozik. A HWiNFO és a CPU-Z ugyanezeken a gépeken normális órajelemelést mutat.

A Pureinfotech összefoglalója szerint a Microsoft leírása úgy szól, hogy az érintett eszközök a processzor alapórajelét vagy egy rögzített, alacsony értéket jeleníthetnek meg. Intel és AMD processzorokat egyaránt érint a hiba, a Windows 11 24H2, 25H2, 26H1 és 26H2 verzióján.

A Wccftech egy Intel Core i9-14900HX processzoros MSI Vector 16 HX laptopon reprodukálta a hibát. Játék közben a Feladatkezelő 1,90 GHz-et mutatott, a RivaTuner Statistics viszont nagyjából 3,50 GHz-et. A lap szerint a hiba a december 10-én kiadott KB5143579 vészjavítás után is megmaradt, és Intel és AMD laptopprocesszorokon is jelentkezett.

## Egy hónapja gyűlnek a bejelentések

Az első felhasználói bejelentés november 23-án jelent meg a Microsoft Tech Community fórumán. December 4-én a Windows 11 Experimental csatornás 26340.10147-es buildjének kiadási jegyzete már vizsgálat alatt álló, hasonló hibaként említette a jelenséget. A hivatalos elismerés ezen a héten érkezett.

A Microsoft szerint egy későbbi frissítés hozza majd a javítást, dátumot azonban nem adott meg. A hiba főleg azért kellemetlen, mert félrevezető. Aki azt látja, hogy laptopja 1,90 GHz-en ragadt, könnyen túlmelegedésre, energiaséma-problémára vagy hardverhibára gyanakodhat.

## Kerülőutak

Amíg nincs javítás, érdemes figyelmen kívül hagyni a Feladatkezelő sebességértékét, és külső eszközt használni:

- a HWiNFO64 helyes órajelet és részletes szenzoradatokat mutat,
- a CPU-Z a magok valós órajelét jelzi,
- a Wccftech által ajánlott ThrottleStop bármely energiamódban helyes értéket mutat.

Egyes felhasználók szerint a KB5132057 eltávolítása után helyreáll a kijelzés. Ezt a Microsoft nem erősítette meg és nem is javasolja, ráadásul a frissítéssel együtt a biztonsági javítások is eltűnnek.

## Mit jelent ez a vállalkozásodnak

Az informatikai csapatok gyakran kapnak „lassú gép” bejelentést Feladatkezelő-képernyőképek alapján. Ez a hiba egy teljes géppark szintjén okozhat téves riasztásokat.

- Szólj a helpdesknek, hogy a frissített Windows 11 gépeken az alacsony, befagyott CPU-sebesség ismert kijelzési hiba.
- Hardvercsere vagy energiaszabály-módosítás előtt ellenőrizd a valós órajelet HWiNFO-val vagy a végpontfelügyeleti eszközökkel.
- Ne távolítsd el a biztonsági frissítéseket emiatt a kozmetikai hiba miatt, inkább kövesd a Windows release health oldalt.

Forrás: [Pureinfotech](https://pureinfotech.com/windows-11-task-manager-cpu-speed-bug/), [Wccftech](https://wccftech.com/windows-11-task-manager-bug-displays-underclocked-cpu-speeds/)
