---
title: "Space Grade Linux Foundationt alapított a Linux Foundation egy közös, űreszközökre szánt Linuxért"
description: "Az új alapítvány a NASA Goddardnál indult, Yocto-alapú Space Grade Linux referenciadisztribúciót gondozza. Tagjai között van az ESA, a NEC, az SES és a Wind River."
cover: "/images/library/lib-space-satellite/cover.webp"
coverAlt: "Az űrállomásról pályára bocsátott kis műholdak"
coverCredit: "Fotó: NASA Johnson Space Center / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A_trio_of_CubeSats_is_ejected_into_Earth_orbit_from_a_small_satellite_orbital_deployer_(iss072e352045).jpg"
tags: [it-hírek, linux, nyílt forráskód, űrkutatás]
date: 2026-12-10 07:24
---

A Linux Foundation december 9-én, szerdán a tokiói Open Source Summit Japan rendezvényen jelentette be a Space Grade Linux Foundation megalakulását. Az új szervezet a Space Grade Linuxot irányítja és tartja karban, ez egy űrrendszerekhez készülő, a Yocto Projectre épülő nyílt forráskódú Linux-referenciadisztribúció. Az alapító tagok között van az Európai Űrügynökség, a NEC, az SES és a Wind River.

A cél az, hogy a műhold- és űreszközprogramoknak ne kelljen minden küldetéshez újraépíteniük az alapszoftvert. A Linux Foundation szerint jelenleg nincs karbantartott, repülésre kész Linux-alap az űripar számára. A programok küldetésről küldetésre újraépítik az alapvető operációs platformot, ami párhuzamos munkát jelent, a tesztelés és a biztonsági frissítések pedig összehangolatlanok maradnak.

„Space Grade Linux gives every operator the same open and tested foundation”, vagyis a Space Grade Linux minden üzemeltetőnek ugyanazt a nyílt és tesztelt alapot adja, mondta Ramón Roche, az alapítvány ügyvezető igazgatója.

## NASA-műhelytől az alapítványig

A Space Grade Linux nem a nulláról indul. Az ötlet a NASA marylandi Goddard Űrrepülési Központjában, Greenbeltben tartott műhelymunkán született, 2024-ben pedig az ELISA Project egyik szakmai érdekcsoportja lett belőle. Az ELISA (Enabling Linux In Safety Applications) a Linux Foundation projektje, amely a Linux biztonságkritikus rendszerekben való használatán dolgozik.

A Linux Foundation szerint már több mint 30 szervezet vesz részt a munkában, köztük a Boeing, a Microchip, a Sony és a Wind River. Az új alapítvány formális irányítást és tagságot ad ehhez a közösséghez. A műszaki irányítóbizottság elnöke a NASA Goddardnál dolgozó Michael Monaghan lesz. A forráskód és a műszaki ütemterv a GitHubon érhető el, a projekt saját oldala a spacelinux.org.

Az alapító tagok:

- Barcelona Supercomputing Center
- EnduroSat
- Európai Űrügynökség (ESA)
- NEC Corporation
- Open Robotics
- SES
- Space Cubics
- Voyager
- WindRiverX, a Wind River teljes tulajdonú amerikai leányvállalata

## Mit várnak a tagok

A tagok nyilatkozataiból kiderül, mit szeretnének közösen megoldani. Victor Danchev, az EnduroSat technológiai igazgatója szerint a cél egyetlen nyílt, tesztelt alap, amelyre minden küldetés építhet, és amelyet a pályán is biztonságban lehet tartani.

Dietmar Pilz, az ESA technológiai, mérnöki és minőségügyi igazgatója, egyben az ESTEC központ vezetője a nehézségekre utalt: „Qualifying Linux for use in space is an enormous challenge”, vagyis a Linux minősítése űrbeli használatra óriási kihívás. Yasushi Shoji, a Space Cubics társalapítója és vezérigazgatója szerint a semleges irányítás segít olyan közös eszközök építésében, mint a hibainjektálás. A hibainjektáló eszközök azokat a hibákat szimulálják, amelyeket a sugárzás okozhat az elektronikában a világűrben.

A Barcelona Supercomputing Center számára részben a hardvertámogatás a fontos. Dr. Leonidas Kosmidis, a központ HADES csoportjának vezetője megjegyezte, hogy a gyártók GPGPU-meghajtókat csak Linuxra adnak ki, ezért a Space Grade Linuxhoz való hozzájárulás stratégiai jelentőségű a kutatási terveik szempontjából. Paul Tilghman, a Voyager technológiai igazgatója szerint a cél egy nyílt, semleges alap, amely felgyorsítja és korszerűsíti az űrbeli számítástechnikát.

## Mit jelent mindez

A Linux Foundation szerint eddig minden űrprogramnak magának kellett minősítenie és karbantartania a saját platformját. A hosszú távon karbantartott, közös, Yocto-alapú alap azt a mintát követi, amelyet a Linux Foundation más iparágakban is alkalmazott, például az autóiparban az Automotive Grade Linuxszal, ahol a versenytársak azokon a részeken dolgoznak együtt, amelyek nem különböztetik meg őket egymástól.

Az űripar számára az lesz a gyakorlati próba, hogy az alapítvány tud-e olyan kiadást szállítani, amelyben az űrügynökségek és az üzemeltetők annyira megbíznak, hogy repüljenek vele, és hogy évekig tartó küldetések alatt is folyamatosan javítja-e. A sajtóközlemény eddig kevés műszaki részletet tartalmaz az egységes tesztelt alapon, a meghajtótámogatáson és a közös hibainjektáló eszközökön túl. Ezek a részletek valószínűleg először a GitHubon közzétett ütemtervben jelennek meg.

A nyílt forráskódú fejlesztők számára a projekt újabb jele annak, hogy a Yoctóval épített beágyazott Linux közös alappá válik a szabályozott és biztonságkritikus területeken.

Forrás: [The Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-launches-space-grade-linux-foundation-to-advance-open-source-software-for-space-systems), [The Linux Foundation az X-en](https://x.com/linuxfoundation/status/2130452641058537779)
