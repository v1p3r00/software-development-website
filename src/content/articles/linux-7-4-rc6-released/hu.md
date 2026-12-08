---
title: "Megjelent a Linux 7.4-rc6, a végleges kiadás karácsony előtt várható"
description: "Linus Torvalds kiadta a hatodik kiadásjelöltet. A stabil kernel december végére várható."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, kernel]
date: 2026-12-07 06:15
---

Linus Torvalds december 6-án kiadta a Linux 7.4-rc6-ot, a következő kernelverzió hatodik kiadásjelöltjét. Torvalds szerint a dolgok kezdenek lecsendesedni. A kiadás kisebb, mint az rc5, de egy hatodik jelölthöz képest még mindig szokatlanul nagy, és ha tartható az ütemterv, a végleges Linux 7.4 közvetlenül karácsony előtt jelenik meg.

## Az MI által talált hibák formálta ciklus

A 7.4-es ciklus kezdettől nagy volt. Az összefésülési ablakban közel 20 000 commit érkezett, szemben a szokásos nagyjából 15 000-rel. A többletmunka nagy része MI-eszközökkel talált hibajelentésekből és javításokból származik. A novemberi rc2 után Torvalds azt írta, hogy ennek nagy részét különféle MI-javítások hajtották, és ezt már nem fogja ismételgetni, mert magától értetődőnek vehető. A Phoronix az rc5-öt az MI-aktivitás miatt újabb hatalmas kiadásjelöltnek nevezte.

Vannak jelei, hogy a hullám fordul. Novemberben Alexei Starovoitov, a BPF karbantartója jelezte, hogy az alrendszer már gyorsabban javítja a hibákat, mint ahogy az új jelentések érkeznek, Torvalds pedig azt mondta, talán kezd fordulni a dagály, bár a legtöbb más terület még nem jutott el idáig.

## Mit javít az rc6

A javítások a kernel nagy részét érintik. A meghajtók között van munka az AMD és az Intel grafikáján, a MediaTek és ARM platformokon, az Ethernet, a wifi és az IEEE 802.15.4 hálózatokon, valamint hangjavítások egy HP Pavilion 14 némítás-LED-jéhez, a Lenovo ThinkPad T440 és T450 laptopokhoz és egy régebbi MacBook Pro SPDIF-kimenetéhez. A hálózati javítások a TCP-t, az MPTCP-t, az IPv6-ot, a Netfiltert és az IPsecet érintik. Javítást kapott a Btrfs, az XFS, az SMB és az NVMe tárolás, a memóriakezelés, az io_uring, a KVM, a BPF és a sched_ext ütemezőkeretrendszer is.

Jens Axboe, a blokkréteg karbantartója szerint a javításai kicsit nagyobbak lettek, mint szerette volna, és hozzátette, hogy a 7.4-es kernel lezárásáig már csak apróságok várhatók. Az NVMe-csomag a Micron 2100 és a UMIS AM6B0 SSD-khez adott külön kezelést, és több NVMe-meghajtót javított.

## Ünnepi menetrend

Torvalds már az ünnepekhez igazította a terveit. Azt írta, hogy a következő összefésülési ablak nagyon ráérős lesz, és várhatóan húzni fogja az időt, mert család lesz körülötte. Arra kérte a karbantartókat, hogy mindent karácsony előtt készítsenek elő, hogy az ünnepek alatt mindenki nyugodtan pihenhessen. A közösségben sokan arra számítanak, hogy a 7.4 hosszú távú támogatású kiadás lesz, ami növeli a nyomást, hogy jól sikerüljön.

Olvassa el az [LWN összefoglalóját a bejelentésről](https://lwn.net/Articles/1111669/). Erről írt még az [Ubunlog](https://ubunlog.com/linux-7-4-rc6-reduce-su-tamano-pero-sigue-siendo-una-version-candidata-muy-grande/).

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-7.4-rc6), 2026. december 7.
