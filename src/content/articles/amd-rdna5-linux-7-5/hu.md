---
title: "Újabb RDNA5-támogatást készít elő az AMD a Linux 7.5-höz"
description: "Az összefésülési ablak előtti utolsó AMDGPU-csomag a GFX13-ra és a kijelzőkezelésre koncentrál."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, kernel, hardver]
date: 2026-12-05 15:15
---

Az AMD elküldte Radeon grafikus meghajtóinak utolsó tervezett új funkciócsomagját a Linux 7.5 beolvasztási ablaka előtt, és ismét a következő GPU-generáció, a feltehetően RDNA5 támogatása az egyik fő téma. A Phoronix szerzője, Michael Larabel 2026. december 5-én írt a beolvasztási kérelemről.

## Az RDNA5 előkészítése

A kérelem az AMDGPU-t, a kernel grafikus meghajtóját és az AMDKFD-t, a számítási feladatokat kezelő részt is érinti. A Phoronix szerint az RDNA5 és a GFX13 támogatása továbbra is az AMDGPU egyik fő témája a Linux 7.5-ben. A feltehetően RDNA5-öt jelentő GFX13 grafikus blokk nagyon korai támogatása már bekerült a DRM-Nextbe, abba a fába, amely a következő kernel grafikus változtatásait gyűjti.

Ez a csomag CWSR trap handlert ad a GFX13-hoz a számítási meghajtóban. A CWSR a compute wave save and restore rövidítése, ezzel a GPU szüneteltetni és folytatni tudja a számítási munkát. További frissítések érkeznek a DCN 6-hoz, az RDNA5-ben várható kijelzővezérlőhöz, és támogatás a MES 13-hoz, a mikromotoros ütemezőhöz, amely szintén valószínűleg az új generációhoz kötődik. A számítási meghajtó GC 13 támogatást is kap.

Az AMD általában hónapokkal a hardver boltokba kerülése előtt beépíti az új GPU-k támogatását a Linuxba, hogy a disztribúciók a megjelenés napjára működő meghajtóval érkezzenek. A 7.5-be kerülő GFX13-munka mennyisége arra utal, hogy az előkészítés jól halad.

## Javítások a mai és régebbi hardverhez

Nem minden a jövőbeli chipekről szól. A kijelzőkód gammaoptimalizálást, diagnosztikai és sávszélesség-frissítéseket, valamint i2c-javításokat kap. További változások a TMZ, a GPUVM, a GC 12.x és a GC 9 javításai, egy UALink-javítás, a PSR és a Replay fejlesztése a panel önfrissítéséhez, OTG-javítások több adatfolyamhoz, SR-IOV-frissítések a virtualizációhoz, energiagazdálkodási és felfüggesztési javítások, valamint kurzorjavítások. Régebbi Mac gépekhez is érkeznek javítások, és némi felesleges kódot is eltávolítottak.

A számítási oldalon a lista profiler-, reset-, CRIU-, SVM- és SDMA-javításokat tartalmaz.

## Időzítés

A kérelem közvetlenül a Linux 7.4-rc6 előtt érkezett, amely a következő napra volt várható. A DRM-Next az aktuális ciklus rc6 szakasza körül általában már nem fogad új funkciókat, így ez az AMD utolsó funkciócsomagja a 7.5-höz. Ezután már csak javítások kerülnek be.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Last-AMDGPU), 2026. december 5.
