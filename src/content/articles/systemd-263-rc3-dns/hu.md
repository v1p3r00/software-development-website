---
title: "A systemd 263-rc3 megakadályozza, hogy a helyi konténernevek eltakarják a globális DNS-neveket"
description: "A systemd 263 harmadik kiadásjelöltje a machined névfeloldását egytagú nevekre korlátozza, így egy konténer nem térítheti el például a foo.example.com nevet."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, linux, systemd, dns]
date: 2026-12-13 07:11
image: /articles/systemd-263-rc3-dns/share-hu.jpg
---

A systemd projekt december 11-én, pénteken kiadta a systemd 263 harmadik kiadásjelöltjét. A systemd 263-rc3 az utolsó pillanatos hibajavítások mellett egy fontos viselkedésbeli változást hoz a névfeloldásban: a systemd-machined által nyilvántartott helyi gépek és konténerek többé nem oldhatók fel pontot tartalmazó néven. A cél az, hogy a helyben regisztrált gépek ne téríthessék el és ne takarhassák el a globális DNS-névtér neveit.

## Mi változott

A systemd-machined tartja nyilván a helyi virtuális gépeket és konténereket, például a systemd-nspawn segítségével indítottakat. Ezek nevei kétféleképpen oldhatók fel: a glibc névszolgáltatásához tartozó `nss-mymachines` modulon és a systemd-resolved egy beépített kapcsolódási pontján keresztül.

A Phoronix magyarázata szerint eddig egy gépet regisztrálni lehetett például `foo.example.com` néven, és az ezután ezen a teljes néven feloldható volt. Ez a helyi bejegyzés eltakarta ugyanannak a domainnek a valódi DNS-nevét. Így bármely kliens, amely gépet regisztrálhatott, átirányíthatta egy nyilvános hosztnév forgalmát az adott rendszeren.

Az rc3-tól a `nss-mymachines` és a resolved kapcsolódási pontja is csak egytagú, vagyis pont nélküli gépneveket old fel. A pull request commitüzenetei szerint a resolved csak az egytagú neveket irányítja a machinedhez, a machined pedig csak ilyen neveket hirdet a szűrődomainek listájában. A többtagú nevek a szokásos DNS-en mennek keresztül. A systemd-resolved kézikönyvoldala most elmagyarázza, hogy az egytagú nevek és a `.local` alatti nevek helyi hatókörben oldódnak fel, a többi többtagú névre a DNS bizalmi szabályai vonatkoznak.

A változtatást Lennart Poettering készítette a 45266-os számú, „tighten rules on machined/resolved integration” című pull requestben, amelyet december 8-án olvasztottak be. Egy új teszt is bekerült, amely egy egytagú és egy pontot tartalmazó gépnevet regisztrál, és ellenőrzi, hogy csak az első érhető el.

## A systemd 263 többi része

A Phoronix szerint az rc3 többi változása kisebb javítás. A stabil systemd 263 hamarosan várható, és számos új funkciót hoz. Az első kiadásjelöltben jelent meg az első Rust nyelvű kód, egy kísérleti pszeudo-TTY közvetítő és egy manifest, az rc2 pedig a Thunderbolt- és USB4-perifériákat érintő változást hozott.

## Mit jelent ez a vállalkozásodnak

Ha systemd-nspawnnal vagy más, a systemd-machinedbe regisztráló eszközzel futtatsz konténereket vagy virtuális gépeket, nézd át az elnevezésüket, mielőtt a systemd 263 megérkezik a disztribúciódba. Egy `web.internal.example` nevű gép a frissítés után már nem oldható fel a machineden keresztül. Az ilyen gépeket érdemes egytagú névre, például `web`-re átnevezni, vagy rendes DNS- illetve `/etc/hosts`-bejegyzést adni nekik. A konténerekre pontos névvel hivatkozó szkripteket és szolgáltatáskonfigurációkat érdemes a kiadásjelölttel kipróbálni.

Biztonsági szempontból a változás megszünteti annak lehetőségét, hogy egy gépregisztrációs joggal rendelkező helyi folyamat ugyanazon a rendszeren átirányítson egy nyilvános hosztnevet. A több bérlőt kiszolgáló hosztok és az igény szerint konténereket indító CI-futtatók üzemeltetői hasznos megerősítésként tekinthetnek rá, és tervezzék be a frissítést, amint a disztribúciójuk kiadja a systemd 263-at.

Forrás: [Phoronix](https://www.phoronix.com/news/systemd-263-rc3), [GitHub: systemd PR #45266](https://github.com/systemd/systemd/pull/45266)
