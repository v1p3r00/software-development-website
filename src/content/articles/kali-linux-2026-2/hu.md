---
title: "Gyorsabban indul virtuális gépen a Kali Linux 2026.2"
description: "A széles körű grafikus firmware elhagyása rövidítette a korai indulást."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Térfigyelő kamerák egy tető szélén"
coverCredit: "Fotó: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-hírek, biztonság, linux, disztribúciók]
date: 2026-06-30 11:45
---

A Kali Linux csapata kiadta a Kali Linux 2026.2-t, a behatolásteszteléshez és biztonsági kutatáshoz használt Debian-alapú disztribúció idei második frissítését. A Help Net Security 2026. június 30-án arról írt, hogy a kiadás gyorsabb virtuális gépes indulást, újabb asztali környezeteket, kilenc új eszközt és a mobil NetHunter platform fejlesztéseit hozza.

## Gyorsabb virtuális gépek

A leggyakorlatibb változás a virtuálisgép-képfájlokat érinti. A Kali eltávolította belőlük a grafikus firmware-t, amelyre a virtuális gépeknek nincs szükségük. Ezzel a kezdeti RAM-lemez, az indításkor betöltött kis rendszer mérete körülbelül 200 MB-ról 60 MB-ra csökkent. A kiadási jegyzék szerint a QEMU-ban az indítási idő nagyjából harmadára esett. Sokan virtuális gépen futtatják a Kalit, nem közvetlenül a hardveren, így ez a felhasználók nagy részét érinti.

## Kernel és asztali környezetek

A Kali 2026.2 a 6.19-es Linux-kernellel érkezik. A 7.0-s kernel a kali-experimental ágban érhető el, de még nem alapértelmezett, mert nem volt kompatibilis a Debian NVIDIA DKMS illesztőprogramjaival.

A GNOME és a KDE Plasma változat GNOME 50-re és KDE Plasma 6.6-ra frissült. Az alapértelmezett asztal továbbra is az Xfce.

## Új eszközök

Kilenc eszköz került a hálózati tárolókba. A Help Net Security közülük többet is megnevezett:

- arsenal-ng, gyors jegyzék és indító behatolásteszt-parancsokhoz.
- legba, gyors, több protokollt kezelő jelszótörő.
- oletools, Microsoft Office-fájlok rosszindulatú makróinak elemzésére.
- shell-gpt, parancssori felület nagy nyelvi modellekhez.
- tailscale, a mesh VPN kliense.

Visszatér a Hydra jelszótörő eszköz grafikus felülete, a hydra-gtk is.

## NetHunter

A Kali NetHunter, az androidos mobil behatolásteszt-platform gyorsabban indul, és EvilTwin fület kap hamis Wi-Fi hozzáférési pont létrehozásához, ami a vezeték nélküli biztonsági tesztek gyakori módszere. A Qualcomm qcacld-3.0 Wi-Fi illesztőprogramjához a csomaginjektálás támogatása a OnePlus 7, a POCO X3 Pro és a Xiaomi Mi A3 készülékekkel indul.

## Egyéb változások

- Az APT az újabb deb822 formátumra vált, a források az /etc/apt/sources.list.d/kali.sources fájlba kerülnek. A meglévő rendszerek egyelőre megtartják a régi fájlt.
- A polkitd és az xrdp frissítése után újraindítás szükséges.
- A szolgáltatások segédszkriptjei mostantól minden csomagban egységesen működnek.
- A Kali megnyitotta első afrikai tükörszerverét Dél-Afrikában.

## Hogyan szerezhető be

Az új képfájlok a Kali weboldaláról tölthetők le. A meglévő telepítések a szokásos apt update és full-upgrade parancsokkal frissíthetők. Mint minden Kali-kiadásnál, az eszközök engedélyezett biztonsági tesztelésre valók, olyan rendszereken, amelyek a felhasználó tulajdonában vannak, vagy amelyek tesztelésére engedélye van.

Erről írt még a [Linuxiac](https://linuxiac.com/kali-linux-2026-2-released-with-gnome-50-kde-plasma-6-6-kernel-6-19/).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/06/30/kali-linux-2026-2-release/), 2026. június 30.
