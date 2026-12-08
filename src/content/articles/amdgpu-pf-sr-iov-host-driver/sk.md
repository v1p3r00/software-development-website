---
title: "AMD poslal 34 linuxových patchov pre SR-IOV na GPU"
description: "Návrh umožní AMDGPU ovládať fyzickú funkciu a spravovať virtuálne GPU."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, jadro, hardvér]
date: 2026-12-04 23:45
---

AMD zverejnil sériu 34 záplat, ktoré pridávajú podporu hostiteľa SR-IOV do linuxového ovládača jadra AMDGPU, čo je krok k rozdeleniu jedného fyzického GPU na viac virtuálnych GPU pod Linuxom. Séria pochádza od Emily Deng z AMD, je označená ako žiadosť o pripomienky a Phoronix o nej informoval 4. decembra 2026 v článku s podpisom Michael Larabel. Sprievodný list to zhŕňa jednou vetou: žiadosť pridáva do ovládača amdgpu režim hostiteľa SR-IOV PF.

## Čo robí SR-IOV

SR-IOV, teda single root I/O virtualisation, umožňuje, aby sa jedno zariadenie PCI Express javilo ako viacero zariadení. Hostiteľ ovláda fyzickú funkciu, PF. Z nej môže vytvárať virtuálne funkcie, VF, a každú prideliť virtuálnemu stroju alebo kontajneru. Každý hosť potom vidí niečo, čo vyzerá ako vlastné GPU, a môže načítať bežný ovládač, zatiaľ čo hardvér medzi nimi delí svoje prostriedky.

To je dôležité pre poskytovateľov cloudu a infraštruktúru virtuálnych desktopov, kde mnoho používateľov zdieľa drahé GPU, aj pre spúšťanie úloh AI a grafiky v oddelených, izolovaných prostrediach.

## Čo záplaty pridávajú

Séria pridáva novú riadiacu vrstvu v strome jadra pod `drivers/gpu/drm/amd/sriov/`, postavenú na existujúcom životnom cykle zariadenia PF v ovládači amdgpu. Záplata s dokumentáciou opisuje nový plánovač PF, ktorý delí čas GPU medzi virtuálne funkcie.

Súčasný cieľ overenia je skromný. Záplaty boli otestované spustením jednej VF na skutočnom hardvéri: vytvorí sa jedna virtuálna funkcia, ovládač amdgpu v hosťovi sa načíta a znova načíta a v hosťovi beží úloha.

## Viazané na ďalšiu generáciu GPU

Práca zrejme súvisí s pripravovanou grafikou AMD GFX13, ktorá je pravdepodobne RDNA5. Jedna záplata pridáva poskytovateľa virtualizácie GPU pre GC 13.0.1 a pre tento back end je zatiaľ povolená len GFX 13.0.1.

Zatiaľ nič nenaznačuje, či SR-IOV dostanú aj spotrebiteľské karty Radeon. Phoronix uvádza, že podpora môže byť obmedzená na firemné alebo profesionálne produkty s GFX13. Virtualizácia GPU na spotrebiteľských kartách je dlhodobou požiadavkou ľudí s domácimi laboratóriami a tých, ktorí chcú jednu grafickú kartu zdieľať medzi linuxovým hostiteľom a virtuálnym strojom s Windows na hranie.

## Ďalšie kroky

Ako žiadosť o pripomienky má séria spustiť kontrolu v mailing listoch jadra, nie byť zlúčená v súčasnej podobe. Pravdepodobne sa ešte zmení, kým sa dostane do niektorej budúcej verzie jadra, čo sa môže zhodovať s príchodom prvého hardvéru s GFX13.

Zdroj: [Phoronix](https://www.phoronix.com/news/AMDGPU-PF-SR-IOV-Host-Driver), 4. decembra 2026
