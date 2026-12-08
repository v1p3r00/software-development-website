---
title: "Két, az eMudhrát hitelesítő gyökértanúsítványt távolított el az Ubuntu"
description: "A ca-certificates frissítés a php2shell hiba javításával együtt érkezett."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, biztonság]
date: 2026-10-22 01:45
---

A Canonical biztonsági frissítéseket adott ki az Ubuntuhoz, amelyek javítják a PHP php2shell sebezhetőségeit, és eltávolítanak két gyökértanúsítványt, amelyek a feltört eMudhra tanúsítványkiadóhoz kötődnek. Az OMG! Ubuntu 2026. október 21-én számolt be a javításokról, a Canonical pedig [blogbejegyzésben](https://ubuntu.com//blog/emudhra-ca-compromise-fixes-available) magyarázta el a tanúsítványváltozást.

## php2shell

A php2shell két sebezhetőség, a CVE-2026-109618 és a CVE-2026-109619 neve. Ezekkel egy támadó a hálózaton keresztül, bejelentkezés nélkül futtathatott kódot bármely PHP-alkalmazáson keresztül. CVSS 4.0 pontszámuk 10-ből 9,2, ez kritikusnak számít. A PHP a web nagy részét működteti, a W3Techs számítása szerint a weboldalak nagyjából 70%-át, és a Cloudflare szerint támadásokat láttak a hibák ellen. Több oldal, köztük a SuperTuxKart projekt, óvatosságból lekapcsolta szervereit.

Az asztali Ubuntu rendszereket ez közvetlenül nem érinti, mert a PHP alapból nincs telepítve. Minden olyan Ubuntu-verzió érintett, amely PHP 5-öt vagy újabbat tartalmaz. A javítás minden támogatott kiadásra elérhető az Ubuntu 14.04 LTS-től a 26.04 LTS-ig, valamint az Ubuntu 26.10-re. A 14.04, 16.04 és 18.04 LTS esetén Ubuntu Pro kell hozzá.

## Az eMudhra tanúsítványai

Az eMudhra indiai tanúsítványkiadó, vagyis olyan cég, amely a weboldalak személyazonosságát igazoló tanúsítványokat bocsát ki. Az OMG! Ubuntu kulcskompromittálódásról ír a cégnél. Egy ellopott kulccsal a támadók hamis biztonsági tanúsítványokat készíthetnek weboldalakhoz, és valódi szervereknek adhatják ki magukat. A Google, az Apple és a Mozilla október 17-én letiltotta az érintett tanúsítványokat.

Az Ubuntu `ca-certificates` csomagja, a rendszerszintű megbízható gyökértanúsítványok listája, most elhagy két gyökértanúsítványt, amelyek az eMudhra mögött álltak. Ez az olyan eszközöknél fontos, mint a `curl` és a `wget`, amelyek saját lista helyett a rendszerére hagyatkoznak. A Firefoxnak és a Chrome-nak külön tanúsítványtára van, ezek saját javítást kaptak.

## Hogyan frissítsünk

- asztali gépen nyissuk meg a Szoftverfrissítőt, és telepítsük az elérhető frissítéseket
- szervereken futtassuk a `sudo apt update && sudo apt upgrade` parancsot
- ha teljes újraindítás nem lehetséges, indítsunk újra minden PHP-t használó programot és szolgáltatást

A PHP nélküli rendszerek nem kapják meg a PHP-frissítést, de a `ca-certificates` minden Ubuntu rendszeren telepítve van, így a tanúsítványjavítást megkapják.

## Miért fontos

Mindkét probléma alapvető infrastruktúrát érint. Egy távoli kódfuttatási hiba a PHP-ban sok webszervert veszélyeztet, egy feltört tanúsítványkiadó pedig a titkosított kapcsolatok mögötti bizalmat ássa alá. A rendszergazdáknak az a legbiztonságosabb, ha mindkét frissítést gyorsan telepítik, és ellenőrzik, hogy a PHP-szolgáltatások újraindultak.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ubuntu-php2shell-emudhra-security-fixes), 2026. október 22.
