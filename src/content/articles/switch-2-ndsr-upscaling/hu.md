---
title: "Adatbányász fedezte fel az NDSR-t, a Nintendo saját neurális felskálázóját, amely a DLSS mellett dolgozik a Switch 2-n"
description: "OatmealDome szerint az NDSR a Switch 2 Tensor magjain fut, és a Xenoblade-ben az utolsó lépést végzi 4K-ra, csökkentve az NVIDIA DLSS terhét."
cover: "/images/library/lib-gaming-handheld/cover.webp"
coverAlt: "Nagy kijelzős kézi játékkonzol"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:PlayStation-Vita-1101-FL.jpg"
tags: [it-hírek, játék, nintendo]
date: 2026-12-10 07:14
---

A Nintendo saját, mesterséges intelligenciára épülő felskálázót készített a Switch 2-höz, és egyes saját játékai már az NVIDIA DLSS mellett használják. Az NDSR nevű technológiát OatmealDome, a Switch és Switch 2 szoftverek ismert adatbányásza dokumentálta egy blogbejegyzésben, amelyről a Wccftech december 9-én számolt be. A leírás szerint az NDSR segít abban, hogy például a Xenoblade Chronicles 3: Nintendo Switch 2 Edition 4K-s képet adjon ki, miközben a nehezebb DLSS-munka alacsonyabb felbontáson zajlik.

## Mit csinál az NDSR

OatmealDome egyértelműen fogalmaz: "NDSR is a neural network-based spatial upscaler built for the Switch 2.", vagyis az NDSR a Switch 2-höz készült, neurális hálóra épülő térbeli felskálázó. Két lépésben dolgozik. Először SMAA élsimítást alkalmaz, majd egy neurális háló rögzített szorzóval, például 1,5-szeresre vagy kétszeresre nagyítja a képet. A bejegyzés szerint a neurális hálót a Switch 2 GPU-jában található Tensor magok gyorsítják, vagyis ugyanaz a hardveregység, amely a DLSS-t is futtatja.

A térbeli jelző lényeges. Az NDSR csak az aktuális képkockát nézi, nem használ mozgásvektorokat vagy korábbi képkockák adatait. Ez más kategória, mint a DLSS, amely időbeli technika, és több képkockából építi újra a részleteket. A Wccftech az NDSR-t inkább az AMD FSR 1-hez és más egyképkockás felskálázókhoz hasonlítja. Így nem a DLSS vetélytársa, hanem a kiegészítője.

Az adatbányászat három változatot talált. Az alapváltozatnál a kimenetnek pontosan a bemenet és a háló szorzójának szorzatának kell lennie, így egy 1440p-s kép az 1,5-szörös hálóval 4K lesz. A VR jelölésű változat, amelynek a bejegyzés szerint semmi köze a virtuális valósághoz, eltérő méreteket is enged, és a különbséget bilineáris skálázással hidalja át, opcionális élesítéssel és ditheringgel. A VR Light változat egy képet és egy célfelbontást kap, majd a valós aránynál nem kisebb legkisebb hálót választja. Egy 900p-ről 1440p-re történő, nagyjából 1,6-szoros feladathoz az 1,714-szeres hálót használja, majd a képet a célmérethez igazítja.

## Mely játékok használják

A leírás szerint a Mario Kart World használta az NDSR-t, de csak fotó módban. A Xenoblade Chronicles 3: Nintendo Switch 2 Edition a DLSS-sel együtt alkalmazza, a The Legend of Zelda: Ocarina of Time remake pedig a VR Light változatot használja.

A Xenoblade példája jól mutatja a logikát. A Wccftech a Digital Foundryra hivatkozva megjegyzi, hogy a játék dokkolva 720p-s, kézi módban 468p-s alapfelbontással renderel. Ha a DLSS-nek ilyen alacsony felbontásból kellene egészen 4K-ig újraépítenie a képet, az egy hordozható chipen drága lenne. Ehelyett a DLSS mérsékelt felbontáson végzi az időbeli rekonstrukciót, az utolsó, olcsóbb ugrást 4K-ra pedig az NDSR intézi. A Wccftech szerint ez segít a Nintendo saját játékainak abban, hogy dokkolt módban 4K-t és 60 képkocka per másodpercet célozzanak.

Mindez illeszkedik a konzol felskálázásáról szóló korábbi eredményekhez. A Tom's Hardware 2025 októberében számolt be a Digital Foundry megállapításáról, amely szerint a Switch 2 a DLSS két formáját használja: egy teljesebb, CNN-alapú modellt legfeljebb 1080p-s kimenettel, és egy "DLSS Light" változatot az 1080p feletti felbontásokhoz, nagyjából feleakkora képkockaidő-költséggel. Az NDSR ehhez a készlethez egy harmadik, a Nintendo által készített eszközt ad.

A Wccftech szerint a saját felskálázó azt is biztosítja a Nintendónak, hogy egy jövőbeli konzol akkor is támaszkodhasson rá, ha nem NVIDIA-hardverre épül. Ez a lap értelmezése, nem a Nintendo nyilatkozata.

## Mit jelent ez neked

Ha Switch 2-d van, az NDSR az egyik oka annak, hogy egyes Nintendo-játékok élesebbnek tűnnek 4K-s tévén, mint amit a belső felbontásuk alapján várnál. Az is érthetőbbé válik, miért eltérő a képminőség a játékok között: mindegyik másként kombinálhatja a DLSS-t, az NDSR-t és más módszereket. Mivel az NDSR egyetlen képkockán, mozgásadatok nélkül dolgozik, csak élesíteni és nagyítani tudja azt, amit az előző lépés előállított. A finom részleteknek továbbra is a DLSS-ből vagy a játék saját renderelőjéből kell származniuk.

Forrás: [Wccftech](https://wccftech.com/nvidia-dlss-nintendo-switch-2-ndsr-upscaling-4k-60-fps/), [Tom's Hardware](https://www.tomshardware.com/video-games/nintendo/nintendo-switch-2-supports-two-different-types-of-nvidia-dlss-a-second-light-version-for-upscaling-beyond-1080p-along-with-the-standard-pc-like-cnn-model)
