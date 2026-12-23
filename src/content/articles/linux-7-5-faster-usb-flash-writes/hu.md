---
title: "Kétszer-háromszor gyorsabban ír majd a Linux 7.5 az olcsó, FAT32-es pendrive-okra"
description: "Egy apró javítás megszünteti, hogy a kernel két része egyszerre írja ugyanazt a fájlt. Egy tesztben 6,8-9,1 MB/s-ról 17,2-18,0 MB/s-ra nőtt a sebesség."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, storage]
date: 2026-12-23 07:18
image: /articles/linux-7-5-faster-usb-flash-writes/share-hu.jpg
---

A Linux 7.5-tel sokkal gyorsabban másolhatsz majd olcsó pendrive-ra. A készülő kernelbe bekerült egy javítás, amely egyes olcsó, FAT32-re formázott USB 3.0-s meghajtókon kétszeresére-háromszorosára gyorsítja az írást, írta a Phoronix december 21-én. A drágább, gyorsabb pendrive-oknál nincs változás.

## Mit mutatott a teszt

A javítás leírásában egy mérés szerepel. Egy 3 GiB-os fájlt másoltak egy PNY USB 3-as pendrive-ra a 7.4-rc6 tesztkernellel:

- **a javítás előtt:** 6,8-9,1 MB/s
- **a javítás után:** 17,2-18,0 MB/s

Ilyen sebességgel a másolás körülbelül három percig tart, korábban nagyjából hat-nyolc perc kellett hozzá. Egy-egy írási kérés átlagos mérete 293 KB-ról 984 KB-ra nőtt. Az egyszerű flash meghajtók általában jobban bírják a kevés nagy írást, mint a sok kicsit.

Egyetlen pendrive egyetlen tesztjéről van szó, más meghajtón az eredmény eltérhet.

## Miért volt lassú

Az asztali Linux-rendszerek a pendrive-okat többnyire a UDisks nevű szolgáltatással csatolják. Ez a FAT32-es meghajtóknál alapból a "flush" kapcsolót használja, amely a fájl lezárása után hamar kiírja az adatokat. Így kisebb az esélye, hogy adat vész el, ha valaki túl korán húzza ki az eszközt.

A FAT-meghajtó ebben a módban nem állított be egy I_SYNC nevű belső jelzőt. Emiatt a kernel két része egyszerre írhatta ugyanazt a fájlt: a gyorsítótárat a háttérben ürítő folyamat és a fájl lezárásakor lefutó lépés. A nagy írás kisebb darabokra esett szét, amelyek egymást akadályozták.

A javítás egy kis segédfüggvénnyel beállítja a jelzőt, így egyszerre csak az egyik ír. Szerzői Bryanna Marihugh és OGAWA Hirofumi, a munkában egy AI nyelvi modell is segített.

## Régóta ismert panasz

A lassú másolás ennél a kapcsolónál nem új téma. A kernel hibakövetőjében külön bejelentés szól arról, hogy a "flush" kapcsolóval csatolt FAT-os pendrive-okra lassú az írás. Azt a források nem mondják ki, hogy az új javítás minden ott leírt esetet megold.

A FAT32-vel mostanában máskor is foglalkoztak. A Phoronix a Linux 7.4 FAT32-gyorsításairól és a 2027-re tervezett további munkáról is írt.

## Mikor kapod meg

A módosítást a Linux 7.5-be fogadták be, amelynek fejlesztése a 7.4 december 20-i megjelenése után indult. Egy kernelciklus általában kilenc-tíz hét, így a végleges verzió 2027 február végén vagy március elején várható. Ez becslés, hivatalos dátum nincs. Sok disztribúció ennél később adja ki az új kernelt.

## Mit jelent ez neked

Semmit sem kell átállítanod, a gyorsulás a kernellel együtt érkezik. Akkor veszed a legtöbb hasznát, ha gyakran másolsz nagy fájlokat olcsó pendrive-ra, például videót a tévéhez vagy telepítőfájlokat.

Addig is légy türelmes, amikor a folyamatjelző már a végére ért. Mindig használd a biztonságos eltávolítást, és várd meg a visszajelzést, mielőtt kihúzod a meghajtót. Ha rendszeresen sok adatot mozgatsz, egy gyorsabb pendrive vagy külső SSD továbbra is többet számít, mint egy szoftverfrissítés. A FAT32 ráadásul nem tud 4 GB-os vagy nagyobb fájlt tárolni, hosszú videókhoz ezért az exFAT a jobb választás.

Források: [Phoronix](https://www.phoronix.com/news/Linux-Faster-Writes-Cheap-Flash), [Kernel.org Bugzilla](https://bugzilla.kernel.org/show_bug.cgi?id=198605)
