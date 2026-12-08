---
title: "Vyšiel Linux 7.4-rc6, finálna verzia sa čaká pred Vianocami"
description: "Linus Torvalds vydal šiesty kandidát na vydanie. Stabilné jadro má vyjsť koncom decembra."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, jadro]
date: 2026-12-07 06:15
---

Linus Torvalds 6. decembra vydal Linux 7.4-rc6, šiesteho kandidáta na vydanie ďalšej verzie jadra. Podľa Torvaldsa sa veci začínajú upokojovať. Vydanie je menšie ako rc5, no na šiesteho kandidáta stále nezvyčajne veľké, a ak sa harmonogram dodrží, finálny Linux 7.4 vyjde tesne pred Vianocami.

## Cyklus formovaný chybami, ktoré našla AI

Cyklus 7.4 bol veľký od začiatku. Okno na začleňovanie prinieslo takmer 20 000 commitov oproti zhruba 15 000 v bežnom cykle. Veľká časť práce navyše pochádza z hlásení chýb a opráv nájdených nástrojmi AI. Po rc2 v novembri Torvalds napísal, že veľkú časť toho poháňali rôzne opravy od AI a že to už nebude opakovať, lebo sa to dá brať ako samozrejmosť. Phoronix označil rc5 pre všetku aktivitu AI za ďalšieho obrovského kandidáta.

Sú náznaky, že sa vlna obracia. V novembri správca BPF Alexei Starovoitov uviedol, že jeho subsystém už opravuje chyby rýchlejšie, než prichádzajú nové hlásenia, a Torvalds povedal, že možno sa začína obracať príliv, hoci väčšina ostatných oblastí ešte tak ďaleko nie je.

## Čo rc6 opravuje

Opravy pokrývajú veľkú časť jadra. Medzi ovládačmi je práca na grafike AMD a Intel, platformách MediaTek a ARM, sieťach Ethernet, Wi-Fi a IEEE 802.15.4 a zvukové opravy pre LED stlmenia na HP Pavilion 14, notebooky Lenovo ThinkPad T440 a T450 a výstup SPDIF staršieho MacBooku Pro. Sieťové opravy sa týkajú TCP, MPTCP, IPv6, Netfiltra a IPsec. Opravy dostali Btrfs, XFS, SMB a úložiská NVMe, ako aj správa pamäte, io_uring, KVM, BPF a rámec plánovača sched_ext.

Správca blokovej vrstvy Jens Axboe povedal, že jeho opravy sú trochu väčšie, než by si želal, a dodal, že do uzavretia jadra 7.4 už treba čakať len drobnosti. Balík NVMe pridal výnimky pre SSD Micron 2100 a UMIS AM6B0 a opravy pre viacero ovládačov NVMe.

## Sviatočný harmonogram

Torvalds už plánuje so sviatkami. Napísal, že ďalšie okno na začleňovanie bude veľmi pokojné a že bude zrejme otáľať, lebo bude mať okolo seba rodinu. Správcov požiadal, aby všetko pripravili pred Vianocami, aby si cez sviatky mohli všetci oddýchnuť. Mnohí v komunite tiež čakajú, že 7.4 bude vydaním s dlhodobou podporou, čo zvyšuje tlak, aby sa podarilo.

Prečítajte si [zhrnutie oznámenia na LWN](https://lwn.net/Articles/1111669/). Písal o tom aj [Ubunlog](https://ubunlog.com/linux-7-4-rc6-reduce-su-tamano-pero-sigue-siendo-una-version-candidata-muy-grande/).

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-7.4-rc6), 7. decembra 2026
