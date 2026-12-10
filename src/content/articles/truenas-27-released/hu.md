---
title: "Megjelent a TrueNAS 27 Linux 6.18 LTS kernellel, OpenZFS 2.4-gyel és beépített S3 objektumtárral"
description: "A NAS-operációs rendszer első éves kiadása natív S3 bucketeket, RAIDZ special vdeveket és korai hozzáférésű MCP-támogatást hoz MI-ügynököknek."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, adattárolás]
date: 2026-12-10 07:16
---

December 8-án stabil kiadásként megjelent a TrueNAS 27, a Linux-alapú hálózati adattároló (NAS) operációs rendszer legújabb változata. A rendszer a Linux 6.18 LTS kernelre és az OpenZFS 2.4-re váltott, emellett natív, S3-kompatibilis objektumtárolót, a flash és a merevlemez egy poolon belüli kombinálásának új módjait, valamint korai hozzáférésű felületet kapott MI-ügynökök számára. A Phoronix még aznap beszámolt a kiadásról, a részletek a TrueNAS bejelentésében olvashatók.

## Új számozás, éves ciklus

A TrueNAS a 27-es verziót az első, éves ütemben érkező kiadásnak nevezi. A fejlesztés alatt még TrueNAS 26 néven tesztelték, és az RC.1 fázisban nevezték át. A támogatott frissítési út a TrueNAS 25.10-ről vezet, a legutóbbi karbantartási kiadás telepítése után. Az új ZFS-funkciókat engedélyező pool-frissítés nem vonható vissza, ezért csak akkor érdemes elvégezni, ha biztos, hogy nem lesz szükség visszalépésre.

A kernelfrissítés illesztőprogramokat hoz a Broadcom tri-mode HBA-khoz, a PCIe Gen5 switchinghez és az újabb NVIDIA GPU-khoz. Az OpenZFS 2.4 akár 25 százalékkal gyorsabbá teszi a deduplikált írást, gyorsítja a titkosítást az újabb processzorokon, alapértelmezett felhasználói, csoport- és projektkvótákat vezet be, és lehetővé teszi, hogy a scrub csak egy megadott időablakban fusson.

## Objektumtár, flash-rétegezés és MI-ügynökök

A legnagyobb újdonság a TrueNAS Object Storage, amelyet a cég "a native, S3-compatible object storage service built into TrueNAS 27" néven mutat be, vagyis a TrueNAS 27-be épített natív, S3-kompatibilis objektumtároló szolgáltatásként. Minden bucket egy ZFS-adathalmaz, így a pillanatképek, a kvóták, a replikáció, a titkosítás és az ellenőrzőösszegek ugyanúgy vonatkoznak az objektumokra, mint a fájlokra. Támogatott a többrészes feltöltés, az objektumcímkézés, valamint a bucket- és objektumszintű ACL. A pillanatképekre épülő verziókezelés minden kiadásban elérhető kapacitáskorlát nélkül. Az Object Versioning és az Object Lock a Connect Plus vagy magasabb szintet igényli, az S3-naplózás pedig az Enterprise változat része.

A Fusion Pools 2.0 már RAIDZ1 és RAIDZ2 special vdeveket is enged, poolonként akár többet is. Egy special vdev a szinkron írásokat is átveheti, ha nincs külön log eszköz. Az Enterprise ügyfelek megkapják a Live Dataset Tieringet, amely a háttérben mozgatja a kijelölt adathalmazokat a flash és a lemez között. A TrueNAS figyelmeztet, hogy egy special vdev elvesztése a teljes pool elvesztését jelenti, és a RAIDZ special vdev elrendezése végleges.

A korai hozzáférésű MCP funkció révén egy MI-ügynök a Model Context Protocolon keresztül kereshet, böngészhet, olvashat, letölthet és létrehozhat fájlokat. A bejelentkezett felhasználó nevében jár el, és nem törölhet, nevezhet át, helyezhet át vagy írhat felül fájlokat. A TrueNAS nem tartalmaz saját nyelvi modellt, így az adatkezelés attól függ, milyen ügynököt és modellt kapcsol hozzá az ügyfél.

További újdonság a TrueSearch, amely indexeli a fájlneveket és metaadatokat, és a Spotlighton keresztül lehetővé teszi a megosztások keresését a macOS Finderből. Érkezik a WebShare böngészős és mobilos hozzáféréshez, teljes LXC-konténertámogatás, Proxmox VE tárolóbővítmény, OpenStack Cinder driver és Terraform provider is. Az Enterprise magas rendelkezésre állású rendszereken az átlátszó SMB-failover a tartalék vezérlőn tartja a nyitott fájlok állapotát, így a kliensek újbóli bejelentkezés nélkül kapcsolódnak vissza. A cég szerint ez nem SMB3 Continuous Availability, és Hyper-V over SMB esetén nem alkalmazható.

## Mit jelent ez a vállalkozásodnak

Ha kis irodában az ingyenes Community Editiont használod, az alapfejlesztések többsége költség nélkül elérhető. Az ugyanazon a gépen futó objektumtár azt jelenti, hogy az S3-at váró mentőszoftverek, fejlesztői eszközök és alkalmazások felhős bucket helyett a helyi NAS-ra mutathatnak, alattuk ZFS-pillanatképekkel. A RAIDZ special vdevek miatt olcsóbb flash-sel gyorsítani egy lemezes poolt, mert nem kell sok SSD a tükrözéshez. Több funkció, köztük a TrueSearch, a WebShare, az Object Lock és a verziókezelés, fizetős Connect-szinthez kötött, ezért tervezés előtt nézd meg a kiadások táblázatát. Az MCP felület korai hozzáférésű, és a bejelentkezett felhasználó jogaival olvas, ezért mielőtt bárki ügynököt kapcsol a céges adatokhoz, érdemes átgondolnod a jogosultságokat és a külső MI-modell kiválasztását.

Forrás: [Phoronix](https://www.phoronix.com/news/TrueNAS-27-Released), [TrueNAS blog](https://www.truenas.com/blog/truenas-27-make-your-storage-do-more/), [StorageReview](https://www.storagereview.com/news/truenas-27-rc1-native-s3-truesearch-openzfs-2-4)
