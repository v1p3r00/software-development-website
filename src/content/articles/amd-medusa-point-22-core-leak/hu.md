---
title: "Geekbench-szivárgás: 22 magos AMD Medusa Point APU 192 MB L3 gyorsítótárral és Radeon 960M-mel"
description: "Az AMD Zen 6 alapú Medusa Point mérnöki mintája 3105 egymagos és 21 277 többmagos pontot ért el a Geekbench 6-ban, 4 CU-s RDNA 4m Radeon 960M-mel."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Processzormodul hőelosztóval"
coverCredit: "Fotó: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-hírek, hardver, amd, processzorok]
date: 2026-12-18 07:20
image: /articles/amd-medusa-point-22-core-leak/share-hu.jpg
---

Egy csúcskategóriás AMD Medusa Point processzor mérnöki mintája jelent meg a Geekbench 6 adatbázisában 22 maggal, 44 szállal és 192 MB L3 gyorsítótárral, írta 2026. december 17-én a Wccftech. Az AMD Zen 6 architektúrájára épülő chip valószínűleg az első felső kategóriás Medusa Point, amely nyilvános teszteredményben feltűnt. A processzormagok mellett Radeon 960M integrált grafikus egységet kapott.

## A processzor

A bejegyzés "100-1000001709-21_N_QQ" azonosítóval szerepel, Windows 11 Home rendszeren futott. Alapórajele 2,40 GHz, a turbó legfeljebb 3,9 GHz, a minta azonban a teszt alatt csak 3,4 GHz-ig jutott. Ez korai mérnöki mintáknál megszokott.

A 22 magos, 44 szálas felépítés egyezik a korábbi hírekkel, amelyek szerint a legerősebb Medusa Point Ryzen 9 modellek akár 22 magot is kaphatnak egyetlen lapkán. A Wccftech megjegyzi, hogy a Geekbench által mutatott magelrendezés hibásnak tűnik, így a magtípusok pontos megoszlása ebből a bejegyzésből nem derül ki.

A Wccftech szerint a 192 MB L3 gyorsítótár háromszorosa a Ryzen AI Max+ Pro 495 L3-ának.

## Teszteredmények

A minta eredményei:

- 3105 pont az egymagos teszten,
- 21 277 pont a többmagos teszten,
- 27 046 pont az OpenCL GPU-teszten.

Összehasonlításképp egy 120 W-on futó Ryzen AI Max+ 395-ös GMKtec EVO X2 mini PC 20 968 többmagos pontot ért el, egy 140 W-os Nvidia RTX Spark lapkával szerelt Asus ProArt GR1X pedig 19 895-öt. Egymagos teszten a ProArt gép kicsit előrébb volt, 3113 ponttal. A Wccftech figyelmeztet, hogy ezek korai eredmények, a Geekbench nem skálázódik jól sok magnál, és az összehasonlított gépeket eltérő körülmények között, újabb Geekbench-verzióval tesztelték.

## A Radeon 960M

Az integrált GPU Radeon 960M néven szerepel, négy számítási egységgel, RDNA 4m architektúrával és 2800 MHz-es órajellel. Eszközneve, a GFX115E, egyezik az AMD HIP-RT könyvtárában talált bejegyzéssel.

Mindössze négy számítási egységével a 960M nagyjából 5 százalékkal ért el több pontot, mint a 12 RDNA 3 egységes Radeon 780M. A négy RDNA 3.5 egységes Radeon 840M-nél körülbelül 2,1-szer, a nyolcegységes Radeon 860M-nél mintegy 1,33-szor gyorsabb volt. A nagyobb Radeon 880M és 890M 32 523, illetve 37 736 ponttal még mindig előrébb jár.

## Háttér

A Medusa Point az AMD tervezett Zen 6 alapú mobilplatformja laptopokhoz. Az AMD nem jelentett be megjelenési dátumot és hivatalos specifikációkat. A külön, nagyobb Medusa Halo lapkától jóval erősebb integrált grafika várható.

## Mit jelent ez neked

Ha a végleges chipek megtartják ezt a magszámot és gyorsítótárat, a csúcskategóriás Medusa Point laptopok elérhetik a mai, 120 W-on futó Ryzen AI Max+ 395-ös gépek többmagos eredményeit. A négyegységes integrált GPU jóval kisebb, mint az AMD mostani Strix Halo chipjeinek grafikája, így akinek erős integrált grafika kell, valószínűleg a Medusa Halóra vár. Minden szám egyetlen mérnöki mintából származik, és a megjelenésig változhat.

Forrás: [Wccftech](https://wccftech.com/amd-medusa-point-ryzen-apu-22-core-44-thread-192-mb-cache-radeon-960m-leak/)
