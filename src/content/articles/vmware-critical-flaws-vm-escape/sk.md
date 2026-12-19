---
title: "Broadcom opravuje kritické chyby VMware, ktoré umožňujú únik z virtuálneho stroja na hostiteľa"
description: "Aktualizácie opravujú 13 chýb vo VMware ESX, vCenter, Workstation, Fusion a Remote Console vrátane troch únikov z VM so skóre CVSS 9.3."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servery v racku"
coverCredit: "Foto: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-správy, bezpečnosť, vmware, virtualizácia]
date: 2026-12-19 07:45
image: /articles/vmware-critical-flaws-vm-escape/share-sk.jpg
---

Broadcom 17. decembra 2026 vydal bezpečnostné aktualizácie pre 13 zraniteľností vo VMware ESX, vCenter, Workstation, Fusion a Remote Console. Najzávažnejšie z nich umožňujú útočníkovi, ktorý už má administrátorské práva vo virtuálnom stroji, z neho uniknúť a spustiť kód na hostiteľskom systéme. Tri chyby majú skóre CVSS 9.3 a štvrtá bola najprv zverejnená so skóre 9.3, ktoré neskôr opravili na 8.8, uvádza The Hacker News. O aktívnom zneužívaní sa zatiaľ nevie.

## Chyby umožňujúce únik z VM

Tri najvážnejšie chyby sa nachádzajú vo virtuálnom hardvéri, ktorý VMware emuluje pre hosťovské systémy:

- **CVE-2026-149556** (CVSS 9.3) je prístup do pamäte mimo hraníc haldy vo virtuálnom grafickom adaptéri SVGA v ESX, Workstation a Fusion. Vyžaduje lokálne administrátorské práva vo VM so zapnutou 3D akceleráciou a Broadcom ju označuje za únik z VM. Keďže sa týka aj ESX, pre dátové centrá je najdôležitejšia.
- **CVE-2026-149557** (CVSS 9.3) je pretečenie haldy vo funkcii zdieľaných priečinkov 9PFS, ktorá stojí na protokole súborového systému Plan 9, vo Workstation a Fusion. 9PFS je predvolene vypnutá.
- **CVE-2026-149558** (CVSS 9.3) je zápis mimo hraníc vo virtuálnom sieťovom adaptéri VMXNET3 vo Workstation a Fusion. Vyžaduje lokálne administrátorské práva vo VM, ktorý tento adaptér používa.

Štvrtá chyba, **CVE-2026-149568**, je zápis mimo hraníc vo Workstation, Fusion a Remote Console, ktorý sa dá vyvolať tak, že útočník presvedčí používateľa otvoriť špeciálne pripravený odkaz. Jej skóre opravili z 9.3 na 8.8.

## Ďalšie opravy

**CVE-2026-149559** (CVSS 8.1) je zneužitie takzvaných reparse pointov vo funkcii zdieľaných priečinkov HGFS vo Workstation pre Windows. Používateľ bez administrátorských práv vo VM so zapisovateľným zdieľaným priečinkom môže čítať, zapisovať, vytvárať či mazať súbory na hostiteľovi mimo tohto priečinka. **CVE-2026-149565** (CVSS 8.8) je vkladanie príkazov v procese zálohovania cez SMB vo vCenter, ktoré vyžaduje právo zápisu do súborového úložiska záloh.

The Register upozorňuje aj na samostatné bezpečnostné upozornenie k **CVE-2026-126533** so skóre 9.9 v komponente kube-controller-manager a knižnici k8s.io/client-go projektu Kubernetes. Týka sa produktov VMware, ktoré obsahujú Kubernetes, napríklad vSphere Supervisor, vSphere Kubernetes, Data Services Manager, Cloud Foundation a Telco Cloud Platform. Projekt Kubernetes odporúča aktualizovať na opravené verzie a client-go v0.37.4.

## Opravené verzie a dočasné riešenia

Opravy sú dostupné pre ESX 8.0 (ESXi80U3m-25926933), VMware Cloud Foundation a vSphere Foundation 9.1 (ESXi-9.1.2.0-25946735) a 9.0 (ESXi-9.0.2.0200-25953133) a VCF 5.x (5.2.5). Workstation a Fusion 26H1 opravuje verzia 26H2, Remote Console verzia 13.1.2 a vCenter 8.0 verzia 8.0 U3n. vCenter pre VCF 9.1 opravuje verzia 9.1.2.0100, oprava vCenter pre VCF 9.0 ešte nevyšla.

Kde ESX nemožno aktualizovať hneď, vypnutie 3D grafiky môže znížiť riziko CVE-2026-149556. Broadcom upozorňuje, že zmena si vyžaduje reštart hosťovského operačného systému na každom virtuálnom stroji so zapnutou 3D grafikou. Pri chybe vo vCenter Broadcom odporúča obmedziť právo zápisu do úložiska záloh len na účet, ktorým vCenter ukladá zálohy, a na administrátorov, ktorí úložisko spravujú. Podľa The Register samotný VMware označuje načasovanie upozornenia tesne pred sviatkami za „nie optimálne".

## Čo to znamená pre vašu firmu

Chyby umožňujúce únik z VM narúšajú základný sľub virtualizácie, že jedna záťaž sa nedostane k hostiteľovi ani k susedným strojom. V zdieľanom prostredí ESX by útočník, ktorý ovláda jeden hosťovský systém, mohol cez CVE-2026-149556 získať prístup ku všetkým VM na danom hostiteľovi. Latka je vysoko, keďže potrebuje lokálne administrátorské práva v hosťovi, no práve tie ransomvérové skupiny často získavajú ako prvé. Organizácie by mali podľa možnosti ešte pred sviatkami aktualizovať ESX a vCenter, skontrolovať, ktoré VM majú zapnutú 3D grafiku, a na vývojárskych notebookoch aktualizovať Workstation a Fusion a vypnúť nepoužívané zdieľané priečinky.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/four-critical-vmware-flaws-could-enable.html), [The Register](https://www.theregister.com/virtualization/2026/12/18/three-critical-vmware-vulns-allow-attackers-to-execute-code-on-the-host/5317592)
