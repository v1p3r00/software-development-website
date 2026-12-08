---
title: "Linux 7.4-rc6 prináša obchádzku pre SSD Micron 2100 a UMIS"
description: "Kandidát obsahuje veľa opráv NVMe vrátane diskov Micron 2100 a UMIS AM6B0."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, jadro, hardvér]
date: 2026-12-06 14:45
---

Linux 7.4-rc6 prináša sériu opráv úložísk NVMe vrátane obchádzok pre dva problémové disky SSD, Micron 2100AI/AT a UMIS AM6B0. Opravy prišli cez pull request NVMe, ktorý správca Keith Busch poslal 3. decembra, a boli zlúčené do šiesteho kandidáta na vydanie, napísal Phoronix 6. decembra.

## Disk, ktorý zamrazí systém

Vážnejší prípad je UMIS AM6B0. Podľa úpravy od Luka Mackena disk pristupuje k pamäti za koncom zoznamu PRP, ktorý úplne vyplní 256-bajtový blok. Zoznamy PRP sú tabuľky v pamäti, ktoré disku hovoria, kam zapisovať alebo odkiaľ čítať. Keď je taký blok posledný na svojej stránke pamäte, zablúdený prístup disku dopadne na ďalšiu stránku. Ak tá nie je namapovaná, IOMMU nezaznamená žiadnu chybu a systém jednoducho zamrzne. Chybu nahlásili na ThinkPade T14s Gen 7, kde sa zamrznutie prejavilo ako varovania RCU stall v logu jadra.

Oprava pridáva novú výnimku NVME_QUIRK_DMAPOOL_ALIGN_512, ktorú jadro použije len pre tento disk. Takéto výnimky umožňujú Linuxu obísť chyby firmvéru konkrétnych zariadení bez zmeny správania pre všetkých ostatných.

## Disky Micron

Druhú výnimku, NVME_QUIRK_APST_BUF_512, poslal Bean Huo pre disky Micron 2100AI a 2100AT. Jej názov odkazuje na APST, automatické prechody medzi stavmi napájania, ktorými disky NVMe šetria energiu pri nečinnosti. Pull request obe zmeny zhŕňa ako výnimky PCIe pre Micron 2100AI/AT a UMIS AM6B0.

## Viac než výnimky

Pull request NVMe sa dotkol 23 súborov. Martin George poslal štyri opravy pre fabrics, ktoré chránia nastavenia opätovného pripojenia a časových limitov pred pretečením. Najväčšiu skupinu prispel Guixin Liu, jedenásť commitov pre kód NVMe target, ovládač FC target a multipath. Qiliang Yuan opravil aktiváciu ciest v multipath a nastavenie oneskoreného odstránenia.

Správca blokovej vrstvy Jens Axboe uviedol, že jeho opravy pre rc6 sú o niečo väčšie, než by si želal, a dodal, že do uzavretia jadra 7.4 už prídu len drobnosti. Finálny Linux 7.4 sa čaká pred Vianocami. Takéto opravy sa zvyčajne prenášajú aj do stabilných jadier, takže majitelia dotknutých diskov ich dostanú aj v aktualizáciách jadra svojej distribúcie.

Pull request je na [konferencii linux-nvme](https://lists.infradead.org/pipermail/linux-nvme/2026-December/069002.html) a úprava pre UMIS je [tu](https://lists.infradead.org/pipermail/linux-nvme/2026-December/068919.html).

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-7.4-rc6-NVMe-Fixes), 6. decembra 2026
