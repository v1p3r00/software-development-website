---
title: "Teljes gyártásban az AMD EPYC 9006 SP8 szerverprocesszorai, akár 128 Zen 6 maggal"
description: "Az AMD már gyártja az SP8 foglalatú EPYC 9006 chipeket. A partnerek szerverei 2027 első felében érkeznek, a processzorok listaára 700 dollártól indul."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Processzormodul hőelosztóval"
coverCredit: "Fotó: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-hírek, hardware, servers]
date: 2026-12-23 07:16
image: /articles/amd-epyc-9006-sp8-production/share-hu.jpg
---

Megkezdődött az SP8 foglalatú EPYC 9006 processzorok teljes gyártása, erősítette meg az AMD egy blogbejegyzésben, amelyről a Wccftech december 21-én írt. A legfeljebb 128 Zen 6 magos chipek átlagos vállalati szerverekbe és edge rendszerekbe készülnek. Az AMD partnereinek szerverei 2027 első felében jelennek meg.

## Miben más az SP8, mint az SP7

A Venice kódnevű EPYC 9006 család 2026 júliusában mutatkozott be, és kétféle foglalatot használ. Az SP7 a legnagyobb rendszereké, legfeljebb 256 maggal, 16 memóriacsatornával és akár 600 wattos processzorokkal. Az SP8 a kisebb platform:

- legfeljebb 128 mag és 256 szál
- nyolc DDR5 memóriacsatorna
- 130 és 400 watt közötti fogyasztás
- egyprocesszoros szerverben legfeljebb 128, kétprocesszorosban legfeljebb 192 PCIe Gen 6 sáv

Kétféle chip készül. A kompakt Zen 6c magokra épülő változat éri el a 128 magot, a hagyományos Zen 6 magos legfeljebb 96 magot kap.

A memória sávszélessége szokásos RDIMM modulokkal 512 GB/s, a gyorsabb MRDIMM-ekkel 819 GB/s. Ez nagyjából a fele annak, amit az SP7 tud.

## Mit állít az AMD

Az AMD becslése szerint egy két EPYC 9746 processzoros szerver egy dollárra vetítve akár 50 százalékkal nagyobb teljesítményt ad, mint egy két Intel Xeon 6980P-re épülő gép. Ezt a becslést független teszt még nem igazolta.

A cég azt is ajánlja, hogy a kétprocesszoros szervereket egyprocesszorosra cseréld. Ezzel csökkenhet a processzoronként fizetendő szoftverlicencek díja, valamint az áram, a hűtés és a karbantartás költsége.

## Árak és modellek

A StorageReview szeptemberben közölte az AMD árlistáját. Ebben 22 SP8-as modell szerepel, a darabárak 1000 darabos rendelésre vonatkoznak:

- EPYC 9016, 8 mag: 700 dollár
- EPYC 9116, 16 mag: 1200 dollár
- EPYC 9356P, 32 mag, egyprocesszoros szerverbe: 2795 dollár
- EPYC 9536P, 64 mag, egyprocesszoros szerverbe: 6595 dollár
- EPYC 9746, 128 mag: 11 679 dollár

A P betűs modellek csak egyprocesszoros szerverben működnek, és olcsóbbak a hasonló, P nélküli változatoknál. A 32 magos EPYC 9356 ára 3789 dollár, majdnem 1000 dollárral több, mint a 9356P-é. Az AMD szerint a lista még változhat.

## Mi következik

A StorageReview szerint a Giga Computing 2027 márciusára várja az SP8-as rendszereit. Az AMD jövőre két további EPYC-változat gyártását is elindítja. Az egyik a 9006X, amely kiegészítő 3D V-Cache memóriát kap, a másik a Verano kódnevű 9006 LP.

## Mit jelent ez a vállalkozásodnak

Ha 2027-ben szervert vennél, és a mostani géped még kibírja, kérdezd meg a szállítódat, mikor lesznek SP8-as modellek, és mennyibe kerül egy teljes gép. A processzor csak a számla egy része. A memória az elmúlt másfél évben sokat drágult, ezért a teljes összeállításra kérj árat.

Nézd meg azt is, hogyan licencelik a szoftvereidet. Van, amelyik processzoronként, és van, amelyik magonként számláz. Magonkénti licencnél egy 128 magos chip többe kerülhet a szoftver oldalán, mint amennyit a hardveren megtakarítasz. Sok kisebb cégnek egy 16 vagy 32 magos modell is elég.

Források: [Wccftech](https://wccftech.com/amd-epyc-9006-sp8-server-cpus-enter-full-production-128-zen-6-cores-mainstream/), [StorageReview](https://www.storagereview.com/news/amd-posts-the-full-epyc-9006-sku-list-31-venice-parts-from-700-to-14904-across-sp7-and-sp8)
