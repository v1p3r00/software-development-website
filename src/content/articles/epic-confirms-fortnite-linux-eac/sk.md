---
title: "Epic potvrdil, že Fortnite príde na Linux"
description: "Prerobený Easy Anti-Cheat v2 vyžaduje podpísané jadro a TPM 2.0."
cover: "/images/library/lib-gaming-controller/cover.webp"
coverAlt: "Čierny bezdrôtový herný ovládač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Xbox-360-Controller-Black.jpg"
tags: [it-správy, hry, linux]
date: 2026-10-23 02:15
---

Epic Games potvrdil, že Fortnite príde na Linux. Firma to oznámila v [správe](https://store.epicgames.com/news/epic-games-launcher-preview) o ukážkovej verzii nového Epic Games Launcher, ktorý už beží aj na Linuxe. Dátum vydania Epic neuviedol. OMG! Ubuntu o tom informoval 22. októbra 2026.

## Prekážkou bol anticheat

Fortnite patrí dlho medzi najžiadanejšie hry pre Linux a Steam Deck. Hlavnou prekážkou bola ochrana proti podvádzaniu. Vlastný systém Epicu Easy Anti-Cheat podporuje Linux a Proton už roky, no Epic ho pre Fortnite nikdy nezapol s odôvodnením, že na Linuxe je podvádzanie príliš ťažké kontrolovať.

Spolu s launcherom Epic predstavil [Easy Anti-Cheat v2 pre Linux](https://onlineservices.epicgames.com/news/introducing-easy-anti-cheat-linux-v2), ktorý bude Fortnite vyžadovať. Kladie na systém prísne podmienky:

- jadro podpísané známym kľúčom, čo jadro Ubuntu spĺňa
- moduly jadra, napríklad ovládače Nvidia, podpísané dôveryhodnou stranou
- zapnutý Secure Boot
- IOMMU povolené v BIOS
- čip TPM 2.0
- načítané bezpečnostné moduly jadra BPF LSM
- vypnutý kexec

Epic navrhuje, aby si hráči ponechali samostatnú položku zavádzača s týmito nastaveniami a spúšťali ju len na hranie chránených hier. Firma podľa vlastných slov kontaktuje linuxové distribúcie ohľadom podpory týchto požiadaviek.

## Natívne alebo cez Proton?

Epic nepovedal, či Fortnite pobeží natívne alebo cez Proton, vrstvu kompatibility, ktorá spúšťa hry pre Windows na Linuxe. Kotaku predpokladá Proton, Epic to však nepotvrdil.

## Zatiaľ nie na Steam Decku

Steam Deck v súčasnosti požadované bezpečnostné funkcie nepodporuje. Podľa OMG! Ubuntu na tom Epic pracuje s Valve, harmonogram však neexistuje.

## Ukážka launchera

Nový launcher je dostupný ako AppImage pre Ubuntu 22.04 LTS alebo novšie. Funkcií má málo, nákupný košík však obsahuje. Niektorí používatelia Linuxu hlásia problémy, napríklad nemožnosť stiahnuť Unreal Engine priamo z launchera, a launcher ostro kritizovali aj weby ako Techdirt a Kotaku.

## Čo to znamená

Požiadavky ďaleko presahujú to, čo dnes používa väčšina hráčov na Linuxe. Mnohí vypínajú Secure Boot, aby si mohli nainštalovať ovládače Nvidia alebo vlastné jadro. Fortnite na Linuxe preto bude najlepšie fungovať na hlavných distribúciách s podpísanými jadrami a ovládačmi a cenou za to môže byť nastavenie podobné dualbootu.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/epic-confirm-fortnite-linux), 23. októbra 2026
