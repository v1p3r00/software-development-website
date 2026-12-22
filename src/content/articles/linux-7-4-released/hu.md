---
title: "Megjelent a Linux 7.4: alapból bekapcsolva az AMD HDMI 2.1, és jön a Switch 2 kontrollerek támogatása"
description: "2026 utolsó kernele alapértelmezetten engedélyezi a HDMI 2.1-et az AMD kártyákon, kezeli a Switch 2 kontrollereit, és gyorsít a Btrfs-en és az ütemezőn."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, amd, gaming]
date: 2026-12-22 07:42
image: /articles/linux-7-4-released/share-hu.jpg
---

Linus Torvalds december 20-án kiadta a Linux 7.4-et, 2026 utolsó kernelverzióját. Az asztali felhasználók leginkább azt fogják észrevenni, hogy az AMD videokártyákon mostantól alapból be van kapcsolva a HDMI 2.1 támogatása. A kiadás új kontrollerekhez, kézikonzolokhoz és laptopokhoz is hoz meghajtókat, és a fájlrendszerektől a processzorütemezőig több helyen gyorsít.

A GamingOnLinux által idézett bejelentésben Torvalds úgy fogalmaz, hogy „elég nagy utolsó hét” zárt le egy nagy kiadást. Az utolsó hét változásainak többsége a hálózatkezelést és a GPU-meghajtókat érintette, de a KVM virtualizációhoz is érkeztek kései javítások.

## HDMI 2.1 kerülőutak nélkül

A HDMI 2.1-gyel az AMD kártyák 4K felbontásban, 120 Hz-en tudják meghajtani a kompatibilis kijelzőket. A GamingOnLinux szerint a HDMI-n keresztüli változó képfrissítés, a FreeSync és az automatikus alacsony késleltetésű mód (ALLM) is bekerült.

A lap néhány olvasója jelezte, hogy évek óta 4K-ban és 120 Hz-en használja a gépét. Mások szerint ehhez eddig csökkentett színinformáció, külön javítócsomag vagy DisplayPort-HDMI átalakító kellett. A lap tulajdonosa, Liam Squires-Hand a hosszú várakozást azzal magyarázza, hogy a HDMI Forum nem hagyta jóvá a nyílt forráskódú megvalósítást.

## Kontrollerek, kézikonzolok és VR

- **Nintendo Switch 2:** működik a Joy-Con 2, a Pro Controller és a GameCube kontroller, egyelőre csak USB-n. A munkát a Valve finanszírozta.
- **Steam Frame:** a Valve VR-szemüvege kezdeti támogatást kap, Wi-Fi 7-tel, Bluetooth-szal és tárhelykezeléssel.
- **Kézikonzolok:** energiakezelés érkezik a ROG Xbox Ally X-hez, töltésvezérlés az AYANEO 2S-hez és a OneXPlayer Apexhez, és a rendszer már a OneXPlayer 3-at is támogatja.
- **Kiegészítők:** új meghajtó mutatja több Pulsar gamer egér töltöttségét és töltési állapotát.

## Teljesítmény és új chipek

Az AMD PerfOpt automatikusan bekapcsol a támogatott integrált Radeon grafikákon, ahol olcsóbbá teszi a rendszermemória elérését. Az ütemező egyik javítása azt a hibát szünteti meg, amikor egy feladat a lassabb Ryzen magokon ragadt, miközben a gyorsabbak tétlenül álltak. A Btrfs gyorsabban klónoz fájlokat, az Ext4 pedig választható gyorsítást kap a nagy írásokhoz.

A Phoronix saját összevetésében a hosszú támogatású 5.10-es kernel és a 7.4 között mértani átlagban 24 százalék a javulás, 83 százaléknyi processzorfogyasztás mellett. Az új verzió az AMD Zen 6 processzoraira is készül, és korai támogatást tartalmaz az Apple M4 és A18 Pro chipjeihez.

## Mit jelent ez neked

A gördülő kiadású disztribúciók általában heteken belül hozzák az új kernelt, mások egy régebbi sorozaton maradnak, és abba emelik át a javításokat. Ha AMD kártyát használsz tévére kötve, erre a verzióra érdemes várnod. Ha évekig támogatott kernel kell, tudd, hogy a 2026-os hosszú támogatású verziót hivatalosan még nem nevezték meg. A Phoronix emlékeztet rá, hogy Greg Kroah-Hartman korábban a 7.3-at tartotta valószínűnek.

A Linux 7.5 beolvasztási időszaka az ünnepek alatt zajlik, és Torvaldsnál már nagyjából száz beolvasztási kérés várakozott.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-7.4-Released), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/linux-kernel-7-4-is-out-now-with-amd-hdmi-2-1-enabled-by-default-and-more-gaming-handheld-improvements/)
