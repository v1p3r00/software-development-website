---
title: "Kikerül a Linux 7.5-ből a 2021 óta hibás BIOS-memóriasérülés-ellenőrző"
description: "A Linux 7.5-be szánt Red Hat-javítás törli az alsó memóriában BIOS-okozta sérüléseket kereső x86-os ellenőrzést. A Linux 5.13 óta nem működött, és senki nem vette észre."
cover: "/images/library/lib-hw-motherboard-2/cover.webp"
coverAlt: "Alaplap az alkatrészeivel"
coverCredit: "Fotó: Kurt Kaiser / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_motherboard_2.jpg"
tags: [it-hírek, linux, kernel]
date: 2026-12-21 07:13
image: /articles/linux-7-5-drops-bios-memory-checker/share-hu.jpg
---

Elveszít a Linux-kernel egy hibakereső funkciót, amely több mint öt éve csendben felmondta a szolgálatot. Az x86-os BIOS-memóriasérülés-ellenőrzőt eltávolító javítás része a Linux 7.5 beolvasztási ablakára beküldött x86-os takarítási változtatásoknak, számolt be róla szombaton, december 19-én a Phoronix. A javítást Luiz Capitulino, a Red Hat mérnöke készítette.

Az ellenőrzőt az `X86_CHECK_BIOS_CORRUPTION` fordítási opció és a `memory_corruption_check` rendszerindítási paraméter vezérelte. Bekapcsolva a fizikai memória első 64 KiB-ját figyelte, és hatvan másodpercenként átvizsgálta. A cél az volt, hogy elkapja a hibás BIOS-firmware-t, amely például alvó állapotba lépéskor és ébredéskor beleírt a nem hozzá tartozó alsó memóriába.

## Miért romlott el

A javítás második változatának leírása szerint, amelyet július 20-án küldtek a Linux-kernel levelezőlistájára, a funkció úgy működik, hogy lefoglalja az első 64 KiB-ot, kinullázza, majd rendszeresen ellenőrzi. A 2021-es Linux 5.13-ba került két változtatás a memóriafoglalásokat a rendszerindítás korábbi szakaszába hozta. Az egyik egyesítette a korai memóriafoglalásokat, a másik mindig lefoglalja a RAM első megabájtját. Azóta ez az alsó memória már az ellenőrző indulása előtt foglalt, így az ellenőrzés nem végzi a dolgát.

Capitulino azt írja, hogy átrendezéssel talán javítható lenne, de nem éri meg, mert a kernel amúgy sem nyúl ahhoz a memóriához. A Phoronix azt is megjegyzi, hogy több mint öt évig senki nem jelezte a hibát, és az ellenőrzés haszna a mai rendszereken erősen kétséges.

## Hosszú út az eltávolításig

Az ellenőrző 2008-ból származik, amikor a kernelfejlesztők olyan laptopokkal küzdöttek, amelyek firmware-e alvás és ébredés közben megrongálta az alsó memóriát. Mindig is külön bekapcsolandó hibakereső eszköz volt, ez is magyarázza, miért nem tűnt fel a meghibásodása. Egy bekapcsolt opciójú rendszer egyszerűen nem jelzett több hibát, ez pedig pontosan úgy nézett ki, mintha nem is lenne hiba. Az évek során a fejlesztők még arról is vitáztak, hogy a vizsgálatot az első 640 KiB-ra bővítsék, ami azt mutatja, hogy a funkciót egykor komolyan vették.

Az eltávolítás 2026 nagy részét kitöltötte. A javítás első változata januárban jelent meg a kernel levelezőlistáján, az újraalapozott, pontosabb leírású második változat júliusban követte, mielőtt bekerült a Linux 7.5-ös változások közé.

## Mit távolít el a javítás

A javítás kilenc fájlból 266 sort töröl, és egyet sem ad hozzá. A legnagyobb tétel a 187 soros `arch/x86/kernel/check.c`, amely teljesen eltűnik. A változtatás kiveszi a kapcsolódó Kconfig-bejegyzéseket, a 32 és 64 bites alapértelmezett konfigurációk opcióját, egy BIOS EBDA-segédfüggvényeket tartalmazó fejlécfájlt és a rendszerindítási paraméter dokumentációját is.

Az eltávolítás sok más Linux 7.5-ös változás mellett érkezik, amelyeket a Phoronix a beolvasztási ablak előtt követ. Az ablak a Linux 7.4 megjelenése után nyílik meg.

## Mit jelent ez neked

- Ha a kernel parancssorában szerepel a `memory_corruption_check`, a Linux 7.5-re váltáskor töröld. Az opció megszűnik, és a Linux 5.13 óta amúgy sem csinált semmi hasznosat.
- A disztribúciók és a beágyazott rendszerek kernelkarbantartói vegyék ki konfigurációikból az `X86_CHECK_BIOS_CORRUPTION` beállítást, hogy elkerüljék a figyelmeztetéseket.
- A hibás firmware elleni védelemben a gyakorlatban semmi nem változik. A kernel már most is lefoglalva tartja a RAM első megabájtját, és nem használja.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-Dropping-BIOS-Mem-Check), [LKML, a javítás 2. változata](https://lkml.iu.edu/2607.2/08698.html)
