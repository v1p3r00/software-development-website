---
title: "Megjelent a systemd 263: először van benne Rust kód, konténerkonzol-közvetítő és gyorsabb napló"
description: "A stabil systemd 263 engedi az új, Rust nyelvű leaf programokat, hozza a systemd-ptybrokerd és systemd-manifest eszközt, a nagy naplókat 1,7-szer gyorsabban olvassa."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, nyílt forráskód, systemd]
date: 2026-12-19 07:34
image: /articles/systemd-263-released/share-hu.jpg
---

A systemd projekt 2026. december 17-én stabil kiadásként tette közzé a Linux init- és szolgáltatáskezelő 263-as verzióját. Ez az első systemd-kiadás, amely Rust nyelven írt programokat is megenged, a központi könyvtár azonban továbbra is C nyelvű marad, írja a Phoronix. A kiadás a 2027-re tervezett Linux-disztribúciók alapjául szolgálhat.

## Óvatos Rust-belépő

A Rust programok támogatása az első kiadásjelöltbe, a 263-rc1-be került be november 27-én. A Phoronix szerint Rust kód most a systemd úgynevezett leaf komponenseiben van, a központi könyvtárban nincs. A kitűzött cél az, hogy az új fejlesztések Rustban készülhessenek, nem pedig az, hogy a meglévő C kódot öncélúan átírják.

A PBX Science szerint az első Rust komponens a systemd-keyring-setup, egy kísérleti szolgáltatás, amely a rendszerindítás korai szakaszában X.509 tanúsítványokat vesz fel a kernel kulcstartóiba. A Rust-támogatás fordításkor opcionális, a Meson -Drust=true kapcsolójával lehet bekapcsolni. Azok a disztribúciók, amelyek egyelőre nem akarnak Rust eszközláncot a buildjükbe, kikapcsolva hagyhatják.

## Új eszközök

A kiadás több új komponenst hoz:

- A systemd-ptybrokerd (kísérleti) a klienstől függetlenül nyitva tartja a pszeudoterminálokat. Az adminisztrátor lecsatlakozhat egy konténer konzoljáról, és később visszatérhet anélkül, hogy a konténert leállítaná.
- A systemd-manifest fájlmanifesteket készít és ellenőriz könyvtárfákhoz. Alapértelmezett formátuma a UAPI.16 File Manifest specifikáció.
- A systemd-keyring-setup.service a rendszerindítás elején X.509 tanúsítványokat vesz fel a kernel dm-verity, fs-verity és BPF kulcstartóiba, majd lezárja azokat.

## Teljesítmény és biztonság

A nagy naplók olvasása és ellenőrzése gyorsabb lett, a Phoronix szerint az alapértelmezett journalctl kimenet nagyjából 1,7-szer gyorsabb. A systemd-networkd és a networkctl egyetlen többfunkciós binárisba olvadt, ami csökkenti a telepítési méretet.

Biztonsági oldalon a systemd-resolved mostantól a DNSSEC-ben ML-DSA-44 aláírásokat is tud ellenőrizni, ez egy kvantumbiztos aláírási séma. A system.conf és user.conf új SecureBits= beállítása secure biteket állít a szolgáltatáskezelőn, az új IOuringFilter= unit-beállítással pedig az adminisztrátorok engedélyezhetnek vagy tilthatnak bizonyos io_uring műveleteket. A systemd-report új mérőszámokat kap a hardverhőmérsékletről, az írható fájlrendszerek szabad helyéről, a SMART adatokról és az NVMe meghajtók állapotáról.

A Thunderbolt és USB4 perifériák mostantól automatikusan engedélyezést kapnak, ha az IOMMU DMA-védelem aktív. Ez a rendszerindítás eleji kérdéseknél segít, például a lemeztitkosítási jelszó megadásakor. A fejlesztési ciklus végén a fejlesztők a DNS-szabályokat is szigorították, hogy a gépek ne téríthessenek el vagy takarhassanak el neveket a globális DNS-névtérben. A PBX Science hozzáteszi, hogy a systemd-machined már nem oldja fel a pontot tartalmazó gépneveket.

## Visszafelé nem kompatibilis változások

Frissítés előtt érdemes elolvasni a kiadási jegyzeteket. A PBX Science két példát említ: a ProtectSystem=strict beállítást használó szolgáltatások számára a /run/ mostantól csak olvasható, az AF_VSOCK socketek pedig egy új alapértelmezett sysctl révén hálózati névterenként elkülönülnek a 7.0-s és újabb kerneleken. A régi viselkedésre építő szolgáltatásokat módosítani kellhet.

## Mi várható

Minden Linux-disztribúció maga dönti el, mikor áll át a systemd 263-ra, a Phoronix a kiadást a 2027-es disztribúciók előkészítéseként írja le. Az irány most már világos: az új komponensek készülhetnek Rustban, a C nyelvű mag pedig marad.

## Mit jelent ez a vállalkozásodnak

A Linux-szervereket üzemeltető csapatok számára a kiadás főként a következő disztribúciófrissítéseken keresztül lesz fontos. A szigorúbb sandbox-alapértékek elronthatják az egyedi szolgáltatásokat, ezért a ProtectSystem=strict vagy vsock beállítást használó unit fájlokat élesítés előtt érdemes tesztelni. Az io_uring szűrő és a kulcstartók lezárása új keményítési lehetőséget ad a biztonsági csapatoknak, a gyorsabb naplókezelés pedig a nagy naplómennyiséget termelő gépeken segít.

Forrás: [Phoronix](https://www.phoronix.com/news/systemd-263), [PBX Science](https://pbxscience.com/systemd-v263-rc3-brings-first-rust-code-and-stricter-defaults-ahead-of-the-december-17-stable-release/)
