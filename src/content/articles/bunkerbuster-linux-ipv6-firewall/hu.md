---
title: "BunkerBuster: a Linux-kernel hibája átengedi az IPv6-forgalmat a tűzfalon"
description: "A kutatók egy Ubuntu szerver letiltott SSH-portját is elérték. December 29-én a nagy disztribúciók stabil kiadásaihoz még nem volt javított kernel."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, security, linux]
date: 2026-12-31 07:41
image: /articles/bunkerbuster-linux-ipv6-firewall/share-hu.jpg
---

A Linux-kernel egy most nyilvánosságra hozott hibája miatt az internetről olyan szolgáltatásokat is el lehet érni, amelyeket a szerver saját tűzfala tilt. Az Ikotas Labs biztonsági cég 2026. december 28-án ismertette a BunkerBuster nevű hibát. Csak IPv6-on működik, az azonosítója CVE-2026-157642. A The Hacker News december 29-i cikke szerint az Ubuntu, a Debian, a Red Hat Enterprise Linux és az Amazon Linux stabil kiadásaihoz még nem jelent meg javított kernel.

A hibát kihasználó támadásról nincs hír.

## Hogyan verhető át a tűzfal

A nagy IPv6-üzenetek darabokban, úgynevezett töredékekben is utazhatnak. A kernel összerakja őket, mielőtt a tűzfal ellenőrizné a csomagot. Ha az üzenetben bizonyos opcionális fejlécek is vannak, a kernel rossz helyet jegyez fel a portszámnak, vagyis annak az adatnak, amely megmondja, melyik szolgáltatásnak szól a csomag.

A tűzfal így az egyik portot ellenőrzi, a kernel viszont egy másikra kézbesít. Egy letiltott szolgáltatásnak szánt csomag átjuthat egy olyan szabállyal, amely valami mást engedélyez.

## Mit mutattak be a kutatók

A célpont egy Ubuntu 24.04 LTS szerver volt, amelyen az SSH távoli belépési szolgáltatás a 2222-es porton futott. A szokásos kapcsolatot a tűzfal eldobta. A hibán át indított kapcsolatra viszont válaszolt az SSH, miközben a tiltó szabály végig érvényben volt. A kutatók Arch Linuxon is megismételték a jelenséget.

A hiba senkit sem léptet be. „A szolgáltatás saját hitelesítése továbbra is érvényes” - írja a cég. A bemutatón a kutatók jelszóval, egyszerű felhasználóként jelentkeztek be.

A teszt nem terjedt ki az IPv4-szabályokra, a különálló tűzfaleszközökre és a felhőszolgáltatók biztonsági csoportjaira. Azt sem tudni, hány szerver érhető el így.

## Hol tartanak a javítások

A hiba a 2014. januári 3.13-as verzió óta van a kernelben. Az első javított kiadások a 6.6.166, a 6.12.123, a 6.18.69 és a 7.3.10. A 7.4-es és az újabb verziók már tartalmazzák a javítást. Az 5.10-es, az 5.15-ös és a 6.1-es ághoz nincs feltüntetve javított kiadás, de ez nem jelenti azt, hogy biztonságosak.

A disztribúciók állapota a december 29-i beszámoló szerint:

- **Ubuntu:** közepes súlyosságú. A 24.04 LTS-hez és az újabbakhoz készül a javítás, a régebbi LTS-ek sebezhetők.
- **Debian:** a Debian 12 és 13 kernele sebezhető.
- **Red Hat:** a RHEL 8, 9 és 10 érintett. A besorolás „fontos”, az előzetes pontszám 7,6.
- **Amazon Linux:** a javítás még várat magára.

November 30-án egy hasonló hiba is nyilvánosságra került, a CVE-2026-139281. Annak a javítása a BunkerBuster ellen nem véd, ezért a december elején frissített szerver is sebezhető lehet.

## Mit jelent ez a vállalkozásodnak

Ha IPv6-os Linux-szervert bérelsz, és csak a beépített tűzfalában bízol, ne vedd biztosra, hogy a letiltott szolgáltatások elérhetetlenek.

- **Tegyél elé még egy réteget.** Használd a tárhelyszolgáltatód hálózati tűzfalát is, IPv6-ra is beállítva.
- **Védd magukat a szolgáltatásokat.** Az SSH-hoz jelszó helyett kulcsot használj, az adatbázisokat és az adminfelületeket pedig akkor is védd erős jelszóval, ha elvileg „zárva” vannak.
- **A belső szolgáltatásokat kösd a helyi címhez,** ha kívülről senkinek sem kellenek.
- **Az IPv6-ot csak akkor kapcsold ki, ha nem használod.** A Red Hat ezt ideiglenes megoldásként ajánlja, de alkalmazások és konténerhálózatok állhatnak le tőle.
- **Figyeld a kernelfrissítést,** és a telepítése után indítsd újra a szervert. Mindkét CVE-számot ellenőrizd.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/new-bunkerbuster-linux-kernel-flaw-lets.html), [The Hacker News a korábbi hibáról](https://thehackernews.com/2026/12/critical-21-year-old-linux-kernel-flaw.html)
