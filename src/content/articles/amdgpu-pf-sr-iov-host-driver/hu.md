---
title: "34 Linux-patchet küldött be az AMD a GPU-k SR-IOV gazdatámogatásához"
description: "A javaslat révén az AMDGPU kezelheti a fizikai funkciót és a virtuális GPU-kat."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, kernel, hardver]
date: 2026-12-04 23:45
---

Az AMD 34 javításból álló sorozatot küldött be, amely SR-IOV gazdagépes támogatást ad az AMDGPU Linux-kernelmeghajtóhoz. Ez egy lépés afelé, hogy Linux alatt egy fizikai GPU több virtuális GPU-ra legyen osztható. A sorozatot Emily Deng küldte el az AMD-től véleményezési kérelemként, a Phoronix szerzője, Michael Larabel 2026. december 4-én írt róla. A kísérőlevél egy mondatban összegzi: a kérelem SR-IOV PF gazdamódot ad az amdgpu meghajtóhoz.

## Mit csinál az SR-IOV

Az SR-IOV, vagyis single root I/O virtualisation lehetővé teszi, hogy egy PCI Express eszköz több eszközként jelenjen meg. A gazdagép a fizikai funkciót, a PF-et vezérli. Ebből virtuális funkciókat, VF-eket hozhat létre, és mindegyiket egy virtuális géphez vagy konténerhez rendelheti. Minden vendég a saját GPU-jának látszó eszközt lát, és betöltheti a szokásos meghajtót, miközben a hardver megosztja köztük az erőforrásait.

Ez a felhőszolgáltatóknak és a virtuális asztali infrastruktúrának fontos, ahol sok felhasználó osztozik drága GPU-kon, valamint AI- és grafikai feladatok különálló, elszigetelt környezetekben való futtatásához.

## Mit adnak a javítások

A sorozat új vezérlőréteget ad a kernelfába a `drivers/gpu/drm/amd/sriov/` alatt, az amdgpu meghajtó meglévő PF-eszközéletciklusára építve. Egy dokumentációs javítás az új PF-ütemezőt írja le, amely a GPU idejét osztja el a virtuális funkciók között.

A jelenlegi ellenőrzési cél szerény. A javításokat egy VF valós hardveren történő elindításával tesztelték: létrejön egyetlen virtuális funkció, a vendéggépen az amdgpu meghajtó betöltődik és újratöltődik, és egy feladat fut a vendégben.

## A következő GPU-generációhoz kötődik

A munka láthatóan az AMD érkező GFX13 grafikájához kapcsolódik, amely feltehetően az RDNA5. Az egyik javítás GPU-virtualizációs szolgáltatót ad a GC 13.0.1-hez, és egyelőre csak a GFX 13.0.1 engedélyezett ehhez a háttérrendszerhez.

Egyelőre nincs jele, hogy a fogyasztói Radeon kártyák megkapnák az SR-IOV-t. A Phoronix szerint a támogatás GFX13-alapú vállalati vagy professzionális termékekre korlátozódhat. A fogyasztói kártyákon a GPU-virtualizáció régóta kérés az otthoni labort építők és azok részéről, akik egy videokártyát szeretnének megosztani egy linuxos gazdagép és egy játékra használt windowsos virtuális gép között.

## Következő lépések

Véleményezési kérelemként a sorozat a kernel levelezőlistáin indítana felülvizsgálatot, nem jelenlegi formájában kerülne be. Valószínűleg változik még, mielőtt egy jövőbeli kernelkiadásba bekerül, ami egybeeshet az első GFX13-as hardver megjelenésével.

Forrás: [Phoronix](https://www.phoronix.com/news/AMDGPU-PF-SR-IOV-Host-Driver), 2026. december 4.
