---
title: "Megjelent a Kali Linux 2026.4: öt új eszköz, GNOME 51 és 7.2-es kernel"
description: "Az év utolsó Kali-kiadása 148 csomagot frissít, és a kerek okosórákat is támogatja. Ha már Kalit használsz, az Anacront is frissítsd."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, security, kali]
date: 2026-12-27 07:33
image: /articles/kali-linux-2026-4-released/share-hu.jpg
---

2026. december 24-én megjelent a Kali Linux 2026.4, az év utolsó kiadása. Öt új eszközt és a GNOME 51 asztali környezetet hozza, a Linux-kernel pedig 7.1.5-ről 7.2.15-re lép. A fejlesztők összesen 148 csomagot frissítettek.

A Kali ingyenes Linux-rendszer biztonsági teszteléshez. A szakemberek hálózatok és alkalmazások gyenge pontjait keresik vele, a tulajdonos engedélyével. A Debian tesztelési ágát követi, a biztonsági javításokat is onnan kapja.

## Az öt új eszköz

- **cryptolyzer**: megnézi, milyen titkosítási protokollokat használ egy szerver, és hogyan vannak beállítva
- **koi**: egyszerre több távoli parancssori munkamenetet kezel tesztelés közben
- **rekono**: automatikusan keresi a rendszer támadható részeit
- **scrappy**: PDF-dokumentumokból készít szólistát jelszótesztekhez
- **zeditor**: gyors kódszerkesztő, amelyben közösen is lehet dolgozni

## Mi változik az asztalon

A GNOME 51 nagy terhelésnél is simábban futtatja az animációkat, és hatékonyabban rögzíti a képernyőt. A képernyőkép területét már billentyűzettel is kijelölheted, a fájlkezelő pedig jobban bírja a nagy mappákat. A felső panel alkalmazásmenüje kategóriaikonokat kapott.

Egy régi funkció eltűnt. A GNOME hálózati beállításai már nem támogatják a WEP-et, a wifi korai védelmét, amely régóta nem számít biztonságosnak. Aki teszteléskor még ilyen eszközzel találkozik, innen nem tud rá csatlakozni.

## Telefon, óra és Raspberry Pi

A Kali mobilos változata, a NetHunter már a kerek kijelzőkön is jól jelenik meg. Alkalmazásai felkerülhetnek a TicWatch Pro 3 órákra. A Nothing Phone 3 és a Samsung Galaxy A13 új vezeték nélküli tesztfunkciókat kapott, és nagyjából tíz készülékhez érkezett új kernel.

Raspberry Pin a kernel 6.12.34-ről 6.12.119-re frissül. A fejlesztők jövőre tervezik a váltást a 6.18-as ágra.

## Az Anacront külön frissítsd

Van egy sürgős teendő, amely a kiadási jegyzetben nem szerepel. A BleepingComputer szerint a Kali a megjelenés után új Anacron-csomagot adott ki. Ez a kis program ütemezett feladatokat futtat. A korábbi csomagban körülbelül egy éve volt egy hátsó ajtó, amelyet a Google fedezett fel. Aki már hozzáfért a géphez, azzal teljes rendszergazdai jogot szerezhetett.

Ha már Kalit használsz, ezzel a két paranccsal telepítheted a javított csomagot:

```
sudo apt update
sudo apt install --only-upgrade anacron
```

## Mit jelent ez neked

Ha van telepített Kalid, nem kell elölről kezdened. Egy szokásos teljes rendszerfrissítéssel eljutsz a 2026.4-re, és új telepítőképek is letölthetők a projekt oldaláról. Az eredményt a `grep VERSION /etc/os-release` paranccsal ellenőrizheted.

Frissítés előtt mentsd el a jegyzeteidet és a teszteredményeidet, mert a kernel és az asztal is változik. Ha különleges wifi-adapterre támaszkodsz, előbb próbáld ki egy másik gépen vagy élő rendszerről.

Első, mindennapi Linuxnak a Kali nem jó választás. Ha biztonsági tesztelést tanulnál, futtasd virtuális gépben, és csak olyan rendszeren gyakorolj, amely a tiéd, vagy amelyre írásos engedélyed van.

Források: [Kali Linux](https://www.kali.org/blog/kali-linux-2026.4-release/), [BleepingComputer](https://www.bleepingcomputer.com/news/security/kali-linux-20264-released-with-5-new-tools-gnome-51/)
