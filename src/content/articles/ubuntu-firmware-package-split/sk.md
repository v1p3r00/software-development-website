---
title: "Ubuntu 26.04 delí 600 MB balík firmvéru na 17 častí"
description: "Balíky podľa výrobcov zmenšia aktualizácie."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-02-16 02:45
---

Ubuntu 26.04 LTS rozdelí obrovský balík linux-firmware na 17 menších balíkov podľa skupín výrobcov hardvéru, aby sa pri aktualizáciách firmvéru sťahovalo len to, čo sa zmenilo. OMG! Ubuntu o zmene informoval 16. februára 2026. Rozdelenie sa už dostalo do archívu resolute, z ktorého sa vydanie zostavuje.

## Prečo balík narástol

Balík linux-firmware obsahuje binárny firmvér, ktorý mnohé zariadenia od Wi-Fi kariet po grafické čipy potrebujú na fungovanie v Linuxe. Na stiahnutie narástol na viac ako 500 MB, v Ubuntu 25.10 na viac ako 600 MB, a po inštalácii môže zaberať asi 1 GB. Keďže išlo o jeden balík, aj malá zmena, napríklad oprava preklepu vo firmvéri pre bezdrôtové karty Intel, znamenala, že každý používateľ Ubuntu musel znovu stiahnuť celý balík.

## Nové balíky

Nových 17 balíkov:

- linux-firmware-amd-graphics, -intel-graphics, -nvidia-graphics a -qualcomm-graphics,
- linux-firmware-intel-wireless, -broadcom-wireless, -marvell-wireless a -qualcomm-wireless,
- linux-firmware-intel-misc, -qualcomm-misc a -misc,
- linux-firmware-mediatek a -realtek,
- linux-firmware-mellanox-spectrum, -netronome, -qlogic a -marvell-prestera.

Posledná skupina pokrýva špecializovaný hardvér, napríklad sieťové karty Mellanox a Netronome, ktoré sa používajú najmä vo firemných dátových centrách. Väčšina podbalíkov zostáva predvolene nainštalovaná a linux-firmware zostáva ako metabalík, ktorý nainštaluje všetky. Výhoda sa prejaví pri aktualizáciách, pretože sa stiahnu len balíky, v ktorých sa firmvér zmenil.

## Menšia záťaž aj pre servery

Zmena uzatvára chybu na Launchpade nahlásenú v roku 2022. Juerg Haefliger z tímu Canonicalu upozornil aj na problém s bezpečnostnými aktualizáciami: bezpečnostné opravy firmvéru predtým prichádzali do repozitára -security, ktorý nie je zrkadlený na mnohých serveroch, takže pri veľkých aktualizáciách sa celý svet naraz pripájal k jedinému serveru. Menšie cielené balíky túto záťaž znižujú.

## Kedy príde

Ak sa neobjavia vážne problémy, rozdelenie bude súčasťou Ubuntu 26.04 LTS pri jeho vydaní v apríli 2026. Používatelia nemusia nič robiť, pretože vďaka metabalíku existujúce inštalácie fungujú ďalej. Kto chce štíhlejší systém, napríklad správcovia serverov, môže odstrániť balíky firmvéru pre hardvér, ktorý nemá.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/ubuntu-26-04-firmware-split), 16. februára 2026
