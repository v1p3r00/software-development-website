---
title: "Kritikus VMware-hibákat javított a Broadcom, a virtuális gépből a gazdagépre lehetett kitörni"
description: "A frissítések 13 hibát javítanak a VMware ESX, vCenter, Workstation, Fusion és Remote Console termékekben, köztük három 9,3-as CVSS pontszámú VM-kitörést."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade szerverek egy rackben"
coverCredit: "Fotó: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-hírek, biztonság, vmware, virtualizáció]
date: 2026-12-19 07:45
image: /articles/vmware-critical-flaws-vm-escape/share-hu.jpg
---

A Broadcom 2026. december 17-én biztonsági frissítéseket adott ki 13 sérülékenységre a VMware ESX, vCenter, Workstation, Fusion és Remote Console termékekben. A legsúlyosabbak lehetővé teszik, hogy egy támadó, aki már rendszergazdai jogokkal rendelkezik egy virtuális gépen belül, kitörjön onnan, és kódot futtasson a gazdagépen. A hibák közül háromnak 9,3 a CVSS pontszáma, egy negyediket pedig először 9,3-mal tettek közzé, majd 8,8-ra javították - írja a The Hacker News. Aktív kihasználásról nincs hír.

## A VM-kitörést lehetővé tevő hibák

A három legsúlyosabb hiba a VMware által a vendégrendszereknek emulált virtuális hardverben van:

- A **CVE-2026-149556** (CVSS 9,3) halom túlolvasási hiba az ESX, a Workstation és a Fusion SVGA virtuális grafikus adapterében. Kihasználásához helyi rendszergazdai jog kell egy olyan virtuális gépen, amelyen be van kapcsolva a 3D gyorsítás. A Broadcom VM-kitörésként írja le. Mivel az ESX-et is érinti, az adatközpontok számára ez a legfontosabb.
- A **CVE-2026-149557** (CVSS 9,3) halom túlcsordulás a Workstation és a Fusion Plan 9 fájlrendszer-protokollon alapuló 9PFS megosztott mappa funkciójában. A 9PFS alapból ki van kapcsolva.
- A **CVE-2026-149558** (CVSS 9,3) határon túli írás a Workstation és a Fusion VMXNET3 virtuális hálózati adapterében. Helyi rendszergazdai jog kell hozzá egy olyan gépen, amely ezt az adaptert használja.

A negyedik, **CVE-2026-149568** jelű hiba határon túli írás a Workstationben, a Fusionben és a Remote Console-ban, amelyet úgy lehet kiváltani, hogy a támadó rávesz egy felhasználót egy speciálisan összeállított link megnyitására. Pontszámát 9,3-ról 8,8-ra korrigálták.

## További javítások

A **CVE-2026-149559** (CVSS 8,1) a Windowsos Workstation HGFS megosztott mappa funkciójában lévő, úgynevezett reparse point visszaélés. Egy írható megosztott mappával rendelkező virtuális gépen rendszergazdai jog nélküli felhasználó is olvashat, írhat, létrehozhat vagy törölhet fájlokat a gazdagépen a mappán kívül. A **CVE-2026-149565** (CVSS 8,8) parancsbefecskendezés a vCenter SMB-alapú mentési folyamatában, ehhez írási jog kell a fájlalapú mentési tárolóhoz.

A The Register egy külön közleményre is felhívja a figyelmet, amely a 9,9-es pontszámú **CVE-2026-126533**-at érinti a Kubernetes kube-controller-manager komponensében és a k8s.io/client-go könyvtárban. Ez a Kubernetest tartalmazó VMware-termékeket érinti, köztük a vSphere Supervisort, a vSphere Kubernetest, a Data Services Managert, a Cloud Foundationt és a Telco Cloud Platformot. A Kubernetes projekt a javított verziókra és a client-go v0.37.4-re való frissítést javasolja.

## Javított verziók és ideiglenes megoldások

Javítás érhető el az ESX 8.0-hoz (ESXi80U3m-25926933), a VMware Cloud Foundation és vSphere Foundation 9.1-hez (ESXi-9.1.2.0-25946735) és 9.0-hoz (ESXi-9.0.2.0200-25953133), valamint a VCF 5.x-hez (5.2.5). A Workstation és a Fusion 26H1 hibáit a 26H2 javítja, a Remote Console-ét a 13.1.2, a vCenter 8.0-ét pedig a 8.0 U3n. A VCF 9.1 vCenterét a 9.1.2.0100 javítja, a VCF 9.0 vCenter javítása még nem jelent meg.

Ahol az ESX nem frissíthető azonnal, a 3D grafika kikapcsolása csökkentheti a CVE-2026-149556 kockázatát. A Broadcom figyelmeztet, hogy a változtatás minden olyan virtuális gépen a vendég operációs rendszer újraindítását igényli, amelyen be van kapcsolva a 3D grafika. A vCenter-hibánál a Broadcom azt javasolja, hogy a mentési tárolóhoz csak a vCenter mentési fiókja és a tárolót kezelő rendszergazdák kapjanak írási jogot. A The Register szerint maga a VMware is „nem optimálisnak" nevezte, hogy a közlemény közvetlenül az ünnepek előtt jelent meg.

## Mit jelent ez a vállalkozásodnak

A VM-kitörést lehetővé tevő hibák a virtualizáció alapígéretét törik meg, vagyis azt, hogy egy munkaterhelés nem érheti el a gazdagépet és a szomszédait. Egy megosztott ESX-környezetben az a támadó, aki egy vendégrendszert irányít, a CVE-2026-149556 segítségével az adott gazdagép összes virtuális gépéhez hozzáférhet. A belépési küszöb magas, hiszen helyi rendszergazdai jog kell a vendégen, de a zsarolóvírusos csoportok gyakran éppen ezt szerzik meg először. A szervezeteknek lehetőleg még az ünnepek előtt frissíteniük kell az ESX-et és a vCentert, át kell nézniük, mely virtuális gépeken van bekapcsolva a 3D grafika, a fejlesztői laptopokon pedig frissíteni kell a Workstationt és a Fusiont, és ki kell kapcsolni a nem használt megosztott mappákat.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/four-critical-vmware-flaws-could-enable.html), [The Register](https://www.theregister.com/virtualization/2026/12/18/three-critical-vmware-vulns-allow-attackers-to-execute-code-on-the-host/5317592)
