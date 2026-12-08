---
title: "Megnyílt a fejlesztés az Ubuntu 27.04 \"Tenacious T-Rex\" előtt"
description: "Az archívum október 30-án nyílt meg. A béta április 1-jén, a végleges kiadás 2027. április 22-én jön."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-10-30 23:15
---

Hivatalosan elkezdődött az Ubuntu 27.04 fejlesztése, a kiadás kódneve „Tenacious T-Rex”. A kiadás csomagarchívuma 2026. október 30-án nyílt meg, és ezzel elindult egy nagyjából hat hónapos fejlesztési ciklus, amelynek végén április 1-jén béta, 2027. április 22-én pedig végleges kiadás jön. A kezdetről Joey Sneddon írt az OMG! Ubuntun október 30-án.

## Az ütemterv

A `tenacious` archívum megnyitásával elindult a Debianból történő automatikus szinkronizálás, amely behozza az Ubuntu 26.10 óta készült csomagfrissítéseket. A következő hónapokban a fejlesztők új verziókat adnak hozzá, tesztelik őket, és véglegesítik a kiadást.

Eddig csak két fontos dátumot tettek közzé. A béta 2027. április 1-jére várható, ami az OMG! Ubuntu szerint nem vicc, a végleges kiadás pedig 2027. április 22-re. A köztes mérföldköveket, például a funkció- és a felületbefagyasztást a cikk nem sorolta fel. Az ütemtervek csúszhatnak, ahogy az Ubuntu 26.10 bétája is egy hetet csúszott.

## Mire számíthatunk

Az Ubuntu 27.04 köztes kiadás kilenc hónapos támogatással, és a tervek még korai szakaszban vannak. Az OMG! Ubuntu ezekre számít:

- **GNOME 52**, amely szerinte szinte biztosan bekerül
- **Linux 7.6 vagy újabb**, a kernel és az Ubuntu ütemtervétől függően
- **Több Rust**, köztük az ntpd-rs mint alapértelmezett időszinkronizáló eszköz
- **Ubuntu Core Desktop**, egy snapekből épülő, megváltoztathatatlan asztal, amelyen a mérnökök gyorsítják a munkát. Előzetesként kínálják majd, nem alapértelmezett letöltésként, mert mindennapi használatra még nem lesz kész
- **Telepítőfejlesztések** a TPM chippel támogatott teljes lemeztitkosításhoz
- **Secure boot és csomagolási változások** a hardvertámogatási (HWE) firmware-kezdeményezés előkészítésére

## MI-funkciók

Az MI terén óvatosabb a kép. A Myna hangalapú diktálóeszköz technológiai előzetesként már elérhető az Ubuntu 26.04 LTS-en és a 26.10-en. Modelljei túl nagyok ahhoz, hogy alapból telepítve legyenek, de a 27.04-ben jöhet egy választható asztali funkció. Az OMG! Ubuntu szerint egy nemrég terjedő, MI-alapú indító csak szimulált látványterv, nem valódi eszköz.

## Miért fontos

A köztes kiadásokban próbálja ki a Canonical a nagyobb változásokat a következő hosszú távú támogatású verzió előtt. Az Ubuntu 28.04 LTS 2028 áprilisában várható, így az olyan funkcióknak, mint az Ubuntu Core Desktop, a szélesebb Rust-használat és a TPM-alapú titkosítás, még két köztes kiadásnyi idejük van beérni. Az LTS-kiadásoknál maradó felhasználók többségének a 27.04 előzetes abból, ami a 28.04-ben érkezhet. Akik az újabb szoftvereket szeretik, azoknak áprilisban GNOME 52-t és új kernelt hoz.

A fejlesztés hivatalos kezdetét az ubuntu-devel levelezőlistán jelentették be.

Erről írt még az [ubuntu-devel levelezőlista](https://lists.ubuntu.com/archives/ubuntu-devel/2026-October/043674.html).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ubuntu-2704-opens-for-development), 2026. október 30.
